#!/usr/bin/env node
import { existsSync, writeFileSync } from 'node:fs'
import { checkDrift, exportCsv, diffSnapshots, readLedger, snapshot, verifyLedger } from '../lib/ledger.mjs'

function usage() {
  return `Usage:
  dsh-install-ledger snapshot --profile web [--home DIR] [--out FILE] [--json]
  dsh-install-ledger list --profile web [--out FILE] [--json]
  dsh-install-ledger verify --profile web [--out FILE]
  dsh-install-ledger check --profile web [--out FILE] [--json]
  dsh-install-ledger diff --from A.jsonl --to B.jsonl [--json]
  dsh-install-ledger export --profile web [--out FILE] [--format csv|json]
`
}

function parse(args) {
  const command = args.shift()
  const options = {}
  while (args.length) {
    const value = args.shift()
    if (value === '--json') options.json = true
    else if (value === '--profile') options.profile = args.shift()
    else if (value === '--home') options.home = args.shift()
    else if (value === '--out') options.out = args.shift()
    else if (value === '--from') options.from = args.shift()
    else if (value === '--to') options.to = args.shift()
    else if (value === '--format') options.format = args.shift()
    else if (value === '--help' || value === '-h') options.help = true
    else throw new Error(`unknown option: ${value}`)
  }
  return { command, options }
}

function main() {
  const { command, options } = parse(process.argv.slice(2))
  if (!command || options.help) {
    console.log(usage())
    process.exit(command ? 0 : 1)
  }
  const profile = options.profile ?? 'web'
  if (command === 'snapshot') {
    const record = snapshot({ profile, home: options.home, out: options.out })
    console.log(options.json ? JSON.stringify(record, null, 2) : `snapshot ${record.hash} (${record.bundles.length} bundles)`)
    return
  }
  if (command === 'list') {
    const records = readLedger({ profile, home: options.home, out: options.out })
    if (options.json) console.log(JSON.stringify(records, null, 2))
    else for (const record of records) console.log(`${record.ts} ${record.profile} ${record.hash.slice(0, 12)} (${(record.bundles ?? []).length})`)
    return
  }
  if (command === 'verify') {
    const records = readLedger({ profile, home: options.home, out: options.out })
    const valid = verifyLedger(records)
    console.log(`${valid ? 'VALID' : 'INVALID'} ${records.length} records`)
    process.exit(valid ? 0 : 1)
  }
  if (command === 'check') {
    const result = checkDrift({ profile, home: options.home, out: options.out })
    if (options.json) console.log(JSON.stringify(result, null, 2))
    else {
      console.log(`${result.clean ? 'CLEAN' : 'DRIFT'} ${result.diff.added.length} added, ${result.diff.removed.length} removed, ${result.diff.changed.length} changed`)
      for (const item of result.diff.changed) console.log(`  ${item.name}: ${item.from} -> ${item.to}`)
    }
    process.exit(result.clean ? 0 : 1)
  }
  if (command === 'diff') {
    if (!options.from || !options.to) throw new Error('diff needs --from and --to')
    for (const path of [options.from, options.to]) if (!existsSync(path)) throw new Error(`ledger not found: ${path}`)
    const from = readLedger({ out: options.from })
    const to = readLedger({ out: options.to })
    const result = diffSnapshots(from.at(-1), to.at(-1))
    if (options.json) console.log(JSON.stringify(result, null, 2))
    else {
      console.log(`added ${result.added.length}, removed ${result.removed.length}, changed ${result.changed.length}`)
      for (const item of result.changed) console.log(`  ${item.name}: ${item.from} -> ${item.to}`)
    }
    return
  }
  if (command === 'export') {
    const records = readLedger({ profile, home: options.home, out: options.out })
    const format = options.format ?? 'csv'
    const text = format === 'json' ? `${JSON.stringify(records, null, 2)}\n` : exportCsv(records)
    if (options.out) writeFileSync(options.out, text)
    else process.stdout.write(text)
    return
  }
  throw new Error(`unknown command: ${command}`)
}

try {
  main()
} catch (error) {
  console.error(`dsh-install-ledger: ${error.message}`)
  process.exit(2)
}
