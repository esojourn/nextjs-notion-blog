import { createHash, randomUUID } from 'node:crypto'
import { createReadStream, createWriteStream } from 'node:fs'
import { copyFile, mkdir, readFile, rename, rm } from 'node:fs/promises'
import { join } from 'node:path'
import { pipeline } from 'node:stream/promises'

const version = 'v0.9.7'
// Run on the download host: node scripts/mirror-hermes.mjs /var/www/hermes-downloads
const root = process.argv[2]
if (!root) throw new Error('Specify the Nginx download root')
const relativePath = join('static/hermes', version)
const source = join('public', relativePath)
const directory = join(root, relativePath)
const checksums = await readFile(join(source, 'SHA256SUMS.txt'), 'utf8')
const installers = ['_x64-setup.exe', '_aarch64.dmg']

await mkdir(directory, { recursive: true })

async function checksum(path) {
  const hash = createHash('sha256')
  for await (const chunk of createReadStream(path)) hash.update(chunk)
  return hash.digest('hex')
}

async function mirror(name, expected) {
  const destination = join(directory, name)
  try {
    if ((await checksum(destination)) === expected) return
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
  }

  const temporary = `${destination}.${randomUUID()}.part`
  try {
    const url = `https://dl-desktop.hermesagent.org.cn/${version}/${name}`
    const response = await fetch(url, { signal: AbortSignal.timeout(300_000) })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    await pipeline(response.body, createWriteStream(temporary))
    if ((await checksum(temporary)) !== expected) throw new Error('SHA-256 mismatch')
    await rename(temporary, destination)
    console.log(`Mirrored ${name}`)
  } finally {
    await rm(temporary, { force: true })
  }
}

const entries = checksums
  .trim()
  .split('\n')
  .map((line) => line.trim().split(/\s+/))
for (const suffix of installers) {
  const entry = entries.find(([, name]) => name?.endsWith(suffix))
  if (!entry || !/^[a-f0-9]{64}$/.test(entry[0]) || !/^[\w.-]+$/.test(entry[1])) {
    throw new Error(`Missing or invalid checksum entry for ${suffix}`)
  }
  await mirror(entry[1], entry[0])
}

for (const name of ['SHA256SUMS.txt', 'LICENSE.txt']) {
  const destination = join(directory, name)
  const temporary = `${destination}.${randomUUID()}.part`
  try {
    await copyFile(join(source, name), temporary)
    await rename(temporary, destination)
  } finally {
    await rm(temporary, { force: true })
  }
}
