/**
 * dsh-install-ledger — install/upgrade provenance for a DSH profile.
 *
 * The tool records what is installed (bundle name, version, manifest hash,
 * entry hash), chains each snapshot to the previous one, and exports it.
 * Approval decisions belong to dsh-approval-ledger; this package records the
 * installed artifact, not the approval UI.
 */
import { INSTALL_LEDGER_SCHEMA, checkDrift, snapshot, verifyLedger, readLedger, diffSnapshots, exportCsv } from './lib/ledger.mjs'

export const name = 'dsh-install-ledger'
export const inject = ['tools']

const OUTPUT_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['ok'],
  properties: {
    ok: { type: 'boolean' },
    schema: { type: 'string' },
    action: { type: 'string' },
    record: { type: 'object' },
    records: { type: 'array' },
    entries: { type: 'array' },
    valid: { type: 'boolean' },
    drift: { type: 'object' },
    error: { type: 'string' },
  },
}

function mergeSignals(fiberSignal, execSignal) {
  const signals = [fiberSignal, execSignal].filter(Boolean)
  if (signals.length === 0) return undefined
  if (signals.length === 1) return signals[0]
  return typeof AbortSignal.any === 'function' ? AbortSignal.any(signals) : signals[0]
}

function makeTool(fiberSignal) {
  return {
    name: 'install_ledger',
    description: [
      'Read or append the install/upgrade provenance ledger for a DSH profile (dsh-install-ledger).',
      '',
      'Actions: snapshot (append a hash-chained record), list (read records), verify (check the chain).',
      'The record is the installed artifact — package name, version, manifest hash, entry hash —',
      'not an approval decision.',
    ].join('\n'),
    isConcurrencySafe: (args) => args?.action !== 'snapshot',
    parameters: {
      type: 'object',
      additionalProperties: false,
      properties: {
        action: { type: 'string', enum: ['snapshot', 'list', 'verify', 'check'], description: 'What to do.' },
        profile: { type: 'string', description: 'Profile name, e.g. web.' },
        out: { type: 'string', description: 'Ledger path. Defaults to $DSH_HOME/install-ledger/<profile>.jsonl.' },
      },
      required: ['action'],
    },
    output: {
      schema: OUTPUT_SCHEMA,
      render(_args, value) {
        if (!value.ok) return [{ type: 'text', text: `install_ledger failed: ${value.error}` }]
        if (value.valid !== undefined) return [{ type: 'text', text: `install_ledger: ${value.valid ? 'valid' : 'INVALID'} chain (${value.records?.length ?? 0} records)` }]
        if (value.record) return [{ type: 'text', text: `install_ledger: snapshot ${value.record.hash.slice(0, 12)} (${value.record.bundles.length} bundles)` }]
        return [{ type: 'text', text: `install_ledger: ${value.records?.length ?? 0} records` }]
      },
    },
    async execute(args, exec) {
      try {
        const signal = mergeSignals(fiberSignal, exec?.signal)
        if (signal?.aborted) return { ok: false, schema: INSTALL_LEDGER_SCHEMA, error: 'install_ledger aborted' }
        const action = args.action
        const profile = typeof args.profile === 'string' && args.profile.trim() ? args.profile.trim() : 'web'
        const out = typeof args.out === 'string' && args.out.trim() ? args.out.trim() : undefined
        if (action === 'snapshot') return { ok: true, schema: INSTALL_LEDGER_SCHEMA, action, record: snapshot({ profile, out }) }
        if (action === 'list') return { ok: true, schema: INSTALL_LEDGER_SCHEMA, action, records: readLedger({ profile, out }) }
        if (action === 'verify') {
          const records = readLedger({ profile, out })
          return { ok: true, schema: INSTALL_LEDGER_SCHEMA, action, valid: verifyLedger(records), records }
        }
        if (action === 'check') {
          const result = checkDrift({ profile, out })
          return { ok: true, schema: INSTALL_LEDGER_SCHEMA, action, valid: result.clean, drift: result.diff }
        }
        throw new Error(`unknown action: ${action}`)
      } catch (error) {
        return { ok: false, schema: INSTALL_LEDGER_SCHEMA, error: String(error?.message ?? error) }
      }
    },
  }
}

export function apply(ctx) {
  const fiberSignal = ctx?.fiber?.signal
  if (fiberSignal?.aborted) return
  ctx.effect(() => ctx.tools.register(makeTool(fiberSignal)), 'dsh-install-ledger: install_ledger tool')
}

export { INSTALL_LEDGER_SCHEMA, checkDrift, snapshot, verifyLedger, readLedger, diffSnapshots, exportCsv }
