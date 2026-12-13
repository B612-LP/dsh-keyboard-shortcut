import { createElement as h, useRef, useState } from 'react'
import { moveCycleKey } from './model-cycle.js'

export const ORDER_STYLES = `
.dshKbd_order{
  container-type:inline-size; margin:0 0 8px; padding:0; list-style:none;
  border:1px solid var(--dsw-alias-border-l2); border-radius:var(--dsw-radius-md,10px); overflow:hidden;
}
.dshKbd_order > li{
  display:grid; grid-template-columns:24px 20px minmax(0,1fr) minmax(0,auto) 60px;
  align-items:center; gap:8px; min-height:40px; padding:0 8px;
  color:var(--dsw-alias-label-primary); font-size:13px; line-height:20px;
}
.dshKbd_order > li + li{border-top:.5px solid var(--dsw-alias-border-l2)}
.dshKbd_order > li:hover{background:var(--dsw-alias-interactive-bg-hover)}
.dshKbd_order > li[data-moving]{background:var(--dsw-alias-bg-module-platform);box-shadow:inset 3px 0 var(--dsw-alias-brand-primary)}
.dshKbd_orderActions{display:flex;gap:4px}
.dshKbd_order button,.dshKbd_grip{
  appearance:none; display:grid; place-items:center; width:28px; height:28px; padding:0;
  color:var(--dsw-alias-label-secondary); background:transparent; border:0;
  border-radius:var(--dsw-radius-sm,6px); cursor:pointer;
}
.dshKbd_order button:enabled:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
.dshKbd_order button:disabled{opacity:.22;cursor:default}
.dshKbd_order button:focus-visible{outline:2px solid var(--dsw-alias-brand-primary)}
.dshKbd_grip{touch-action:none;cursor:grab;user-select:none;width:24px;height:36px;color:var(--dsw-alias-label-tertiary)}
.dshKbd_grip:hover{color:var(--dsw-alias-label-primary)}
.dshKbd_order > li:only-child .dshKbd_grip{visibility:hidden}
.dshKbd_order[data-dragging],.dshKbd_order[data-dragging] *{cursor:grabbing;user-select:none}
.dshKbd_orderIndex{font-variant-numeric:tabular-nums;color:var(--dsw-alias-label-secondary);font-size:12px;text-align:center}
.dshKbd_orderName,.dshKbd_orderProvider{white-space:nowrap;text-overflow:ellipsis;overflow:hidden}
.dshKbd_orderProvider{max-width:30cqi;font-size:11px;color:var(--dsw-alias-label-tertiary);margin-right:6px;text-align:right}
@container (max-width:420px){
  .dshKbd_order > li{grid-template-columns:24px 16px minmax(0,1fr) 60px;gap:4px;padding:0 4px}
  .dshKbd_orderProvider{display:none}
}
`

function glyph(path) {
  return h('svg', { 'aria-hidden': true, width: 16, height: 16, viewBox: '0 0 16 16', fill: 'none' },
    h('path', { d: path, stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' }))
}

/** Preview in place, but write only on release. The list keeps pointer capture
 * even while keyed rows move. A preference change cancels a stale preview. */
export function CycleOrder({ cycle, save, t }) {
  const { models, keys } = cycle
  const list = useRef(null)
  const [drag, setDrag] = useState(null)
  const active = drag?.cycle === cycle ? drag : null
  const rows = active ? moveCycleKey(models, active.source, active.target) : models

  function start(event, source) {
    if (!event.isPrimary || event.button !== 0 || models.length < 2) return
    event.preventDefault()
    list.current.setPointerCapture(event.pointerId)
    setDrag({ cycle, source, target: source, pointer: event.pointerId })
  }

  function track(event) {
    if (!active || event.pointerId !== active.pointer) return
    const children = Array.from(list.current.children)
    const index = children.findIndex((row) => row.getBoundingClientRect().bottom > event.clientY)
    const target = models.at(index)
    if (event.type === 'pointerup') {
      setDrag(null)
      if (target !== active.source) save(moveCycleKey(keys, active.source.key, target.key))
    } else if (target !== active.target) {
      setDrag({ ...active, target })
      children.at(index).scrollIntoView({ block: 'nearest' })
    }
  }

  function arrow(entry, index, delta) {
    const label = t(delta < 0 ? 'cycle.up' : 'cycle.down')
    const target = models[index + delta]
    return h('button', {
      type: 'button', title: label, 'aria-label': `${label} · ${entry.model.name ?? entry.model.id} · ${entry.providerName}`,
      disabled: !target,
      onClick: () => save(moveCycleKey(keys, entry.key, target.key))
    }, glyph(delta < 0 ? 'M3.5 10 8 5.5 12.5 10' : 'M3.5 6 8 10.5 12.5 6'))
  }

  return h('ol', {
    ref: list, className: 'dshKbd_order', 'aria-label': t('cycle.order'), 'aria-live': 'polite',
    'data-dragging': active ? '' : undefined,
    onPointerMove: track, onPointerUp: track, onLostPointerCapture: () => setDrag(null)
  }, rows.map((entry, index) => h('li', {
    key: entry.key, title: entry.key, 'data-moving': active?.source === entry ? '' : undefined
  },
  h('span', { className: 'dshKbd_grip', title: t('cycle.drag'), 'aria-hidden': true, onPointerDown: (event) => start(event, entry) },
    glyph('M6 4h.1 M10 4h.1 M6 8h.1 M10 8h.1 M6 12h.1 M10 12h.1')),
  h('span', { className: 'dshKbd_orderIndex' }, index + 1),
  h('span', { className: 'dshKbd_orderName' }, entry.model.name ?? entry.model.id),
  h('span', { className: 'dshKbd_orderProvider' }, entry.providerName),
  h('span', { className: 'dshKbd_orderActions' }, arrow(entry, index, -1), arrow(entry, index, 1)))))
}
