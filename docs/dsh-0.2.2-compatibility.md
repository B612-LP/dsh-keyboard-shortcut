# DSH 0.2.2 compatibility branch

Target: official **DSH 0.2.2-rc.1** (npm release), not an arbitrary development checkout.
Branch: `compat/dsh-0.2.2-rc.1`. Package: `0.4.1-b612.1`.

## Status and preserved behaviour

This is a prepared upgrade branch, **not a change to the running Desktop profile**.
The installed B612 customizations were preserved in commit `871da0f`, including the
previously uncommitted client source and executable bundle. The branch now builds
its committed bundle reproducibly with the existing lockfile.

- macOS: Cmd+1 next model, Cmd+2 previous model, Cmd+3 effort down, Cmd+4 effort up.
- The existing exact `provider/model` scope, model selection UI, provider labels,
  and user preferences under `dsh.keyboard-shortcut.v1` are preserved.
- No provider credentials, active profile, user keybindings, or usage plugin are
  included in or changed by this branch.

The release compatibility entries for 0.2.1-rc.5 and 0.2.2-rc.1 remain `unknown`
until **live Desktop acceptance**. Code review and offline contracts do not establish
trusted keyboard behaviour or visual compatibility in a real Electron renderer.
The older 0.2.0-rc.2 declaration is inherited, not a new verification result.

## Adaptations

1. Model and effort changes use the loaded model directory's `current`, matching
   the composer. Historical `lastUsed` must not override `next ?? catalog.default`,
   especially when providers share a model id or effort levels differ.
2. A missing main-view session disables session-changing commands. The first item
   in the Host session catalog is not a safe fallback for an active conversation.
3. Permission catalog reads are fenced by connection generation and refresh epoch.
   Reconnect, invalidation, failed refresh, and disposal clear stale options;
   a shortcut joins an active refresh before deciding which preset to apply.
4. Ctrl/Cmd+/ takeover distinguishes single keys from the new `secondCode` chords.
5. Composer remapping preserves unsupported modifier combinations and IME/repeat
   guards, and avoids leaving ordinary events half-rewritten after a failure.

Public release references used for the offline audit:

- [Official DSH release notes](https://github.com/deepseek-ai/deepseek-harness/releases)
- [Model directory 0.2.2-rc.1](https://registry.npmjs.org/@deepseek-ai/dsh-client-ui-model-selection/0.2.2-rc.1)
- [Permission picker 0.2.2-rc.1](https://registry.npmjs.org/@deepseek-ai/dsh-client-ui-permission-presets/0.2.2-rc.1)
- [Shortcut service 0.2.2-rc.1](https://registry.npmjs.org/@deepseek-ai/dsh-client-shortcuts/0.2.2-rc.1)
- [Conversation composer 0.2.2-rc.1](https://registry.npmjs.org/@deepseek-ai/dsh-client-ui-conversation/0.2.2-rc.1)

## Reproduce the local checks

```sh
npm ci --ignore-scripts
npm run build
npm test
```

The regression suite covers model-directory defaults versus historical projections,
exact provider scope and reverse wrapping, connection-generation changes and late
permission responses, pending/failed refreshes, disposal, shortcut chord takeover,
main-view targeting, the B612 digit defaults, and composer remap guards. The new
core contract tests were also run against the pre-fix implementation and exposed
11 failures before the fixes. Tests use isolated fixtures, not a live Host.

Verified on 2026-11-06: `npm test` passed **176/176**, `npm run check` confirmed
the committed build output is current, and a package dry-run included both the
client bundle and this guide. An independent permission-race fixture passed 6/6.

## Switch only during the planned Desktop upgrade

1. Finish active tasks. Take a fresh local backup of the Desktop profile, lockfile,
   application, relevant data, and the actually installed keyboard source/bundle.
   Do not upload backups containing credentials.
2. Upgrade the Desktop application in its planned maintenance window. This branch
   does not update DSH, other plugins, or the global CLI.
3. Change the keyboard dependency to the branch source below using the Desktop
   application's managed-profile installation path. Do not use an old global CLI
   to force changes into the Electron-managed `desktop` profile.
4. Reload the client through the supported Desktop workflow. Plugin HMR does not
   replace an upgraded Host process.

```text
github:B612-LP/dsh-keyboard-shortcut#compat/dsh-0.2.2-rc.1
```

Git branch names move. For repeatable installs, pin the reviewed commit resolved
from that branch; retain the old installed customization backup for rollback.

## First-upgrade acceptance checklist

- Settings page appears, sections/model-scope picker render, saved bindings survive.
- Cmd+1/2 cycle in both directions only among the intended provider/model entries;
  Cmd+3/4 match the composer's actual effort, including a new/blank conversation.
- No model or permission write occurs when no main conversation is selected.
- Permission cycle follows the connected Host after reconnect and does not act on
  a stale catalog when refreshing or offline. Use a disposable test session.
- With remapping enabled, test trusted Enter, Ctrl/Cmd+Enter, Shift+Enter, IME
  candidate confirmation, rapid composition end, long-held keys, and slash menus.
  Ctrl/Cmd+Shift+Enter must not unexpectedly submit.
- Check settings takeover, page navigation, sidebar status, and task-list toggle.

Known limits: navigation/icon helpers still use private DOM markers. The existing
PageUp/Down transcript fallback can confuse rail ordinals with sparse real turn
numbers if a virtualized target never mounts; this branch does not claim to fix
that older edge case. Trusted Enter default actions, renderer styling, and remote
connection behaviour need the Desktop checks above; no production GUI acceptance
was performed while preparing this branch.
