import { planCycle } from './model-cycle.js'
import { planEffort, readSelection } from './effort-step.js'

const same = (a, b) => a?.provider === b?.provider && a?.model === b?.model && a?.reasoningEffort === b?.reasoningEffort

export async function writeSelection(sessionId, selection, signal) {
  const response = await fetch('api/keyboard-shortcut/session-model', {
    method: 'POST', credentials: 'same-origin', redirect: 'error', signal,
    headers: { 'content-type': 'application/json' }, body: JSON.stringify({ sessionId, ...selection })
  })
  if (!response.ok) throw new Error(`session model: HTTP ${response.status}`)
  const result = await response.json()
  if (!result.ok || !same(result.selected, selection)) throw new Error('unconfirmed session model')
}

/** One coalescing lane per retained binding. The native picker remains the
 * only default writer. Do not optimistically modify the Session projection. */
export function createSessionSwitcher(ctx, { feedback, write = writeSelection, delay = 150 }) {
  const lanes = new Map()
  // A successful HTTP response can beat its corresponding projection frame.
  const receipts = new WeakMap()
  let disposed = false

  function close(lane) {
    if (lanes.get(lane.id) !== lane) return
    lanes.delete(lane.id)
    clearTimeout(lane.timer)
    lane.abort.abort()
    lane.unsubscribe?.()
    if (lane.deps.defaultSink === lane.guard) lane.deps.defaultSink = lane.sink
  }

  function finish(lane, error) {
    if (lanes.get(lane.id) !== lane) return false
    close(lane)
    feedback(lane.id, error ? 'failed' : 'confirmed', lane.target, error)
    return !error
  }

  // Writes are ordered, even if the next burst starts while the Host is busy.
  function flush(lane) {
    clearTimeout(lane.timer)
    if (lane.running) return lane.running
    lane.running = drain(lane)
    return lane.running
  }

  async function drain(lane) {
    try {
      if (lane.loading) await lane.loading
      while (lanes.get(lane.id) === lane) {
        const target = lane.target
        if (ctx.get('sessions')?.binding(lane.id) !== lane.binding) throw new Error('session closed')
        if (!same(target.selection, lane.confirmed)) {
          const signal = AbortSignal.any([lane.abort.signal, AbortSignal.timeout(10000)])
          const previous = readSelection(ctx, lane.id)
          await write(lane.id, target.selection, signal)
          signal.throwIfAborted()
          receipts.set(lane.binding, { previous, selection: target.selection })
          lane.confirmed = target.selection
        }
        if (lane.target === target) return finish(lane)
        if (!lane.sending && lane.due > Date.now()) {
          lane.running = undefined
          return false // a later keystroke has already armed its own timer
        }
      }
    } catch (error) {
      return finish(lane, error)
    }
    return false
  }

  function open(id, binding, directory) {
    // DSH 0.4's regular Enter and Send button share this promise-returning
    // sink. Guard this binding only, for the lifetime of an outstanding change.
    // A failed sink keeps the original text and attachments in the composer.
    const deps = ctx.get('conversation')?.input?.for(binding.ctx)?.deps
    if (typeof deps?.defaultSink !== 'function') throw new Error('composer guard unavailable')
    const lane = { id, binding, directory, deps, sink: deps.defaultSink, abort: new AbortController(), queued: [] }
    lane.guard = async (...args) => {
      if (lane.sending || lanes.get(id) !== lane) return { kind: 'error' }
      lane.sending = true
      if (!await flush(lane) || args[3]?.aborted || disposed || ctx.get('sessions')?.binding(id) !== binding) {
        return { kind: 'error' }
      }
      return lane.sink.apply(deps, args)
    }
    deps.defaultSink = lane.guard
    lanes.set(id, lane)
    lane.unsubscribe = directory.store.subscribe(() => {
      // A later mouse choice takes priority over an uncommitted preview.
      if (!directory.store.getSnapshot().pending) return
      receipts.delete(binding)
      close(lane)
      feedback(id, lane.sending ? 'interrupted' : 'cancelled', lane.target)
    })
    return lane
  }

  function preview(lane, action) {
    const state = lane.directory.store.getSnapshot()
    const recorded = readSelection(ctx, lane.id)
    const receipt = receipts.get(lane.binding)
    if (receipt && receipt.previous !== recorded) receipts.delete(lane.binding)
    lane.confirmed ??= receipts.get(lane.binding)?.selection ?? recorded ?? state.current ?? undefined
    const from = lane.target?.selection ?? lane.confirmed
    const plan = action.effort
      ? planEffort(state, from, action.effort)
      : planCycle(state, from, action.scope, action.direction)
    const modelName = action.effort
      ? lane.target?.modelName ?? state.groups?.find(g => g.id === from.provider)?.models.find(m => m.id === from.model)?.name ?? from.model
      : plan.modelName
    lane.target = { ...plan, action, modelName }
    feedback(lane.id, 'pending', lane.target)
    clearTimeout(lane.timer)
    lane.due = Date.now() + delay
    lane.timer = setTimeout(() => flush(lane), delay)
  }

  function press(id, action) {
    if (disposed) return
    let lane = lanes.get(id)
    try {
      const binding = ctx.get('sessions')?.binding(id)
      if (lane && lane.binding !== binding) { close(lane); lane = undefined }
      if (!binding || lane?.sending) return
      const directory = lane?.directory ?? ctx.get('modelDirectories').directoryFor(id)
      const state = directory.store.getSnapshot()
      if (state.pending) return
      lane ??= open(id, binding, directory)
      if (lane.loading || !state.groups?.length && state.status !== 'ready') {
        lane.queued.push(action)
        lane.loading ??= directory.load().then(() => {
          if (lanes.get(id) !== lane) return
          lane.loading = undefined
          for (const item of lane.queued.splice(0)) preview(lane, item)
        }).catch(error => finish(lane, error))
      } else {
        preview(lane, action)
      }
    } catch (error) {
      if (lane && !lane.target) close(lane)
      feedback(id, 'failed', { action }, error)
    }
  }

  return {
    press,
    dispose() {
      disposed = true
      for (const lane of lanes.values()) close(lane)
    }
  }
}
