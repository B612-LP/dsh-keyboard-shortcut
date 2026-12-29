import assert from 'node:assert/strict'
import { test } from 'node:test'
import { setTimeout as wait } from 'node:timers/promises'
import { createSessionSwitcher } from '../src/client/session-switch.js'
import { apply } from '../src/host/index.js'

function setup({ write, delay = 150 } = {}) {
  const writes = [], sent = [], events = []
  const bindings = new Map(['s', 'other'].map(id => {
    const state = {
      status: 'ready', current: { provider: 'p', model: 'a', reasoningEffort: 'high' },
      groups: [{ id: 'p', models: ['a', 'b', 'c'].map(id => ({
        id, name: id, reasoning: { efforts: [{ id: 'low', name: 'Low' }, { id: 'high', name: 'High' }] }
      })) }]
    }
    const listeners = new Set()
    const binding = {
      ctx: { deps: { async defaultSink(...args) { sent.push([id, ...args]); return { kind: 'success' } } } },
      session: { projections: { faceOf: () => ({ getSnapshot: () => ({ next: state.current }) }) } },
      state, listeners,
      directory: {
        select: () => assert.fail('must never call native default-saving picker'),
        load: () => assert.fail('must skip loading cached directory'),
        store: { getSnapshot: () => state, subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn) } }
      }
    }
    return [id, binding]
  }))
  const services = {
    sessions: { binding: id => bindings.get(id) }, conversation: { input: { for: ctx => ctx } },
    modelDirectories: { directoryFor: id => bindings.get(id).directory }
  }
  const switcher = createSessionSwitcher({ get: k => services[k] }, {
    delay, feedback: (id, phase, target) => events.push([id, phase, target?.selection?.model]),
    async write(id, selection, signal) {
      writes.push([id, selection.model, selection.reasoningEffort])
      await write?.(id, selection, signal)
      signal.throwIfAborted()
      bindings.get(id).state.current = selection
    }
  })
  const binding = bindings.get('s')
  return { ...switcher, bindings, binding, deps: binding.ctx.deps, writes, events, sent }
}

const next = { direction: 1 }
test('instant previews, one per-session commit, including effort, with no writes on wrap back', async () => {
  const x = setup({ delay: 10 })
  x.press('s', next); x.press('s', next); x.press('s', { effort: -1 })
  x.press('other', next); x.press('other', { direction: -1 })
  assert.deepEqual(x.events.map(e => e[2]), ['b', 'c', 'c', 'b', 'a'])
  assert.equal(x.writes.length, 0)
  await wait(30)
  assert.deepEqual(x.writes, [['s', 'c', 'low']])
  assert.equal(x.binding.listeners.size, 0)
})

test('immediate send flushes and waits for the exact target, other chat is not blocked', async () => {
  const gate = Promise.withResolvers()
  const x = setup({ write: () => gate.promise })
  const original = x.deps.defaultSink
  x.press('s', next)
  const sent = x.deps.defaultSink('draft', ['img'], 'steer')
  assert.equal((await x.deps.defaultSink('duplicate')).kind, 'error')
  await x.bindings.get('other').ctx.deps.defaultSink('unrelated')
  assert.deepEqual(x.writes, [['s', 'b', 'high']])
  assert.deepEqual(x.sent, [['other', 'unrelated']])
  gate.resolve()
  assert.equal((await sent).kind, 'success')
  assert.deepEqual(x.sent[1], ['s', 'draft', ['img'], 'steer'])
  assert.equal(x.deps.defaultSink, original)
})

test('rejection keeps the draft, restores the sink and never guesses a new current selection', async () => {
  const x = setup({ write: async () => { throw new Error('denied') } })
  const original = x.deps.defaultSink
  x.press('s', next)
  assert.equal((await x.deps.defaultSink('draft')).kind, 'error')
  assert.equal(x.deps.defaultSink, original)
  assert.equal(x.events.at(-1)[1], 'failed')
  assert.equal(x.sent.length, 0)
  assert.equal(x.binding.state.current.model, 'a')
})

test('a later burst cannot be overwritten by a slow first response', async () => {
  const gate = Promise.withResolvers()
  const x = setup({ delay: 1, write: () => gate.promise })
  x.press('s', next)
  await wait(10)
  x.press('s', next)
  const send = x.deps.defaultSink('after')
  assert.equal(x.writes.length, 1)
  gate.resolve()
  await send
  assert.deepEqual(x.writes.map(w => w[1]), ['b', 'c'])
  assert.deepEqual(x.events.filter(e => e[1] === 'confirmed'), [['s', 'confirmed', 'c']])
})

test('picker takeover, disposal and binding replacement never submit stale targets', async () => {
  for (const event of ['mouse', 'dispose', 'replace']) {
    const x = setup({ delay: 3 })
    const original = x.deps.defaultSink
    x.press('s', next)
    if (event === 'dispose') x.dispose()
    if (event === 'replace') x.bindings.delete('s')
    if (event === 'mouse') {
      x.binding.state.pending = { provider: 'p', model: 'c' }
      for (const fn of x.binding.listeners) fn()
    }
    await wait(12)
    assert.equal(x.deps.defaultSink, original)
    assert.equal(x.writes.length, 0)
  }
})

test('cold catalog keeps the send behind the entire queued burst', async () => {
  const x = setup()
  const groups = x.binding.state.groups
  const state = x.binding.directory.store.getSnapshot()
  state.groups = []; state.status = 'loading'
  x.binding.directory.load = async () => { await wait(5); state.groups = groups; state.status = 'ready' }
  x.press('s', next); x.press('s', next)
  await x.deps.defaultSink('text')
  assert.deepEqual(x.writes, [['s', 'c', 'high']])
  assert.equal(x.sent.length, 1)
})

test('a confirmed receipt wins until the projection arrives, then the picker wins', async () => {
  const x = setup({ delay: 2 })
  const stale = x.binding.state.current
  x.press('s', next)
  await wait(10)
  x.binding.state.current = stale
  x.press('s', next)
  await wait(10)
  x.binding.state.current = { ...stale }
  x.press('s', next)
  await wait(10)
  assert.deepEqual(x.writes.map(w => w[1]), ['b', 'c', 'b'])
})

test('owner Fetch route only selects the resolved agent after native admission, never persists a default', async () => {
  const calls = []
  let route
  const agent = { id: 's', session: { header: {} }, model: { select: value => calls.push(value) } }
  const ctx = {
    connection: { fetch: { register: r => { route = r } } },
    sessionController: { resolveAgent: async () => ({ agent }), agents: {
      serializeImageAdmission(a, run) { assert.equal(a, agent); calls.push('admission'); return run() }
    } },
    llm: { isModelInCatalog: async (_, m) => m === 'b', resolveCallConfig: async () => { calls.push('checked') } },
    agentDefaultModel: { saveSelection: () => calls.push('global') }
  }
  apply({ inject: (_, run) => run(ctx) })
  assert.deepEqual(route.methods, ['POST'])
  const post = body => route.fetch(new Request('http://localhost' + route.path, {
    method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body)
  }))
  const input = { sessionId: 's', provider: 'p', model: 'b', reasoningEffort: 'high' }
  assert.equal((await post({})).status, 400)
  assert.equal((await post({ ...input, sessionId: 'other' })).status, 409)
  assert.equal((await post({ ...input, model: 'missing' })).status, 422)
  assert.equal((await post(input)).status, 200)
  assert.deepEqual(calls, ['admission', 'admission', 'checked', { provider: 'p', model: 'b', reasoningEffort: 'high' }])
  delete ctx.sessionController.agents
  assert.equal((await post(input)).status, 503)
})
