import { createHash } from 'node:crypto'
import { appendFileSync, closeSync, existsSync, mkdirSync, openSync, readFileSync, readdirSync, statSync, unlinkSync, writeFileSync } from 'node:fs'
import { homedir, hostname } from 'node:os'
import { dirname, join } from 'node:path'

export function defaultHome() {
  return process.env.DSH_HOME || join(homedir(), '.dsh')
}

export function defaultPath(profile, home = defaultHome()) {
  return join(home, 'install-ledger', `${profile}.jsonl`)
}

export function sha256(value) {
  return createHash('sha256').update(value).digest('hex')
}

function canonical(value) {
  if (Array.isArray(value)) return `[${value.map(canonical).join(',')}]`
  if (value && typeof value === 'object') {
    return `{${Object.keys(value).sort().map((key) => `${JSON.stringify(key)}:${canonical(value[key])}`).join(',')}}`
  }
  return JSON.stringify(value)
}

function readJson(path) {
  return JSON.parse(readFileSync(path, 'utf8'))
}

/** Synchronous small sleep used only while contending for the ledger lock. */
function sleepSync(ms) {
  const end = Date.now() + ms
  while (Date.now() < end) { /* short spin: snapshot lock sections are tiny */ }
}

/**
 * Serialize a read-modify-append across processes with an exclusive lock file.
 * A crashed writer's lock is considered stale after 30 s.
 * @template T
 * @param {string} lockPath
 * @param {() => T} fn
 * @returns {T}
 */
function withFileLock(lockPath, fn) {
  const started = Date.now()
  for (;;) {
    let fd
    try {
      fd = openSync(lockPath, 'wx', 0o600)
    } catch (error) {
      if (error?.code !== 'EEXIST') throw error
      try {
        if (Date.now() - statSync(lockPath).mtimeMs > 30_000) {
          unlinkSync(lockPath)
          continue
        }
      } catch { /* lock vanished or unreadable: retry */ }
      if (Date.now() - started > 10_000) throw new Error(`install-ledger: timed out waiting for lock ${lockPath}`)
      sleepSync(10)
      continue
    }
    try {
      writeFileSync(fd, `${process.pid}\n`, 'utf8')
      return fn()
    } finally {
      try { closeSync(fd) } catch { /* already closed */ }
      try { unlinkSync(lockPath) } catch { /* lock already gone */ }
    }
  }
}

/** Bundles shipped inside the DSH installation are not expected in a profile's node_modules. */
function isInBoxBundleName(name) {
  return name.startsWith('@deepseek-ai/')
}

export function hashFile(path) {
  if (!existsSync(path)) return null
  return sha256(readFileSync(path))
}

/**
 * Read the installed bundles of a profile. A bundle that is listed in
 * dsh.profile.bundles but absent from node_modules is recorded as missing, not
 * skipped: that is exactly the state a ledger should preserve.
 */
export function readInstalled(profileDir) {
  const profilePackage = join(profileDir, 'package.json')
  if (!existsSync(profilePackage)) throw new Error(`profile package.json not found: ${profilePackage}`)
  const pkg = readJson(profilePackage)
  const bundles = Array.isArray(pkg.dsh?.profile?.bundles) ? pkg.dsh.profile.bundles : []
  const installed = new Map()
  for (const name of bundles) {
    const dir = join(profileDir, 'node_modules', name)
    const manifestPath = join(dir, 'package.json')
    if (!existsSync(manifestPath)) {
      // In-box bundles resolve from the DSH installation, not from the profile;
      // every other listed-but-absent bundle is recorded as genuinely missing.
      const inBox = isInBoxBundleName(name)
      installed.set(name, { name, version: null, missing: !inBox, inBox, manifestHash: null, entryHash: null })
      continue
    }
    const manifest = readJson(manifestPath)
    const main = typeof manifest.main === 'string' ? manifest.main : 'index.js'
    installed.set(name, {
      name,
      version: manifest.version ?? null,
      missing: false,
      inBox: false,
      manifestHash: sha256(canonical(manifest)),
      entryHash: hashFile(join(dir, main)),
    })
  }
  for (const name of listProfilePackages(profileDir)) {
    if (installed.has(name)) continue
    const dir = join(profileDir, 'node_modules', name)
    const manifestPath = join(dir, 'package.json')
    if (!existsSync(manifestPath)) continue
    const manifest = readJson(manifestPath)
    const main = typeof manifest.main === 'string' ? manifest.main : 'index.js'
    installed.set(name, {
      name,
      version: manifest.version ?? null,
      missing: false,
      inBox: false,
      manifestHash: sha256(canonical(manifest)),
      entryHash: hashFile(join(dir, main)),
    })
  }
  return [...installed.values()]
}

/** List direct dependencies in a profile's node_modules that look like DSH plugins. */
function listProfilePackages(profileDir) {
  const root = join(profileDir, 'node_modules')
  if (!existsSync(root)) return []
  const names = []
  for (const entry of readdirSync(root, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === '.bin') continue
    if (entry.name.startsWith('@')) {
      const scope = join(root, entry.name)
      if (!statSync(scope).isDirectory()) continue
      for (const child of readdirSync(scope, { withFileTypes: true })) {
        const name = `${entry.name}/${child.name}`
        if (isDshPackage(join(root, name, 'package.json'))) names.push(name)
      }
      continue
    }
    if (isDshPackage(join(root, entry.name, 'package.json'))) names.push(entry.name)
  }
  return names
}

function isDshPackage(manifestPath) {
  if (!existsSync(manifestPath)) return false
  try {
    const manifest = readJson(manifestPath)
    return Boolean(manifest.dsh) || (typeof manifest.name === 'string' && manifest.name.startsWith('dsh-'))
  } catch {
    return false
  }
}

export const INSTALL_LEDGER_SCHEMA = 'dsh.install-ledger/v1'

export function snapshot({ profile = 'web', home = defaultHome(), out } = {}) {
  const profileDir = join(home, 'profiles', profile)
  const path = out ?? defaultPath(profile, home)
  mkdirSync(dirname(path), { recursive: true })
  return withFileLock(`${path}.lock`, () => {
    const bundles = readInstalled(profileDir)
    const records = readLedger({ profile, home, out })
    const prev = records.length > 0 ? records[records.length - 1].hash : null
    const base = {
      schema: INSTALL_LEDGER_SCHEMA,
      v: 1,
      type: 'snapshot',
      ts: new Date().toISOString(),
      profile,
      host: hostname(),
      bundles,
      prev,
    }
    const record = { ...base, hash: sha256(`${prev ?? ''}\n${canonical(base)}`) }
    appendFileSync(path, `${JSON.stringify(record)}\n`, { encoding: 'utf8', mode: 0o600 })
    return record
  })
}

export function readLedger({ profile = 'web', home = defaultHome(), out } = {}) {
  const path = out ?? defaultPath(profile, home)
  if (!existsSync(path)) return []
  return readFileSync(path, 'utf8')
    .split(/\r?\n/)
    .filter(Boolean)
    .map((line, index) => {
      try {
        return JSON.parse(line)
      } catch (error) {
        throw new Error(`ledger line ${index + 1} is not JSON: ${error.message}`)
      }
    })
}

export function verifyLedger(records) {
  if (!Array.isArray(records) || records.length === 0) return false
  let prev = null
  for (const record of records) {
    const { hash, ...base } = record
    if (record.prev !== prev) return false
    if (sha256(`${prev ?? ''}\n${canonical(base)}`) !== hash) return false
    prev = hash
  }
  return true
}

export function diffSnapshots(from, to) {
  const before = new Map((from?.bundles ?? []).map((bundle) => [bundle.name, bundle]))
  const after = new Map((to?.bundles ?? []).map((bundle) => [bundle.name, bundle]))
  const added = []
  const removed = []
  const changed = []
  for (const [name, bundle] of after) {
    const old = before.get(name)
    if (!old) added.push(bundle)
    else if (old.version !== bundle.version || old.manifestHash !== bundle.manifestHash || old.entryHash !== bundle.entryHash) {
      changed.push({ name, from: old.version, to: bundle.version, manifestChanged: old.manifestHash !== bundle.manifestHash, entryChanged: old.entryHash !== bundle.entryHash })
    }
  }
  for (const [name, bundle] of before) if (!after.has(name)) removed.push(bundle)
  return { added, removed, changed }
}

/**
 * Compare the current profile against the last ledger record.
 * @returns {{ clean: boolean, diff: object, last: object|null, current: object|null }}
 */
export function checkDrift({ profile = 'web', home = defaultHome(), out } = {}) {
  const records = readLedger({ profile, home, out })
  const last = records.at(-1) ?? null
  const current = {
    profile,
    bundles: readInstalled(join(home, 'profiles', profile)),
  }
  if (last === null) return { clean: false, diff: { added: current.bundles, removed: [], changed: [] }, last, current }
  const diff = diffSnapshots(last, current)
  return {
    clean: diff.added.length === 0 && diff.removed.length === 0 && diff.changed.length === 0,
    diff,
    last,
    current,
  }
}

export function exportCsv(records) {
  const lines = ['ts,profile,host,bundle,version,missing,manifestHash,entryHash,recordHash']
  for (const record of records) {
    for (const bundle of record.bundles ?? []) {
      lines.push([
        record.ts,
        record.profile,
        record.host,
        bundle.name,
        bundle.version ?? '',
        bundle.missing === true ? 'true' : 'false',
        bundle.manifestHash ?? '',
        bundle.entryHash ?? '',
        record.hash,
      ].map((value) => `"${String(value).replaceAll('"', '""')}"`).join(','))
    }
  }
  return `${lines.join('\n')}\n`
}
