import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { cycleModel } from '../src/client/model-cycle.js'
import { stepEffort } from '../src/client/effort-step.js'
import { createPermissionCatalog, cyclePermissionMode } from '../src/client/permission-cycle.js'

const tick = () => new Promise((resolve) => setImmediate(resolve))
const choice = (provider, effort = 'low') => ({ provider, model: 'shared', reasoningEffort: effort })
const groups = ['a', 'b', 'c'].map((id) => ({
  id,
  models: [{ id: 'shared', name: 'Shared', reasoning: {
    defaultEffort: 'low', efforts: [{ id: 'low', name: 'Low' }, { id: 'high', name: 'High' }]
  } }]
}))

function modelContext(projected, current) {
  const calls = []
  const directory = {
    load: async () => {},
    store: { getSnapshot: () => ({ groups, current }) },
    select: async (value) => { calls.push(value); return { ok: true } }
  }
  return {
    calls,
    ctx: { get: (name) => ({
      sessions: { binding: () => ({ session: { projections: { faceOf: () => ({ getSnapshot: () => projected }) } } }) },
      modelDirectories: { directoryFor: () => directory }
    })[name] }
  }
}

describe('DSH 0.2.2 model-directory current contract', () => {
  it('cycles from the directory default, never a lastUsed historical provider', async () => {
    const { ctx, calls } = modelContext({ next: null, lastUsed: choice('a', 'high') }, choice('b'))
    await cycleModel(ctx, 's')
    assert.deepEqual(calls, [choice('c')])
  })

  it('steps the directory current effort instead of the lastUsed historical effort', async () => {
    const { ctx, calls } = modelContext({ next: null, lastUsed: choice('a', 'high') }, choice('b'))
    assert.equal(await stepEffort(ctx, 's', 1), 'High')
    assert.deepEqual(calls, [choice('b', 'high')])
  })

  it('treats the loaded directory as authoritative even over a different projection intent', async () => {
    const { ctx, calls } = modelContext({ next: choice('a', 'high') }, choice('b'))
    await cycleModel(ctx, 's')
    assert.deepEqual(calls, [choice('c')])
  })

  it('never steps a historical lastUsed selection when the directory has none', async () => {
    const { ctx, calls } = modelContext({ next: null, lastUsed: choice('a') }, null)
    await assert.rejects(() => stepEffort(ctx, 's', 1), /no model selection/)
    assert.deepEqual(calls, [])
  })

  it('keeps exact provider scope and reverse wrapping for duplicate model names', async () => {
    const { ctx, calls } = modelContext({ next: choice('b') }, choice('b'))
    await cycleModel(ctx, 's', 'b/shared,c/shared', -1)
    assert.deepEqual(calls, [choice('c')])
  })
})

function permissionContext(initial = { id: 'host-1' }) {
  let generationValue = initial
  const generationListeners = new Set()
  const listeners = new Map()
  const requests = []
  const generation = {
    getSnapshot: () => generationValue,
    subscribe: (listener) => { generationListeners.add(listener); return () => generationListeners.delete(listener) }
  }
  const services = {
    connection: { generation },
    remote: { $on: (event, listener) => { listeners.set(event, listener); return () => listeners.delete(event) } },
    'remote.permissionPresets': {
      catalog: () => new Promise((resolve) => requests.push(resolve))
    }
  }
  return {
    ctx: { get: (name) => services[name] }, requests,
    generation(value) { generationValue = value; for (const listener of generationListeners) listener() },
    invalidate() { listeners.get('permission-presets/catalog-changed')?.() },
    subscribers: () => generationListeners.size,
    replaceGenerationStore(value) {
      const replacementListeners = new Set()
      services.connection = { generation: {
        getSnapshot: () => value,
        subscribe: (listener) => { replacementListeners.add(listener); return () => replacementListeners.delete(listener) }
      } }
      return () => replacementListeners.size
    }
  }
}
const catalogResult = (...values) => ({ ok: true, value: { options: values.map((value) => ({ value, name: value })) } })

describe('DSH 0.2.2 permission-catalog generation contract', () => {
  it('hard-clears cached modes when the connection generation changes', async () => {
    const host = permissionContext()
    const catalog = createPermissionCatalog(host.ctx)
    host.requests[0](catalogResult('old-read', 'old-write'))
    await tick()
    assert.equal(catalog.get()[0].value, 'old-read')
    host.generation({ id: 'host-2' })
    assert.equal(catalog.get(), undefined)
    assert.equal(host.requests.length, 2)
    host.requests[1](catalogResult('new-read'))
    assert.deepEqual(await catalog.load(), [{ value: 'new-read', name: 'new-read' }])
    catalog.dispose()
    assert.equal(host.subscribers(), 0)
  })

  it('rejects a late response from a replaced Host generation', async () => {
    const host = permissionContext()
    const catalog = createPermissionCatalog(host.ctx)
    host.generation({ id: 'host-2' })
    assert.equal(host.requests.length, 2)
    host.requests[1](catalogResult('new-read'))
    await tick()
    host.requests[0](catalogResult('old-danger'))
    await tick()
    assert.equal(catalog.get()[0].value, 'new-read')
    catalog.dispose()
  })

  it('rebinds a replaced generation store even when its id is unchanged', async () => {
    const host = permissionContext()
    const catalog = createPermissionCatalog(host.ctx)
    const replacementSubscribers = host.replaceGenerationStore({ id: 'host-1' })
    assert.equal(catalog.get(), undefined)
    assert.equal(host.subscribers(), 0)
    assert.equal(replacementSubscribers(), 1)
    assert.equal(host.requests.length, 2)
    host.requests[0](catalogResult('old-danger'))
    await tick()
    assert.equal(catalog.get(), undefined)
    const loading = catalog.load()
    assert.equal(host.requests.length, 2, 'old finally must not clear the new pending request')
    host.requests[1](catalogResult('new-read'))
    assert.deepEqual(await loading, [{ value: 'new-read', name: 'new-read' }])
    catalog.dispose()
    assert.equal(replacementSubscribers(), 0)
  })

  it('awaits an in-flight invalidation before issuing a permission command', async () => {
    const host = permissionContext()
    const catalog = createPermissionCatalog(host.ctx)
    host.requests[0](catalogResult('read', 'old-danger'))
    await tick()
    host.invalidate()
    const commands = []
    const session = {
      projections: { faceOf: () => ({ getSnapshot: () => ({ currentValue: 'read' }) }) },
      command: async (line) => { commands.push(line); return { ok: true, value: { matched: true } } }
    }
    const cycling = cyclePermissionMode(host.ctx, catalog, session)
    await tick()
    assert.deepEqual(commands, [])
    assert.equal(host.requests.length, 2, 'load joins the pending read, not another fetch')
    host.requests[1](catalogResult('read', 'new-write'))
    await cycling
    assert.deepEqual(commands, ['/permission new-write'])
    catalog.dispose()
  })

  it('refuses an already loaded value invalidated before the command resumes', async () => {
    const host = permissionContext()
    const catalog = createPermissionCatalog(host.ctx)
    host.requests[0](catalogResult('read', 'old-danger'))
    await tick()
    const load = catalog.load
    catalog.load = async () => {
      const value = await load()
      host.generation({ id: 'host-2' })
      return value
    }
    const commands = []
    const session = {
      projections: { faceOf: () => ({ getSnapshot: () => ({ currentValue: 'read' }) }) },
      command: async (line) => { commands.push(line); return { ok: true, value: { matched: true } } }
    }
    await assert.rejects(() => cyclePermissionMode(host.ctx, catalog, session), /catalog/)
    assert.deepEqual(commands, [])
    catalog.dispose()
  })

  it('clears old options after a failed refresh instead of escalating from stale modes', async () => {
    const host = permissionContext()
    const catalog = createPermissionCatalog(host.ctx)
    host.requests[0](catalogResult('read', 'old-danger'))
    await tick()
    host.invalidate()
    host.requests[1]({ ok: false, error: { code: 'gone', message: 'disconnected' } })
    await tick()
    assert.equal(catalog.get(), undefined)
    assert.match(String(catalog.failure()), /gone: disconnected/)
    catalog.dispose()
  })

  it('does not read without an active Host connection or after disposal', async () => {
    const host = permissionContext(null)
    const catalog = createPermissionCatalog(host.ctx)
    assert.equal(host.requests.length, 0)
    assert.equal(await catalog.load(), undefined)
    catalog.dispose()
    host.generation({ id: 'host-2' })
    assert.equal(await catalog.load(), undefined)
    assert.equal(host.requests.length, 0)
  })
})
