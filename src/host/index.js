/** Owner-only keyboard action. Never call the native default-saving picker. */
export const name = 'dsh-keyboard-shortcut'

const validId = value => typeof value === 'string' && value.length > 0 && value.length <= 512 && value.trim() === value

export async function selectForSession(ctx, request) {
  const fail = status => Response.json({ ok: false }, { status })
  if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json') return fail(415)
  const body = await request.json().catch(() => null)
  const { sessionId, provider, model, reasoningEffort } = body ?? {}
  if (![sessionId, provider, model].every(validId) || (reasoningEffort !== undefined && !validId(reasoningEffort))) return fail(400)
  const selection = { provider, model, ...(reasoningEffort === undefined ? {} : { reasoningEffort }) }
  const controller = ctx.sessionController
  // DSH 0.4: use the same per-Agent admission queue as native model changes
  // and image sends. Fail closed if this internal seam moves in a later DSH.
  if (typeof controller.agents?.serializeImageAdmission !== 'function') return fail(503)
  const { agent } = await controller.resolveAgent(sessionId)
  if (!agent || agent.id !== sessionId || agent.session.header.origin === 'subagent') return fail(409)
  return controller.agents.serializeImageAdmission(agent, async () => {
    if (!await ctx.llm.isModelInCatalog(provider, model)) return fail(422)
    await ctx.llm.resolveCallConfig(selection)
    request.signal.throwIfAborted()
    agent.model.select(selection)
    return Response.json({ ok: true, selected: selection })
  })
}

export function apply(ctx) {
  ctx.inject(['connection', 'sessionController', 'llm'], scoped => {
    // Exact Connection routes are authenticated, owner-only and scoped to this fiber.
    scoped.connection.fetch.register({
      path: '/api/keyboard-shortcut/session-model', methods: ['POST'], requestBody: 'buffered',
      fetch: request => selectForSession(scoped, request).catch(() => Response.json({ ok: false }, { status: 409 }))
    })
  })
}
