import assert from 'node:assert/strict'
import { execFile } from 'node:child_process'
import { mkdtemp, mkdir, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import { promisify } from 'node:util'
import { checkDrift, diffSnapshots, exportCsv, readLedger, snapshot, verifyLedger } from '../lib/ledger.mjs'

const execFileAsync = promisify(execFile)

async function fixture(version = '1.0.0') {
  const home = await mkdtemp(join(tmpdir(), 'dsh-install-ledger-'))
  const profileDir = join(home, 'profiles', 'web')
  await mkdir(join(profileDir, 'node_modules', 'dsh-hello'), { recursive: true })
  await writeFile(
    join(profileDir, 'package.json'),
    JSON.stringify({ name: 'dsh-profile-web', dsh: { profile: { bundles: ['dsh-hello'] } } }),
  )
  await writeFile(
    join(profileDir, 'node_modules', 'dsh-hello', 'package.json'),
    JSON.stringify({ name: 'dsh-hello', version, main: 'index.js' }),
  )
  await writeFile(join(profileDir, 'node_modules', 'dsh-hello', 'index.js'), 'export const x = 1\n')
  return home
}

test('snapshot appends a chained record', async () => {
  const home = await fixture()
  const first = snapshot({ profile: 'web', home })
  const second = snapshot({ profile: 'web', home })
  assert.equal(first.prev, null)
  assert.equal(second.prev, first.hash)
  assert.equal(readLedger({ profile: 'web', home }).length, 2)
})

test('verify detects tampering', async () => {
  const home = await fixture()
  snapshot({ profile: 'web', home })
  const records = readLedger({ profile: 'web', home })
  assert.equal(verifyLedger(records), true)
  records[0].bundles[0].version = '9.9.9'
  assert.equal(verifyLedger(records), false)
})

test('missing bundles are recorded as missing while in-box bundles are not', async () => {
  const home = await fixture()
  const profilePackage = join(home, 'profiles', 'web', 'package.json')
  await writeFile(
    profilePackage,
    JSON.stringify({ name: 'dsh-profile-web', dsh: { profile: { bundles: ['dsh-hello', 'dsh-absent', '@deepseek-ai/dsh-base'] } } }),
  )
  const record = snapshot({ profile: 'web', home })
  const byName = Object.fromEntries(record.bundles.map((bundle) => [bundle.name, bundle]))
  assert.equal(byName['dsh-hello'].missing, false)
  assert.equal(byName['dsh-absent'].missing, true)
  assert.equal(byName['dsh-absent'].inBox, false)
  assert.equal(byName['@deepseek-ai/dsh-base'].missing, false)
  assert.equal(byName['@deepseek-ai/dsh-base'].inBox, true)
})

test('concurrent cross-process snapshots keep one valid hash chain', async () => {
  const home = await fixture()
  const ledgerUrl = new URL('../lib/ledger.mjs', import.meta.url).href
  const script = `import { snapshot } from ${JSON.stringify(ledgerUrl)}; snapshot({ profile: 'web', home: ${JSON.stringify(home)} });`
  await Promise.all([
    execFileAsync(process.execPath, ['--input-type=module', '-e', script]),
    execFileAsync(process.execPath, ['--input-type=module', '-e', script]),
  ])
  const records = readLedger({ profile: 'web', home })
  assert.equal(records.length, 2)
  assert.equal(records[1].prev, records[0].hash)
  assert.equal(verifyLedger(records), true)
})

test('an empty or absent ledger is not reported as a valid chain', () => {
  assert.equal(verifyLedger([]), false)
  assert.equal(verifyLedger(null), false)
})

test('diff reports version changes', async () => {
  const a = snapshot({ profile: 'web', home: await fixture('1.0.0') })
  const b = snapshot({ profile: 'web', home: await fixture('2.0.0') })
  const diff = diffSnapshots(a, b)
  assert.equal(diff.changed.length, 1)
  assert.equal(diff.changed[0].from, '1.0.0')
  assert.equal(diff.changed[0].to, '2.0.0')
})

test('exportCsv has one row per bundle', async () => {
  const home = await fixture()
  snapshot({ profile: 'web', home })
  const csv = exportCsv(readLedger({ profile: 'web', home }))
  assert.match(csv, /^ts,profile,host,bundle/)
  assert.match(csv, /dsh-hello/)
})

test('checkDrift is clean after a snapshot and reports a version change', async () => {
  const home = await fixture()
  snapshot({ profile: 'web', home })
  assert.equal(checkDrift({ profile: 'web', home }).clean, true)
  await writeFile(
    join(home, 'profiles', 'web', 'node_modules', 'dsh-hello', 'package.json'),
    JSON.stringify({ name: 'dsh-hello', version: '2.0.0', main: 'index.js' }),
  )
  const drift = checkDrift({ profile: 'web', home })
  assert.equal(drift.clean, false)
  assert.equal(drift.diff.changed[0].to, '2.0.0')
})
