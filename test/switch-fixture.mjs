import { createSessionSwitcher } from '../src/client/session-switch.js'

// Drive the real keyboard path against the catalog/selection fixtures. Their
// writer is only a recorder; it is not present on the production directory.
function run(ctx, id, action) {
  const binding = ctx.get('sessions').binding(id)
  const { store, load, select } = ctx.get('modelDirectories').directoryFor(id)
  const services = {
    sessions: { binding: () => binding },
    conversation: { input: { for: () => ({ deps: { defaultSink() {} } }) } },
    modelDirectories: { directoryFor: () => ({ load, store: { ...store, subscribe: () => () => {} } }) }
  }
  return new Promise((resolve, reject) => {
    const switcher = createSessionSwitcher({ get: key => services[key] }, {
      delay: 0,
      async write(_, selection) {
        const result = await select(selection)
        if (!result.ok) throw new Error(`${result.error.code}: ${result.error.message}`)
      },
      feedback(_, phase, target, error) {
        if (phase === 'confirmed') resolve(target.label)
        if (phase === 'failed') reject(error)
      }
    })
    switcher.press(id, action)
  })
}

export const cycleModel = (ctx, id, scope, direction) => run(ctx, id, { scope, direction })
export const stepEffort = (ctx, id, effort) => run(ctx, id, { effort })
