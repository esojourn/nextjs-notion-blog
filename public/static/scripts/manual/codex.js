// Run with node -e and the model ID as the first argument. Keep the token out of argv.
/* eslint-disable @typescript-eslint/no-require-imports -- node -e runs this as CommonJS. */
const fs = require('node:fs')
const { join } = require('node:path')
const { spawn } = require('node:child_process')
const { createInterface } = require('node:readline')
const { Writable } = require('node:stream')

const win = process.platform === 'win32'
const home = (win ? process.env.USERPROFILE : process.env.HOME) || require('node:os').homedir()
const dir = process.env.CODEX_HOME || join(home, '.codex')
const model = process.argv[1]
const config = join(dir, 'config.toml')
const envFile = join(dir, '.env')

function promptKey() {
  const silent = new Writable({ write: (_, encoding, done) => done() })
  const reader = createInterface({ input: process.stdin, output: silent, terminal: true })
  process.stdout.write('ALZ API Key (hidden): ')
  return new Promise((resolve) => {
    reader.question('', (answer) => {
      reader.close()
      process.stdout.write('\n')
      resolve(answer.trim())
    })
  })
}

// Let Codex edit its own TOML so comments, other providers and project settings survive.
async function configure() {
  const values = {
    model,
    model_provider: 'alz',
    'model_providers.alz': {
      name: 'ALZ',
      base_url: 'https://api.alz-ai.cn/v1',
      wire_api: 'responses',
      env_key: 'ALZ_API_KEY',
    },
  }
  const edits = Object.entries(values).map(([keyPath, value]) => ({
    keyPath,
    value,
    mergeStrategy: 'replace',
  }))
  const child = win
    ? spawn(process.env.ComSpec, ['/d', '/c', 'codex.cmd app-server'], { cwd: home })
    : spawn('codex', ['app-server'], { cwd: home })
  const lines = createInterface({ input: child.stdout })
  const send = (id, method, params) =>
    child.stdin.write(JSON.stringify({ id, method, params }) + '\n')
  const timer = setTimeout(() => child.kill(), 30000)
  child.stderr.resume()
  child.on('error', () => lines.close())
  child.stdin.on('error', () => lines.close())
  try {
    send(1, 'initialize', { clientInfo: { name: 'alz_setup', version: '1' } })
    for await (const line of lines) {
      const result = JSON.parse(line)
      if (result.error) break
      if (result.id === 1) send(2, 'config/batchWrite', { edits })
      if (result.id === 2 && result.result?.status === 'ok') return
    }
    throw new Error('Check your Codex CLI version and config.toml. The API key was not saved.')
  } finally {
    clearTimeout(timer)
    child.stdin.end()
    lines.close()
  }
}

function save(file, content) {
  const tmp = join(dir, require('node:crypto').randomUUID())
  try {
    fs.writeFileSync(tmp, content, { mode: 0o600, flag: 'wx' })
    fs.renameSync(tmp, file)
  } finally {
    if (fs.existsSync(tmp)) fs.unlinkSync(tmp)
  }
}

async function setup() {
  if (!model || !process.stdin.isTTY) throw new Error('Run the setup command in a terminal.')
  for (const file of [config, envFile]) {
    if (fs.lstatSync(file, { throwIfNoEntry: false })?.isSymbolicLink())
      throw new Error('Cannot replace a linked configuration file.')
  }
  const key = await promptKey()
  if (!/^[\w.+=/-]+$/.test(key)) throw new Error('Invalid API Key. No changes made.')
  fs.mkdirSync(dir, { recursive: true, mode: 0o700 })
  const old = fs.existsSync(envFile) ? fs.readFileSync(envFile, 'utf8') : ''
  const keep = old.split(/\r?\n/).filter((line) => !/^\s*(export\s+)?ALZ_API_KEY\s*=/.test(line))
  if (keep.at(-1) === '') keep.pop()
  if (fs.existsSync(config)) save(config + '.bak', fs.readFileSync(config))
  if (old) save(envFile + '.bak', old)
  await configure()
  save(envFile, [...keep, 'ALZ_API_KEY=' + key, ''].join('\n'))
  console.log('Codex ready:', model, dir)
}

setup().catch((error) => {
  console.error(error.message)
  process.exitCode = 1
})
