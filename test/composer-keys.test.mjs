/**
 * Unit tests for the composer key remap.
 *
 * Property rewrites use KeyboardEvent-shaped objects; capture-listener tests
 * use a minimal DOM surface, so no browser or live host is needed.
 */

import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import { applyFlags, installComposerKeys, rewriteFor } from '../src/client/composer-keys.js'

/**
 * Build an object shaped like the modifier flags of a `KeyboardEvent`.
 *
 * The flags live on a prototype, mirroring the real accessor properties, so the
 * rewrite has to shadow them rather than assign.
 *
 * @param flags - Initial flag values.
 * @returns The stub event.
 */
function eventStub(flags = {}) {
  const prototype = {
    get shiftKey() {
      return false
    },
    get ctrlKey() {
      return false
    },
    get metaKey() {
      return false
    },
    get altKey() {
      return false
    }
  }
  const event = Object.create(prototype)
  for (const key of ['shiftKey', 'ctrlKey', 'metaKey', 'altKey']) {
    if (key in flags) {
      Object.defineProperty(event, key, { value: flags[key], configurable: true, enumerable: true })
    }
  }
  return event
}

describe('rewriteFor', () => {
  it('turns a bare Enter into a shifted Enter, so the browser inserts the break', () => {
    assert.deepEqual(rewriteFor(eventStub()), { shiftKey: true, ctrlKey: false, metaKey: false })
  })

  it('turns Ctrl+Enter into a bare Enter, which the composer reads as send', () => {
    assert.deepEqual(rewriteFor(eventStub({ ctrlKey: true })), {
      shiftKey: false,
      ctrlKey: false,
      metaKey: false
    })
  })

  it('turns Cmd+Enter into a bare Enter as well', () => {
    assert.deepEqual(rewriteFor(eventStub({ metaKey: true })), {
      shiftKey: false,
      ctrlKey: false,
      metaKey: false
    })
  })

  it('turns Shift+Enter into Ctrl+Enter, the complementary Queue/Steer gesture', () => {
    assert.deepEqual(rewriteFor(eventStub({ shiftKey: true })), {
      shiftKey: false,
      ctrlKey: true,
      metaKey: false
    })
  })

  it('leaves Alt combinations alone, because the stock command absorbs them', () => {
    assert.equal(rewriteFor(eventStub({ altKey: true })), undefined)
    assert.equal(rewriteFor(eventStub({ altKey: true, shiftKey: true })), undefined)
  })

  it('leaves Ctrl+Meta alone, because the stock command already consumes it', () => {
    assert.equal(rewriteFor(eventStub({ ctrlKey: true, metaKey: true })), undefined)
  })

  it('leaves Ctrl/Cmd+Shift+Enter alone, because the stock command consumes it', () => {
    assert.equal(rewriteFor(eventStub({ ctrlKey: true, shiftKey: true })), undefined)
    assert.equal(rewriteFor(eventStub({ metaKey: true, shiftKey: true })), undefined)
  })

  it('leaves AltGraph alone even when altKey is false', () => {
    const event = eventStub()
    event.getModifierState = (key) => key === 'AltGraph'
    assert.equal(rewriteFor(event), undefined)
  })
})

describe('applyFlags', () => {
  it('makes the requested flags readable, shadowing the prototype accessors', () => {
    const event = eventStub()
    assert.equal(applyFlags(event, { shiftKey: true }), true)
    assert.equal(event.shiftKey, true)
    assert.equal(event.ctrlKey, false)
    assert.equal(event.metaKey, false)
  })

  it('reports failure when a flag cannot be redefined', () => {
    const event = eventStub()
    Object.defineProperty(event, 'shiftKey', { value: false, configurable: false })
    assert.equal(applyFlags(event, { shiftKey: true }), false)
  })

  it('does not touch the keys the remap never writes', () => {
    const event = eventStub({ altKey: true })
    applyFlags(event, { shiftKey: true })
    assert.equal(event.altKey, true)
  })

  it('preflights later non-configurable flags before changing any flag', () => {
    const event = eventStub()
    Object.defineProperty(event, 'ctrlKey', { value: false, configurable: false })
    const before = Object.getOwnPropertyDescriptors(event)
    assert.equal(applyFlags(event, { shiftKey: true }), false)
    assert.deepEqual(Object.getOwnPropertyDescriptors(event), before)
  })

  it('preflights missing flags on a non-extensible event before changing existing flags', () => {
    const event = eventStub({ shiftKey: true })
    Object.preventExtensions(event)
    const before = Object.getOwnPropertyDescriptors(event)
    assert.equal(applyFlags(event, { ctrlKey: true }), false)
    assert.deepEqual(Object.getOwnPropertyDescriptors(event), before)
  })

  it('can rewrite configurable own flags on a non-extensible event', () => {
    const event = eventStub({ shiftKey: true, ctrlKey: false, metaKey: false })
    Object.preventExtensions(event)
    assert.equal(applyFlags(event, { ctrlKey: true }), true)
    assert.equal(event.shiftKey, false)
    assert.equal(event.ctrlKey, true)
  })

  it('restores exact own descriptors and absent properties when a later write throws', () => {
    const target = eventStub({ ctrlKey: true })
    Object.defineProperty(target, 'shiftKey', {
      get: () => true,
      configurable: true,
      enumerable: false
    })
    const before = Object.getOwnPropertyDescriptors(target)
    let fail = true
    const event = new Proxy(target, {
      defineProperty(object, key, descriptor) {
        if (key === 'ctrlKey' && fail) {
          fail = false
          throw new Error('simulated host property failure')
        }
        return Reflect.defineProperty(object, key, descriptor)
      }
    })
    assert.equal(applyFlags(event, {}), false)
    assert.deepEqual(Object.getOwnPropertyDescriptors(target), before)
  })

  it('removes newly shadowed properties when readback does not match', () => {
    const target = eventStub()
    const before = Object.getOwnPropertyDescriptors(target)
    const event = new Proxy(target, {
      get(object, key, receiver) {
        return key === 'ctrlKey' ? true : Reflect.get(object, key, receiver)
      }
    })
    assert.equal(applyFlags(event, { shiftKey: true }), false)
    assert.deepEqual(Object.getOwnPropertyDescriptors(target), before)
  })

  it('rolls back when readback throws instead of leaking changed flags', () => {
    const target = eventStub()
    const before = Object.getOwnPropertyDescriptors(target)
    const event = new Proxy(target, {
      get(object, key, receiver) {
        if (key === 'ctrlKey') throw new Error('simulated host read failure')
        return Reflect.get(object, key, receiver)
      }
    })
    assert.equal(applyFlags(event, { shiftKey: true }), false)
    assert.deepEqual(Object.getOwnPropertyDescriptors(target), before)
  })
})

/** Minimal DOM/event surface for the capture listener, without starting a browser. */
function composerHarness(t) {
  const originalElement = Object.getOwnPropertyDescriptor(globalThis, 'Element')
  class ElementStub {
    constructor(attributes = {}, parent = null) {
      this.attributes = new Map(Object.entries(attributes))
      this.parent = parent
    }

    matches(selector) {
      return selector === '[data-composer-input]' && this.hasAttribute('data-composer-input')
    }

    closest(selector) {
      if (selector === '[inert]' && this.hasAttribute('inert')) return this
      return this.parent?.closest(selector) ?? null
    }

    hasAttribute(name) {
      return this.attributes.has(name)
    }

    getAttribute(name) {
      return this.attributes.get(name) ?? null
    }
  }
  globalThis.Element = ElementStub
  t.after(() => {
    if (originalElement) Object.defineProperty(globalThis, 'Element', originalElement)
    else delete globalThis.Element
  })

  const listeners = new Map()
  const state = { enabled: true, menuOpen: false }
  const doc = {
    querySelector: () => (state.menuOpen ? {} : null),
    defaultView: {
      addEventListener(type, listener, capture) {
        assert.equal(capture, true)
        if (!listeners.has(type)) listeners.set(type, new Set())
        listeners.get(type).add(listener)
      },
      removeEventListener(type, listener, capture) {
        assert.equal(capture, true)
        listeners.get(type)?.delete(listener)
      }
    }
  }
  const root = new ElementStub({ 'data-composer-input': '', contenteditable: 'true' })
  const child = new ElementStub({}, root)
  const dispose = installComposerKeys(doc, () => state.enabled)
  t.after(dispose)
  return {
    root,
    state,
    listeners,
    dispose,
    event(flags = {}, overrides = {}) {
      return Object.assign(eventStub(flags), {
        key: 'Enter',
        code: 'Enter',
        keyCode: 13,
        isComposing: false,
        defaultPrevented: false,
        repeat: false,
        getModifierState: () => false,
        composedPath: () => [child, root],
        preventDefault: () => assert.fail('the remap must not prevent the trusted event'),
        stopPropagation: () => assert.fail('the remap must not stop the trusted event'),
        ...overrides
      })
    },
    dispatch(event, type = 'keydown') {
      for (const listener of listeners.get(type) ?? []) listener(event)
    }
  }
}

function assertUnchanged(harness, event) {
  const before = Object.getOwnPropertyDescriptors(event)
  harness.dispatch(event)
  assert.deepEqual(Object.getOwnPropertyDescriptors(event), before)
}

describe('installComposerKeys', () => {
  it('keeps the three normal paths on the original event without consuming it', (t) => {
    const harness = composerHarness(t)
    for (const [flags, expected] of [
      [{}, { shiftKey: true, ctrlKey: false, metaKey: false }],
      [{ ctrlKey: true }, { shiftKey: false, ctrlKey: false, metaKey: false }],
      [{ metaKey: true }, { shiftKey: false, ctrlKey: false, metaKey: false }],
      [{ shiftKey: true }, { shiftKey: false, ctrlKey: true, metaKey: false }]
    ]) {
      const event = harness.event(flags)
      harness.dispatch(event)
      for (const [key, value] of Object.entries(expected)) assert.equal(event[key], value)
    }
  })

  it('leaves all protected modifier combinations unchanged in capture', (t) => {
    const harness = composerHarness(t)
    for (const flags of [
      { altKey: true },
      { ctrlKey: true, metaKey: true },
      { ctrlKey: true, shiftKey: true },
      { metaKey: true, shiftKey: true }
    ]) assertUnchanged(harness, harness.event(flags))
    assertUnchanged(harness, harness.event({}, { getModifierState: (key) => key === 'AltGraph' }))
  })

  it('leaves repeated Enter gestures untouched', (t) => {
    const harness = composerHarness(t)
    for (const flags of [{}, { ctrlKey: true }, { metaKey: true }, { shiftKey: true }]) {
      assertUnchanged(harness, harness.event(flags, { repeat: true }))
    }
  })

  it('respects the existing option, key, native IME and default-prevented guards', (t) => {
    const harness = composerHarness(t)
    for (const overrides of [
      { key: 'a' },
      { code: 'NumpadEnter' },
      { isComposing: true },
      { keyCode: 229 },
      { defaultPrevented: true }
    ]) assertUnchanged(harness, harness.event({}, overrides))
    harness.state.enabled = false
    assertUnchanged(harness, harness.event())
  })

  it('respects composer ownership, inert, readonly and trigger-menu guards', (t) => {
    const harness = composerHarness(t)
    assertUnchanged(harness, harness.event({}, { composedPath: () => [] }))
    harness.root.attributes.set('inert', '')
    assertUnchanged(harness, harness.event())
    harness.root.attributes.delete('inert')
    harness.root.attributes.set('contenteditable', 'false')
    assertUnchanged(harness, harness.event())
    harness.root.attributes.set('contenteditable', 'true')
    harness.state.menuOpen = true
    assertUnchanged(harness, harness.event())
  })

  it('respects the composer composing attribute even when native flags are clear', (t) => {
    const harness = composerHarness(t)
    harness.root.attributes.set('data-composer-composing', '')
    for (const flags of [{}, { ctrlKey: true }, { metaKey: true }, { shiftKey: true }]) {
      assertUnchanged(harness, harness.event(flags))
    }
  })

  it('protects compositionstart before the host publishes its composing attribute', (t) => {
    const harness = composerHarness(t)
    harness.dispatch(harness.event(), 'compositionstart')
    assertUnchanged(harness, harness.event())
  })

  it('protects the 10ms window after compositionend removes the composing attribute', (t) => {
    const harness = composerHarness(t)
    let now = 100
    t.mock.method(Date, 'now', () => now)
    harness.root.attributes.set('data-composer-composing', '')
    harness.dispatch(harness.event(), 'compositionend')
    harness.root.attributes.delete('data-composer-composing')
    for (now of [100, 109]) {
      for (const flags of [{}, { ctrlKey: true }, { shiftKey: true }]) {
        assertUnchanged(harness, harness.event(flags))
      }
    }
    now = 110
    const event = harness.event({ ctrlKey: true })
    harness.dispatch(event)
    assert.equal(event.ctrlKey, false)
    assert.equal(event.shiftKey, false)
  })

  it('clears composition state when the same root ends while readonly or inert', (t) => {
    const harness = composerHarness(t)
    let now = 100
    t.mock.method(Date, 'now', () => now)
    for (const [attribute, value] of [['contenteditable', 'false'], ['inert', '']]) {
      harness.dispatch(harness.event(), 'compositionstart')
      harness.root.attributes.set(attribute, value)
      harness.dispatch(harness.event(), 'compositionend')
      harness.root.attributes.delete(attribute)
      harness.root.attributes.set('contenteditable', 'true')
      now += 10
      const event = harness.event()
      harness.dispatch(event)
      assert.equal(event.shiftKey, true)
    }
  })

  it('does not let composition in another root block this composer', (t) => {
    const harness = composerHarness(t)
    const otherRoot = new harness.root.constructor({ 'data-composer-input': '', contenteditable: 'true' })
    harness.dispatch(harness.event({}, { composedPath: () => [otherRoot] }), 'compositionstart')
    harness.dispatch(harness.event({}, { composedPath: () => [otherRoot] }), 'compositionend')
    const event = harness.event()
    harness.dispatch(event)
    assert.equal(event.shiftKey, true)
  })

  it('disposes key and composition listeners', (t) => {
    const harness = composerHarness(t)
    harness.dispose()
    for (const listeners of harness.listeners.values()) assert.equal(listeners.size, 0)
    assertUnchanged(harness, harness.event())
  })
})
