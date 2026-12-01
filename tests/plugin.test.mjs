import assert from 'node:assert/strict'
import { mkdtemp, mkdir, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import { apply } from '../index.js'

test('install_ledger snapshots and verifies a profile', async () => {
  const home = await mkdtemp(join(tmpdir(), 'dsh-install-ledger-plugin-'))
  const profileDir = join(home, 'profiles', 'web')
  await mkdir(join(profileDir, 'node_modules', 'dsh-hello'), { recursive: true })
  await writeFile(join(profileDir, 'package.json'), JSON.stringify({ dsh: { profile: { bundles: ['dsh-hello'] } } }))
  await writeFile(join(profileDir, 'node_modules', 'dsh-hello', 'package.json'), JSON.stringify({ name: 'dsh-hello', version: '1.0.0', main: 'index.js' }))
  await writeFile(join(profileDir, 'node_modules', 'dsh-hello', 'index.js'), 'export const x = 1\n')
  let tool
  const ctx = { tools: { register(value) { tool = value; return () => {} } }, effect(fn) { fn() } }
  apply(ctx)
  const oldHome = process.env.DSH_HOME
  process.env.DSH_HOME = home
  try {
    const snap = await tool.execute({ action: 'snapshot', profile: 'web' })
    assert.equal(snap.ok, true)
    assert.equal(snap.record.bundles.length, 1)
    const verify = await tool.execute({ action: 'verify', profile: 'web' })
    assert.equal(verify.valid, true)
    const check = await tool.execute({ action: 'check', profile: 'web' })
    assert.equal(check.valid, true)
  } finally {
    if (oldHome === undefined) delete process.env.DSH_HOME
    else process.env.DSH_HOME = oldHome
  }
})
