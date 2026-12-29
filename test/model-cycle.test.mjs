/**
 * Unit tests for model cycling.
 *
 * The behaviour that matters: explicit order overrides the composer
 * display order, it wraps at the end, and it picks high, then medium, then the
 * target model's default on every switch. A blank session — no
 * projection frame yet — cycles from the directory's effective default, the
 * same selection the seat shows.
 */

import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import { createPrefs } from '../src/client/prefs.js'
import { moveCycleKey, resolveCycle, serializeCycle, toggleCycleKey } from '../src/client/model-cycle.js'
import { cycleModel } from './switch-fixture.mjs'

/**
 * Build a Cordis-shaped client context around the given services.
 *
 * Mirrors the proxy in `effort-step.test.mjs`: reading an undeclared service
 * as a property must throw, so a regression to `ctx.sessions` stays impossible.
 *
 * @param services - Services to expose through `get`.
 * @returns The context.
 */
function clientContext(services) {
  return new Proxy(
    { get: (name) => services[name] },
    {
      get(target, prop) {
        if (prop in target || typeof prop === 'symbol') return Reflect.get(target, prop)
        throw new Error(`cannot get property "${String(prop)}" without inject`)
      }
    }
  )
}

/** One catalog model with a reasoning ladder. */
function model(id, { efforts, defaultEffort } = {}) {
  return {
    id,
    name: id.toUpperCase(),
    ...(efforts === undefined
      ? {}
      : {
          reasoning: {
            ...(defaultEffort === undefined ? {} : { defaultEffort }),
            efforts: efforts.map((level) => ({ id: level, name: level.toUpperCase() }))
          }
        })
  }
}

/**
 * Build a client context around a catalog and a current selection.
 *
 * @param options - Catalog and selection.
 * @param options.groups - Provider groups in catalog order.
 * @param options.projected - The `modelSelection` projection snapshot, or
 * `undefined` for a blank session.
 * @param options.directoryCurrent - The directory's effective `current`.
 * @returns The context plus a record of what `select` was called with.
 */
function contextFor({ groups, projected, directoryCurrent } = {}) {
  const calls = []
  const directory = {
    load: async () => {},
    store: { getSnapshot: () => ({ groups: groups ?? [], current: directoryCurrent ?? null }) },
    select: async (next) => {
      calls.push(next)
      return { ok: true, value: undefined }
    }
  }
  const services = {
    sessions: {
      binding: () => ({ session: { projections: { faceOf: () => ({ getSnapshot: () => projected }) } } })
    },
    modelDirectories: { directoryFor: () => directory }
  }
  return { ctx: clientContext(services), calls }
}

describe('cycleModel', () => {
  const catalog = [
    { id: 'deepseek-official', models: [model('official-chat', { efforts: ['low', 'high'], defaultEffort: 'low' })] },
    { id: 'deepseek-account', models: [model('account-chat', { efforts: ['low', 'high'], defaultEffort: 'low' })] },
    { id: 'other', models: [model('other-chat', { efforts: ['low', 'high'], defaultEffort: 'low' })] }
  ]

  it('cycles in the picker display order, account provider first', async () => {
    const { ctx, calls } = contextFor({
      groups: catalog,
      projected: { next: { provider: 'deepseek-official', model: 'official-chat', reasoningEffort: 'low' } }
    })
    assert.equal(await cycleModel(ctx, 's1'), 'OTHER-CHAT · HIGH')
    assert.deepEqual(calls, [{ provider: 'other', model: 'other-chat', reasoningEffort: 'high' }])
  })

  it('wraps from the last model to the first', async () => {
    const { ctx, calls } = contextFor({
      groups: catalog,
      projected: { next: { provider: 'other', model: 'other-chat', reasoningEffort: 'high' } }
    })
    assert.equal(await cycleModel(ctx, 's1'), 'ACCOUNT-CHAT · HIGH')
    assert.deepEqual(calls, [{ provider: 'deepseek-account', model: 'account-chat', reasoningEffort: 'high' }])
  })

  it('uses medium before the target default and returns to high on the next switch', async () => {
    const groups = [
      { id: 'p', models: [model('wide', { efforts: ['low', 'medium', 'high'], defaultEffort: 'medium' })] },
      { id: 'q', models: [model('narrow', { efforts: ['low', 'medium', 'default'], defaultEffort: 'default' })] }
    ]
    const projected = { next: { provider: 'p', model: 'wide', reasoningEffort: 'high' } }
    const { ctx, calls } = contextFor({ groups, projected })
    assert.equal(await cycleModel(ctx, 's1'), 'NARROW · MEDIUM')
    assert.deepEqual(calls[0], { provider: 'q', model: 'narrow', reasoningEffort: 'medium' })

    projected.next = calls[0]
    assert.equal(await cycleModel(ctx, 's1', undefined, -1), 'WIDE · HIGH')
    assert.deepEqual(calls[1], { provider: 'p', model: 'wide', reasoningEffort: 'high' })
  })

  it('uses the target default rather than low when neither high nor medium is offered', async () => {
    const groups = [
      { id: 'p', models: [model('wide', { efforts: ['low', 'high'] })] },
      { id: 'q', models: [model('narrow', { efforts: ['low', 'default'], defaultEffort: 'default' })] }
    ]
    const { ctx, calls } = contextFor({
      groups,
      projected: { next: { provider: 'p', model: 'wide', reasoningEffort: 'low' } }
    })
    assert.equal(await cycleModel(ctx, 's1'), 'NARROW · DEFAULT')
    assert.deepEqual(calls, [{ provider: 'q', model: 'narrow', reasoningEffort: 'default' }])
  })

  for (const [scenario, options] of [
    ['has no reasoning control', undefined],
    ['advertises no levels', { efforts: [], defaultEffort: 'default' }],
    ['offers neither preferred level nor a default', { efforts: ['low'] }]
  ]) {
    it(`leaves effort unset when the target ${scenario}`, async () => {
      const groups = [
        { id: 'p', models: [model('thinker', { efforts: ['low', 'high'], defaultEffort: 'low' })] },
        { id: 'q', models: [model('plain', options)] }
      ]
      const { ctx, calls } = contextFor({
        groups,
        projected: { next: { provider: 'p', model: 'thinker', reasoningEffort: 'high' } }
      })
      assert.equal(await cycleModel(ctx, 's1'), 'PLAIN')
      assert.deepEqual(calls, [{ provider: 'q', model: 'plain' }])
    })
  }

  it('cycles from the directory default on a session before its first message', async () => {
    const { ctx, calls } = contextFor({
      groups: catalog,
      projected: undefined,
      directoryCurrent: { provider: 'deepseek-official', model: 'official-chat' }
    })
    assert.equal(await cycleModel(ctx, 's1'), 'OTHER-CHAT · HIGH')
    assert.deepEqual(calls, [{ provider: 'other', model: 'other-chat', reasoningEffort: 'high' }])
  })

  it('reports a catalog with nothing to cycle to', async () => {
    const { ctx, calls } = contextFor({
      groups: [{ id: 'p', models: [model('only')] }],
      projected: { next: { provider: 'p', model: 'only' } }
    })
    await assert.rejects(() => cycleModel(ctx, 's1'), (error) => {
      assert.equal(error.code, 'model-none')
      return true
    })
    assert.deepEqual(calls, [], 'a refused cycle must not write')
  })

  it('surfaces a rejected selection', async () => {
    const ctx = clientContext({
      sessions: {
        binding: () => ({ session: { projections: { faceOf: () => ({ getSnapshot: () => undefined }) } } })
      },
      modelDirectories: {
        directoryFor: () => ({
          load: async () => {},
          store: {
            getSnapshot: () => ({
              current: null,
              groups: [
                { id: 'p', models: [model('a'), model('b')] }
              ]
            })
          },
          select: async () => ({ ok: false, error: { code: 'session/model-unavailable', message: 'nope' } })
        })
      }
    })
    await assert.rejects(() => cycleModel(ctx, 's1'), /session\/model-unavailable: nope/u)
  })
})

describe('cycleModel with a scope', () => {
  // The user-facing case: flash models across two providers, with a pro model
  // in the catalog that the cycle must skip.
  const catalog = [
    { id: 'deepseek-account', models: [model('deepseek-flash', { efforts: ['low', 'high'], defaultEffort: 'low' }), model('deepseek-pro', { efforts: ['low', 'high'], defaultEffort: 'low' })] },
    { id: 'zai-coding-cn', models: [model('glm-5.3-flash', { efforts: ['low', 'high'], defaultEffort: 'low' })] }
  ]

  it('cycles only the models matching the scope, in display order', async () => {
    const { ctx, calls } = contextFor({
      groups: catalog,
      projected: { next: { provider: 'deepseek-account', model: 'deepseek-flash', reasoningEffort: 'low' } }
    })
    assert.equal(await cycleModel(ctx, 's1', 'flash'), 'GLM-5.3-FLASH · HIGH')
    assert.deepEqual(calls, [{ provider: 'zai-coding-cn', model: 'glm-5.3-flash', reasoningEffort: 'high' }])
  })

  it('wraps within the scope', async () => {
    const { ctx, calls } = contextFor({
      groups: catalog,
      projected: { next: { provider: 'zai-coding-cn', model: 'glm-5.3-flash', reasoningEffort: 'high' } }
    })
    assert.equal(await cycleModel(ctx, 's1', 'flash'), 'DEEPSEEK-FLASH · HIGH')
    assert.deepEqual(calls, [{ provider: 'deepseek-account', model: 'deepseek-flash', reasoningEffort: 'high' }])
  })

  it('matches case-insensitively around trimmed comma entries', async () => {
    const { ctx, calls } = contextFor({
      groups: catalog,
      projected: { next: { provider: 'deepseek-account', model: 'deepseek-pro', reasoningEffort: 'low' } }
    })
    assert.equal(await cycleModel(ctx, 's1', '  FLASH , zai '), 'DEEPSEEK-FLASH · HIGH')
    assert.deepEqual(calls, [{ provider: 'deepseek-account', model: 'deepseek-flash', reasoningEffort: 'high' }])
  })

  it('reports an empty scope match without writing', async () => {
    const { ctx, calls } = contextFor({
      groups: catalog,
      projected: { next: { provider: 'deepseek-account', model: 'deepseek-flash' } }
    })
    await assert.rejects(() => cycleModel(ctx, 's1', 'pro-nothing'), (error) => {
      assert.equal(error.code, 'scope-empty')
      return true
    })
    assert.deepEqual(calls, [])
  })

  it('treats a blank scope as unrestricted', async () => {
    const { ctx, calls } = contextFor({
      groups: [{ id: 'p', models: [model('a'), model('b')] }],
      projected: { next: { provider: 'p', model: 'a' } }
    })
    assert.equal(await cycleModel(ctx, 's1', '  ,  '), 'B')
    assert.deepEqual(calls, [{ provider: 'p', model: 'b' }])
  })
})


describe('custom cycle order', () => {
  const groups = [
    { id: 'p', models: [model('a'), model('b'), model('c')] },
    { id: 'q', models: [model('a')] }
  ]
  const scope = 'q/a, p/c, p/a, p/b'

  it('follows the same order shown in settings, forward and backward including wraparound', async () => {
    const before = structuredClone(groups)
    const { models } = resolveCycle(groups, scope)
    assert.deepEqual(models.map((entry) => entry.key), ['q/a', 'p/c', 'p/a', 'p/b'])
    for (const [index, entry] of models.entries()) {
      for (const direction of [1, -1]) {
        const directoryCurrent = { provider: entry.provider, model: entry.model.id }
        const { ctx, calls } = contextFor({ groups, directoryCurrent })
        await cycleModel(ctx, 's1', scope, direction)
        const target = models.at((index + direction) % models.length)
        assert.deepEqual(calls, [{ provider: target.provider, model: target.model.id }])
      }
    }
    assert.deepEqual(groups, before)
  })

  it('appends new checks, removes only the unchecked key and remembers the move on reload', () => {
    const storage = new Map()
    const local = { getItem: (k) => storage.get(k) ?? null, setItem: (k, v) => storage.set(k, v) }
    const { keys } = resolveCycle(groups, scope)
    const moved = moveCycleKey(keys, 'p/b', 'q/a')
    assert.deepEqual(moved, ['p/b', 'q/a', 'p/c', 'p/a'])
    assert.deepEqual(moveCycleKey(moved, 'p/b', 'p/a'), keys)
    const removed = toggleCycleKey(moved, 'p/c')
    assert.deepEqual(removed, ['p/b', 'q/a', 'p/a'])
    createPrefs(local).set('cycleModels', serializeCycle(toggleCycleKey(removed, 'p/c')))
    const saved = createPrefs(local).getSnapshot().cycleModels
    assert.deepEqual(resolveCycle(groups, saved).keys, ['p/b', 'q/a', 'p/a', 'p/c'])
  })

  it('skips missing ids without forgetting them or repeating differently cased ids', () => {
    const { keys, models } = resolveCycle(groups.slice(0, 1), 'p/b, q/a, P/B, p/a')
    assert.deepEqual(models.map((entry) => entry.key), ['p/b', 'p/a'])
    const saved = serializeCycle(toggleCycleKey(keys, 'p/c'))
    assert.deepEqual(resolveCycle(groups, saved).keys, ['p/b', 'q/a', 'p/a', 'p/c'])
  })

  it('does not turn clearing the last checkbox into selecting all', async () => {
    const cleared = serializeCycle(toggleCycleKey(['p/a'], 'p/a'))
    assert.deepEqual(resolveCycle(groups, cleared).models, [])
    const { ctx, calls } = contextFor({ groups })
    await assert.rejects(cycleModel(ctx, 's1', cleared), { code: 'scope-empty' })
    assert.deepEqual(calls, [])
    assert.equal(resolveCycle(groups, '').models.length, 4)
  })
})
