import { createHash, randomUUID } from 'node:crypto'
import { createReadStream, createWriteStream } from 'node:fs'
import { copyFile, mkdir, readFile, rename, rm } from 'node:fs/promises'
import { join } from 'node:path'
import { pipeline } from 'node:stream/promises'

// Run on the download host: node scripts/mirror-hermes.mjs /var/www/hermes-downloads
const root = process.argv[2]
if (!root) throw new Error('Specify the Nginx download root')
const { version, assets, windowsBundle, windowsBytes } = JSON.parse(
  await readFile(new URL('../app/manual/hermesRelease.json', import.meta.url), 'utf8')
)
const relativePath = join('static/hermes', `v${version}`)
const source = new URL(`../public/static/hermes/v${version}/`, import.meta.url)
const directory = join(root, relativePath)
const checksums = await readFile(new URL('SHA256SUMS.txt', source), 'utf8')
const [expected, filename] = checksums.trim().split(/\s+/)
if (filename !== windowsBundle || !/^[a-f0-9]{64}$/.test(expected)) {
  throw new Error(`Missing or invalid checksum for ${windowsBundle}`)
}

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
    // The universal MSIX bundle includes both x64 and ARM64 and is over 3 GB.
    const response = await fetch(`${assets}/${name}`, { signal: AbortSignal.timeout(3_600_000) })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    if (Number(response.headers.get('content-length')) !== windowsBytes) {
      throw new Error(`Unexpected size for ${name}`)
    }
    await pipeline(response.body, createWriteStream(temporary))
    if ((await checksum(temporary)) !== expected) throw new Error('SHA-256 mismatch')
    await rename(temporary, destination)
    console.log(`Mirrored ${name}`)
  } finally {
    await rm(temporary, { force: true })
  }
}

await mirror(windowsBundle, expected)

for (const name of ['SHA256SUMS.txt', 'LICENSE.txt']) {
  const destination = join(directory, name)
  const temporary = `${destination}.${randomUUID()}.part`
  try {
    await copyFile(new URL(name, source), temporary)
    await rename(temporary, destination)
  } finally {
    await rm(temporary, { force: true })
  }
}
