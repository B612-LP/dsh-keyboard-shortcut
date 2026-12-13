/**
 * @module dsh-keyboard-shortcut/model-cycle
 *
 * Cycles a session's model one entry forward, wrapping at the end.
 *
 * ## Where the order comes from
 *
 * The session model directory (`ctx.get('modelDirectories')`) is the same
 * shared surface the composer's model seat renders from: its snapshot carries
 * the joined catalog (`groups`, each provider with its models) and the
 * effective `current` selection. Exact provider/model ids define the shared order
 * for the settings page and both shortcuts. Legacy text filters and a blank
 * scope keep the composer's display order.
 *
 * ## Reading and writing
 *
 * The current selection is read exactly as `effort-step` reads it: the
 * `modelSelection` projection first (`next`, then `lastUsed`), then the
 * directory's `current`, which for a session before its first message is the
 * catalog default. The write goes through `directory.select`, the same verb
 * the picker uses, so the keyboard, the seat, and the next request can never
 * disagree.
 *
 * ## Reasoning effort across a switch
 *
 * Each switch independently prefers an advertised `high`, then `medium`, then
 * the target model's default. The source model's effort never carries over.
 */

import { readSelection } from './effort-step.js'

/**
 * Sort providers the way the composer's picker displays them.
 *
 * Mirrors the picker's own display order — the account provider first, the
 * official one second, everything else in catalog order — without importing
 * from DSH, which publishes no such helper for plugins.
 *
 * @param groups - Model catalog groups from the directory snapshot.
 * @returns The groups in display order (a stable reordered copy).
 */
function orderedGroups(groups) {
  const rank = (id) => (id === 'deepseek-account' ? 0 : id === 'deepseek-official' ? 1 : 2)
  return [...groups].sort((left, right) => rank(left.id) - rank(right.id))
}

/**
 * Flatten the catalog into the cycle's ordered model list.
 *
 * @param groups - Model catalog groups from the directory snapshot.
 * @returns One entry per model: its provider id, the provider's display
 * label, and the catalog model object.
 */
function orderedModels(groups) {
  return orderedGroups(groups).flatMap((group) =>
    (group.models ?? []).map((model) => ({
      key: `${group.id}/${model.id}`,
      provider: group.id,
      providerName: group.name ?? group.label ?? group.id,
      model
    }))
  )
}

/**
 * Parse a scope preference into match terms.
 *
 * Entries are comma-separated; surrounding whitespace is ignored and empty
 * entries are dropped. Comparison is case-insensitive.
 *
 * @param scope - The raw preference text, or `undefined`/`null`.
 * @returns The lowercase non-empty terms, or `[]` for an unrestricted cycle.
 */
export function scopeTerms(scope) {
  if (typeof scope !== 'string') return []
  return scope
    .split(',')
    .map((term) => term.trim().toLowerCase())
    .filter((term) => term.length > 0)
}

/**
 * Whether one ordered-model entry matches any scope term.
 *
 * A term containing `/` is an exact `provider/model` id — the settings page's
 * model picker serializes its checkboxes this way, so a selection stays
 * lossless no matter what else the catalog gains. Any other term is a
 * case-insensitive substring of the model id, the display name, or the
 * provider id — so `flash` admits every flash model across providers, while
 * `glm` narrows to one provider's models.
 *
 * @param entry - An ordered-model entry.
 * @param terms - Lowercase terms from {@link scopeTerms}.
 * @returns Whether the entry belongs in the cycle.
 */
export function matchesScope(entry, terms) {
  if (terms.length === 0) return true
  const haystack = `${entry.provider} ${entry.model.id} ${entry.model.name ?? ''}`.toLowerCase()
  const exact = `${entry.provider}/${entry.model.id}`.toLowerCase()
  return terms.some((term) => (term.includes('/') ? term === exact : haystack.includes(term)))
}

/**
 * Resolve a single order for display and execution. Keep unavailable ids in
 * the saved keys so a temporarily offline provider survives other edits.
 * A legacy blank means all; an explicitly cleared picker means none.
 */
export function resolveCycle(groups, scope) {
  const all = orderedModels(groups)
  const terms = scopeTerms(scope)
  if (scope === '[]') return { all, models: [], keys: [] }
  if (terms.length === 0 || terms.some((term) => !term.includes('/'))) {
    const models = all.filter((entry) => matchesScope(entry, terms))
    return { all, models, keys: models.map((entry) => entry.key) }
  }
  const catalog = new Map(all.map((entry) => [entry.key.toLowerCase(), entry]))
  const unique = [...new Set(terms)]
  const models = unique.map((term) => catalog.get(term)).filter(Boolean)
  return { all, models, keys: unique.map((term) => catalog.get(term)?.key ?? term) }
}

export function toggleCycleKey(keys, key) {
  return keys.includes(key) ? keys.filter((item) => item !== key) : [...keys, key]
}

// Move onto the target's position, not just before it, in either direction.
export function moveCycleKey(keys, fromKey, toKey) {
  const from = keys.indexOf(fromKey)
  const to = keys.indexOf(toKey)
  if (from < 0 || to < 0 || from === to) return keys
  const result = [...keys]
  result.splice(from, 1)
  result.splice(to, 0, fromKey)
  return result
}

export function serializeCycle(keys) {
  return keys.length === 0 ? '[]' : keys.join(', ')
}

/**
 * Move a session to the next (or previous) model in saved order, wrapping at
 * both ends.
 *
 * @param ctx - The client plugin context. Must carry `sessions` and
 * `modelDirectories`.
 * @param sessionId - The session to change.
 * @param scope - Optional restriction: cycle only models whose id, name, or
 * provider contains one of these comma-separated texts. Empty or `undefined`
 * cycles every model in the catalog.
 * @param direction - `1` (default) advances to the next model; `-1` steps back
 * to the previous one. Both wrap: past the end returns to the first model, and
 * before the start returns to the last. An unlisted or absent current
 * selection starts the cycle at the first model in either direction.
 * @returns The applied selection's display label: the model name, joined with
 * the applied effort's name when one was set explicitly.
 * @throws When the catalog lists no models, nothing matches the scope, or the
 * Host rejects the change.
 */
export async function cycleModel(ctx, sessionId, scope, direction = 1) {
  const directories = ctx.get('modelDirectories')
  if (directories === undefined) throw new Error('the model directory is not available in this deployment')
  const directory = directories.directoryFor(sessionId)
  await directory.load()
  const state = directory.store.getSnapshot()

  const { all, models } = resolveCycle(state.groups ?? [], scope)
  if (models.length === 0) {
    const error = new Error(all.length === 0 ? 'the catalog lists no models' : 'no model matches the cycle scope')
    error.code = all.length === 0 ? 'model-none' : 'scope-empty'
    throw error
  }
  if (models.length === 1) {
    const error = new Error('the catalog lists no other model to cycle to')
    error.code = 'model-none'
    throw error
  }

  // Same reading chain as the effort step: projection intent first, then the
  // directory's effective current, which covers a session before its first
  // message.
  const selection = readSelection(ctx, sessionId) ?? state.current ?? undefined
  const index =
    selection === undefined
      ? -1
      : models.findIndex((entry) => entry.provider === selection.provider && entry.model.id === selection.model)

  // An unlisted current selection (or none at all) simply starts the cycle at
  // the first model; a listed one steps by `direction` and wraps at both ends,
  // which is the point of a cycle.
  const step = direction === -1 ? -1 : 1
  const target = models[index === -1 ? 0 : (index + step + models.length) % models.length]
  if (target === undefined) {
    const error = new Error('the catalog lists no models')
    error.code = 'model-none'
    throw error
  }

  const targetReasoning = target.model.reasoning
  const levels = targetReasoning?.efforts ?? []
  const effort = levels.length === 0
    ? undefined
    : ['high', 'medium'].find((id) => levels.some((level) => level.id === id)) ?? targetReasoning.defaultEffort

  const result = await directory.select({
    provider: target.provider,
    model: target.model.id,
    ...(effort === undefined ? {} : { reasoningEffort: effort })
  })
  if (!result.ok) throw new Error(`${result.error.code}: ${result.error.message}`)

  const effortName =
    effort === undefined ? undefined : levels.find((level) => level.id === effort)?.name ?? effort

  // Two providers can expose the same model under the same id or display name
  // (two GLM plans both listing "GLM-5.3-Flash", for example), and a toast
  // that repeats the bare name cannot tell them apart. Match on the id as
  // well as the name — the id is what the config pins, the name is what the
  // toast shows. Only then does the label carry the provider's display name;
  // otherwise it stays short.
  const ambiguous = models.some(
    (entry) =>
      entry !== target && (entry.model.id === target.model.id || entry.model.name === target.model.name)
  )
  const label = ambiguous ? `${target.model.name}（${target.providerName}）` : target.model.name
  return effortName === undefined ? label : `${label} · ${effortName}`
}
