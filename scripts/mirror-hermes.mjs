import { createHash, randomUUID } from 'node:crypto'
import { createReadStream, createWriteStream } from 'node:fs'
import { readFile, rename, rm } from 'node:fs/promises'
import { join } from 'node:path'
import { pipeline } from 'node:stream/promises'

const version = 'v0.9.7'
const directory = join('public/static/hermes', version)
const checksums = await readFile(join(directory, 'SHA256SUMS.txt'), 'utf8')
const installers = ['x64-setup.exe', 'aarch64.dmg']

async function checksum(path) {
  const hash = createHash('sha256')
  for await (const chunk of createReadStream(path)) hash.update(chunk)
  return hash.digest('hex')
}

async function mirror(name, expected) {
  const destination = join(directory, name)
  try {
    if ((await checksum(destination)) === expected) return
    await rm(destination)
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

const downloads = []
for (const line of checksums.trim().split('\n')) {
  const [expected, name] = line.split(/\s+/)
  if (!installers.some((suffix) => name.endsWith(suffix))) continue
  downloads.push(
    mirror(name, expected).catch((error) => {
      console.warn(`${name}: ${error.message}. Using the community download link.`)
    })
  )
}
await Promise.all(downloads)
