/**
 * dsh-keyboard-shortcut — browser half.
 * GENERATED FILE — do not edit. Source lives in src/client/; run `npm run build`.
 */
window.__ModuleLoader__.load({
  id: "dsh-keyboard-shortcut",
  factory: (require) => {
    var module = { exports: {} }
    var exports = module.exports
    Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' })
    var __defProp = Object.defineProperty;
    var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames = Object.getOwnPropertyNames;
    var __hasOwnProp = Object.prototype.hasOwnProperty;
    var __export = (target, all) => {
      for (var name in all)
        __defProp(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames(from))
          if (!__hasOwnProp.call(to, key) && key !== except)
            __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

    // src/client/index.js
    var index_exports = {};
    __export(index_exports, {
      apply: () => apply,
      inject: () => inject
    });
    module.exports = __toCommonJS(index_exports);

    // src/client/locales.js
    var NS = "keyboard-shortcut";
    var en = {
      // Navigation and page chrome.
      "nav.title": "Keyboard shortcuts",
      "page.title": "Keyboard shortcuts",
      "page.description": "Review the bindings this plugin adds, change them, and choose how the composer reacts to Enter.",
      // Sections.
      "section.plugin.title": "Plugin shortcuts",
      "section.plugin.description": "Bindings contributed by this plugin. Select a row to record a different combination.",
      "section.core.title": "Application shortcuts",
      "section.core.description": "Bindings contributed by other plugins and by DSH itself. They are listed here for reference and stay owned by their own settings.",
      "section.input.title": "Input optimisation",
      "section.input.description": "Change what the composer keys do. Leave this off to keep the stock Enter behaviour.",
      // Binding rows.
      "row.unbound": "No shortcut",
      "row.recording": "Recording\u2026",
      "row.recordHint": "Recording \u2014 press a combination, or Escape to cancel",
      "row.remove": "Remove",
      "row.restore": "Restore default",
      "row.restoreAll": "Restore all defaults",
      "row.change": "Change",
      "row.cancel": "Cancel",
      "row.conflict": "Conflicts with {ids}",
      "row.reserved": "Reserved by the system",
      "row.unsupported": "Not available here",
      "row.edit": "Change binding for {label}",
      "row.fixedHint": "Handled directly by this plugin and cannot be rebound.",
      "section.fixed.title": "Input navigation",
      "section.fixed.description": "Keys this plugin reads straight from the input stream. They are not part of the shortcut registry, so they stay fixed.",
      // Group titles.
      "group.application": "Application",
      "group.input": "Message input",
      "group.menus": "Menus and dialogs",
      // Model cycling.
      "section.cycle.title": "Model cycle order",
      "section.cycle.description": "Drag or use the arrows to reorder. Shortcuts affect only this chat. The picker also updates the default.",
      "cycle.order": "Cycle order",
      "cycle.catalog": "Model catalog",
      "cycle.up": "Move up",
      "cycle.down": "Move down",
      "cycle.drag": "Drag to reorder",
      "cycle.minimum": "Select at least two available models below to cycle.",
      "cycle.unavailable": "Model catalog unavailable \u2014 falling back to the scope text.",
      "input.cycle.label": "Cycle scope",
      "input.cycle.placeholder": "e.g. flash, glm",
      "input.cycle.hint": "Empty cycles every model.",
      // Input optimisation.
      "input.optimize.label": "Use the optimised composer keys",
      "input.optimize.description": "Sends with Ctrl+Enter, inserts a line break with Enter, and uses the complementary Queue or Steer action with Shift+Enter.",
      // Save feedback.
      "status.saving": "Saving\u2026",
      "status.saved": "Saved",
      "status.failed": "The application did not accept the change.",
      "status.unreadable": "Key bindings could not be read, so editing is disabled. Repair the stored file and reopen the application.",
      // Shortcut command labels.
      "command.openSettings": "Open keyboard shortcut settings",
      "command.cyclePermission": "Cycle permission mode",
      "command.effortUp": "Increase reasoning effort",
      "command.effortDown": "Decrease reasoning effort",
      "command.cycleModel": "Cycle to the next model",
      "command.cycleModelPrevious": "Cycle to the previous model",
      "command.previousInput": "Go to previous input",
      "command.nextInput": "Go to next input",
      "command.statusPage": "Open the DeepSeek status page",
      "command.toggleTodos": "Expand or collapse the task list",
      // Runtime feedback.
      "toast.permission": "Permission mode: {name}",
      "toast.permissionUnavailable": "Permission modes are unavailable in this session.",
      "toast.noSession": "No session is open.",
      "toast.effortUp": "Reasoning effort: {name}",
      "toast.effortDown": "Reasoning effort: {name}",
      "toast.effortAtTop": "Already at the highest reasoning effort.",
      "toast.effortAtBottom": "Already at the lowest reasoning effort.",
      "toast.effortUnavailable": "This model has no reasoning effort levels.",
      "toast.model": "This chat: {name}",
      "toast.modelPending": "Switching to {name}\u2026",
      "toast.modelFailed": "Switch not confirmed. Check the model before sending.",
      "toast.modelInterrupted": "Model changed. Draft kept; please send again.",
      "toast.modelNone": "No other model is available to cycle to.",
      "toast.modelUnavailable": "The model directory is not available in this deployment.",
      "toast.modelScopeEmpty": "No model matches the cycle scope.",
      "toast.navUnavailable": "No turn navigator is available for this session.",
      "toast.navAtEdge": "No {direction} input to move to.",
      "toast.previous": "previous",
      "toast.next": "next",
      "toast.sidebarUnavailable": "The sidebar is unavailable in this window.",
      "toast.todoUnavailable": "This session has no task list."
    };
    var zh = {
      "nav.title": "\u5FEB\u6377\u952E",
      "page.title": "\u5FEB\u6377\u952E",
      "page.description": "\u67E5\u770B\u548C\u4FEE\u6539\u672C\u63D2\u4EF6\u63D0\u4F9B\u7684\u5FEB\u6377\u952E\uFF0C\u5E76\u9009\u62E9\u8F93\u5165\u6846\u7684 Enter \u884C\u4E3A\u3002",
      "section.plugin.title": "\u63D2\u4EF6\u5FEB\u6377\u952E",
      "section.plugin.description": "\u672C\u63D2\u4EF6\u63D0\u4F9B\u7684\u6309\u952E\u3002\u70B9\u51FB\u67D0\u4E00\u884C\u5373\u53EF\u5F55\u5236\u65B0\u7684\u7EC4\u5408\u952E\u3002",
      "section.core.title": "\u5E94\u7528\u5FEB\u6377\u952E",
      "section.core.description": "\u6765\u81EA\u5176\u4ED6\u63D2\u4EF6\u4E0E DSH \u672C\u8EAB\u7684\u6309\u952E\uFF0C\u6B64\u5904\u4EC5\u4F9B\u67E5\u770B\uFF0C\u4ECD\u7531\u5404\u81EA\u7684\u8BBE\u7F6E\u9875\u7BA1\u7406\u3002",
      "section.input.title": "\u8F93\u5165\u4F18\u5316",
      "section.input.description": "\u6539\u53D8\u8F93\u5165\u6846\u6309\u952E\u7684\u884C\u4E3A\u3002\u5173\u95ED\u65F6\u4FDD\u6301\u539F\u6709\u7684 Enter \u884C\u4E3A\u3002",
      "row.unbound": "\u672A\u8BBE\u7F6E",
      "row.recording": "\u5F55\u5236\u4E2D\u2026",
      "row.recordHint": "\u5F55\u5236\u4E2D \u2014\u2014 \u8BF7\u6309\u4E0B\u7EC4\u5408\u952E\uFF0C\u6216\u6309 Esc \u53D6\u6D88",
      "row.remove": "\u6E05\u9664",
      "row.restore": "\u6062\u590D\u9ED8\u8BA4",
      "row.restoreAll": "\u5168\u90E8\u6062\u590D\u9ED8\u8BA4",
      "row.change": "\u4FEE\u6539",
      "row.cancel": "\u53D6\u6D88",
      "row.conflict": "\u4E0E {ids} \u51B2\u7A81",
      "row.reserved": "\u7CFB\u7EDF\u4FDD\u7559",
      "row.unsupported": "\u5F53\u524D\u73AF\u5883\u4E0D\u53EF\u7528",
      "row.edit": "\u4FEE\u6539\u300C{label}\u300D\u7684\u6309\u952E",
      "row.fixedHint": "\u7531\u672C\u63D2\u4EF6\u76F4\u63A5\u5904\u7406\uFF0C\u65E0\u6CD5\u6539\u952E\u3002",
      "section.fixed.title": "\u8F93\u5165\u8DF3\u8F6C",
      "section.fixed.description": "\u672C\u63D2\u4EF6\u76F4\u63A5\u4ECE\u8F93\u5165\u6D41\u8BFB\u53D6\u7684\u6309\u952E\u3002\u5B83\u4EEC\u4E0D\u5C5E\u4E8E\u5FEB\u6377\u952E\u6CE8\u518C\u8868\uFF0C\u56E0\u6B64\u56FA\u5B9A\u4E0D\u53D8\u3002",
      "group.application": "\u5E94\u7528",
      "group.input": "\u6D88\u606F\u8F93\u5165",
      "group.menus": "\u83DC\u5355\u4E0E\u5BF9\u8BDD\u6846",
      "section.cycle.title": "\u6A21\u578B\u5FAA\u73AF\u987A\u5E8F",
      "section.cycle.description": "\u62D6\u52A8\u6216\u70B9\u51FB\u7BAD\u5934\u6392\u5E8F\u3002\u5FEB\u6377\u952E\u53EA\u6539\u5F53\u524D\u5BF9\u8BDD\uFF0C\u624B\u52A8\u9009\u62E9\u4E5F\u4F1A\u66F4\u65B0\u9ED8\u8BA4\u6A21\u578B\u3002",
      "cycle.order": "\u5FAA\u73AF\u987A\u5E8F",
      "cycle.catalog": "\u6A21\u578B\u76EE\u5F55",
      "cycle.up": "\u4E0A\u79FB",
      "cycle.down": "\u4E0B\u79FB",
      "cycle.drag": "\u62D6\u52A8\u6392\u5E8F",
      "cycle.minimum": "\u8BF7\u5728\u4E0B\u65B9\u52FE\u9009\u81F3\u5C11\u4E24\u4E2A\u53EF\u7528\u6A21\u578B\u4EE5\u542F\u7528\u5FAA\u73AF\u3002",
      "cycle.unavailable": "\u6A21\u578B\u76EE\u5F55\u4E0D\u53EF\u7528\uFF0C\u5DF2\u56DE\u9000\u5230\u6587\u672C\u89C4\u5219\u3002",
      "input.cycle.label": "\u5FAA\u73AF\u8303\u56F4",
      "input.cycle.placeholder": "\u4F8B\u5982\uFF1Aflash, glm",
      "input.cycle.hint": "\u7559\u7A7A\u8868\u793A\u5728\u5168\u90E8\u6A21\u578B\u95F4\u5FAA\u73AF\u3002",
      "input.optimize.label": "\u542F\u7528\u8F93\u5165\u4F18\u5316",
      "input.optimize.description": "Ctrl+Enter \u53D1\u9001\u6D88\u606F\uFF0CEnter \u6362\u884C\uFF0CShift+Enter \u4F7F\u7528\u4E92\u8865\u7684 Queue\uFF0FSteer \u65B9\u5F0F\u3002",
      "status.saving": "\u4FDD\u5B58\u4E2D\u2026",
      "status.saved": "\u5DF2\u4FDD\u5B58",
      "status.failed": "\u5E94\u7528\u6CA1\u6709\u63A5\u53D7\u8FD9\u6B21\u4FEE\u6539\u3002",
      "status.unreadable": "\u65E0\u6CD5\u8BFB\u53D6\u6309\u952E\u914D\u7F6E\uFF0C\u7F16\u8F91\u5DF2\u7981\u7528\u3002\u8BF7\u4FEE\u590D\u914D\u7F6E\u6587\u4EF6\u540E\u91CD\u65B0\u6253\u5F00\u5E94\u7528\u3002",
      "command.openSettings": "\u6253\u5F00\u5FEB\u6377\u952E\u8BBE\u7F6E",
      "command.cyclePermission": "\u5207\u6362\u6743\u9650\u6A21\u5F0F",
      "command.effortUp": "\u63D0\u9AD8\u601D\u8003\u5F3A\u5EA6",
      "command.effortDown": "\u964D\u4F4E\u601D\u8003\u5F3A\u5EA6",
      "command.cycleModel": "\u5207\u6362\u5230\u4E0B\u4E00\u4E2A\u6A21\u578B",
      "command.cycleModelPrevious": "\u5207\u6362\u5230\u4E0A\u4E00\u4E2A\u6A21\u578B",
      "command.previousInput": "\u8DF3\u5230\u4E0A\u4E00\u6761\u8F93\u5165",
      "command.nextInput": "\u8DF3\u5230\u4E0B\u4E00\u6761\u8F93\u5165",
      "command.statusPage": "\u6253\u5F00 DeepSeek \u670D\u52A1\u72B6\u6001\u9875",
      "command.toggleTodos": "\u5C55\u5F00\u6216\u6536\u8D77\u4EFB\u52A1\u6E05\u5355",
      "toast.permission": "\u6743\u9650\u6A21\u5F0F\uFF1A{name}",
      "toast.permissionUnavailable": "\u5F53\u524D\u4F1A\u8BDD\u65E0\u6CD5\u4F7F\u7528\u6743\u9650\u6A21\u5F0F\u3002",
      "toast.noSession": "\u5F53\u524D\u6CA1\u6709\u6253\u5F00\u7684\u4F1A\u8BDD\u3002",
      "toast.effortUp": "\u601D\u8003\u5F3A\u5EA6\uFF1A{name}",
      "toast.effortDown": "\u601D\u8003\u5F3A\u5EA6\uFF1A{name}",
      "toast.effortAtTop": "\u5DF2\u7ECF\u662F\u6700\u9AD8\u601D\u8003\u5F3A\u5EA6\u3002",
      "toast.effortAtBottom": "\u5DF2\u7ECF\u662F\u6700\u4F4E\u601D\u8003\u5F3A\u5EA6\u3002",
      "toast.effortUnavailable": "\u5F53\u524D\u6A21\u578B\u6CA1\u6709\u601D\u8003\u5F3A\u5EA6\u7B49\u7EA7\u3002",
      "toast.model": "\u5F53\u524D\u5BF9\u8BDD\uFF1A{name}",
      "toast.modelPending": "\u6B63\u5728\u5207\u6362\u5230 {name}\u2026",
      "toast.modelFailed": "\u5207\u6362\u672A\u786E\u8BA4\uFF0C\u8BF7\u6838\u5BF9\u6A21\u578B\u540E\u518D\u53D1\u9001\u3002",
      "toast.modelInterrupted": "\u6A21\u578B\u5DF2\u66F4\u6539\uFF0C\u8349\u7A3F\u5DF2\u4FDD\u7559\uFF0C\u8BF7\u91CD\u65B0\u53D1\u9001\u3002",
      "toast.modelNone": "\u6CA1\u6709\u5176\u4ED6\u53EF\u7528\u6A21\u578B\u53EF\u4EE5\u5207\u6362\u3002",
      "toast.modelUnavailable": "\u5F53\u524D\u90E8\u7F72\u6CA1\u6709\u53EF\u7528\u7684\u6A21\u578B\u76EE\u5F55\u3002",
      "toast.modelScopeEmpty": "\u6CA1\u6709\u6A21\u578B\u5339\u914D\u5F53\u524D\u5207\u6362\u8303\u56F4\u3002",
      "toast.navUnavailable": "\u5F53\u524D\u4F1A\u8BDD\u6CA1\u6709\u53EF\u7528\u7684\u8F6E\u6B21\u5BFC\u822A\u3002",
      "toast.navAtEdge": "\u6CA1\u6709{direction}\u4E00\u6761\u8F93\u5165\u4E86\u3002",
      "toast.previous": "\u4E0A",
      "toast.next": "\u4E0B",
      "toast.sidebarUnavailable": "\u5F53\u524D\u7A97\u53E3\u6CA1\u6709\u53EF\u7528\u7684\u4FA7\u8FB9\u680F\u3002",
      "toast.todoUnavailable": "\u5F53\u524D\u4F1A\u8BDD\u6CA1\u6709\u4EFB\u52A1\u6E05\u5355\u3002"
    };

    // src/client/nav-icon.js
    var STYLE_TAG = "dsh-keyboard-shortcut/nav-icon.css";
    var MARK = "data-dsh-keyboard-shortcut-nav";
    var PANEL_SELECTOR = '[data-shortcut-modal="settings"]';
    var LIST_SELECTOR = '[class*="navList"]';
    var CELL_SELECTOR = '[class*="navCell"]';
    var LABEL_SELECTOR = '[class*="navLabel"]';
    function svgMaskUri(svg) {
      const source = svg.trim();
      if (source === "") return "";
      const namespaced = /<svg[^>]*\sxmlns=/iu.test(source) ? source : source.replace(/<svg\b/iu, '<svg xmlns="http://www.w3.org/2000/svg"');
      return `url("data:image/svg+xml,${encodeURIComponent(namespaced.split("currentColor").join("#000"))}")`;
    }
    function cssFor(glyph2) {
      return [
        `/* Keyboard glyph on this plugin's Settings row: see src/client/nav-icon.js */`,
        `[${MARK}] [class*="navIcon"]{display:none}`,
        `[${MARK}]::before{content:"";flex:none;width:16px;height:16px;background-color:currentColor;-webkit-mask:${glyph2} center/16px 16px no-repeat;mask:${glyph2} center/16px 16px no-repeat}`
      ].join("\n");
    }
    function injectCss(doc, glyph2) {
      if (doc.querySelector(`style[data-plugin-css="${STYLE_TAG}"]`) !== null) return;
      const tag = doc.createElement("style");
      tag.dataset.plugin = "dsh-keyboard-shortcut";
      tag.dataset.pluginCss = STYLE_TAG;
      tag.textContent = cssFor(glyph2);
      doc.head.appendChild(tag);
    }
    function labelOf(cell) {
      return cell.querySelector(LABEL_SELECTOR)?.textContent?.trim() ?? "";
    }
    function installNavIcon(target, readIndex) {
      const doc = typeof document === "undefined" ? void 0 : document;
      const Observer = typeof MutationObserver === "undefined" ? void 0 : MutationObserver;
      if (doc === void 0 || Observer === void 0 || doc.body === null) {
        console.warn("[dsh-keyboard-shortcut] Settings navigation icon unavailable: no document, body, or MutationObserver");
        return () => {
        };
      }
      let glyph2;
      try {
        glyph2 = svgMaskUri(target.renderSvg());
      } catch (error) {
        console.warn(`[dsh-keyboard-shortcut] Settings navigation icon unavailable: ${describe(error)}`);
        return () => {
        };
      }
      if (glyph2 === "") {
        console.warn("[dsh-keyboard-shortcut] Settings navigation icon unavailable: the glyph rendered empty");
        return () => {
        };
      }
      injectCss(doc, glyph2);
      let warned = false;
      const markPanel = (panel) => {
        try {
          const list = panel.querySelector(LIST_SELECTOR);
          if (list === null) return;
          const cells = [...list.querySelectorAll(`:scope > ${CELL_SELECTOR}`)];
          if (cells.length === 0) return;
          const wanted = target.label();
          const index = readIndex?.();
          if (typeof index === "number" && index >= 0 && index < cells.length) {
            const candidate = cells[index];
            if (wanted === "" || labelOf(candidate) === wanted) {
              candidate.toggleAttribute(MARK, true);
              return;
            }
          }
          if (wanted === "") {
            if (!warned) {
              warned = true;
              console.warn("[dsh-keyboard-shortcut] Settings navigation icon: the section label is empty, so only the ledger index can identify the row");
            }
            return;
          }
          const byLabel = cells.find((cell) => labelOf(cell) === wanted);
          if (byLabel === void 0) return;
          byLabel.toggleAttribute(MARK, true);
        } catch (error) {
          if (warned) return;
          warned = true;
          console.warn(`[dsh-keyboard-shortcut] Settings navigation icon failed: ${describe(error)}`);
        }
      };
      const scan = () => {
        for (const panel of doc.querySelectorAll(PANEL_SELECTOR)) markPanel(panel);
      };
      const observer = new Observer(scan);
      observer.observe(doc.body, { childList: true, subtree: true });
      scan();
      return () => {
        observer.disconnect();
      };
    }
    function describe(error) {
      return error instanceof Error ? error.message : String(error);
    }

    // src/client/icons.js
    var ICON_MEDIUM_STROKE = 1.3;
    function keyboardIconSvg({ size = 16, strokeWidth = ICON_MEDIUM_STROKE } = {}) {
      return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 16 16" fill="none" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="1.65" y="4.5" width="12.7" height="7" rx="1.5" stroke="currentColor"/><path d="M4.15 6.65h.01" stroke="currentColor"/><path d="M6.95 6.65h.01" stroke="currentColor"/><path d="M9.75 6.65h.01" stroke="currentColor"/><path d="M11.85 6.65h.01" stroke="currentColor"/><path d="M4.15 8.35h.01" stroke="currentColor"/><path d="M6.95 8.35h.01" stroke="currentColor"/><path d="M9.75 8.35h.01" stroke="currentColor"/><path d="M4.65 10.05h6.7" stroke="currentColor"/></svg>`;
    }

    // src/client/prefs.js
    var STORAGE_KEY = "dsh.keyboard-shortcut.v1";
    var DEFAULTS = Object.freeze({
      /** Rotate the composer's Enter gestures. See `composer-keys.js`. */
      optimizeComposerKeys: false,
      /** Give Ctrl+/ to this plugin's Settings page. See `open-settings.js`. */
      takeOverShortcutKey: true,
      /**
       * Restrict the model cycle. The settings page's model picker writes exact
       * `provider/model` ids joined by commas; legacy free-text terms still match
       * as substrings. Empty cycles every model. See `model-cycle.js`.
       */
      cycleModels: "deepseek-account/deepseek-flash,openai-codex/gpt-6.1-sol,zai-coding-cn/glm-5.3-flash",
      /**
       * One-time machine provisioning marker for the cycle scope (2026-10-23).
       * The mounted client seeds `cycleModels` exactly once when the stored scope
       * is still empty; the flag keeps later deliberate edits (including blanking
       * the scope) from being re-seeded. Not rendered by the settings page.
       */
      cycleModelsSeeded: false
    });
    function readPrefs(storage) {
      if (storage === void 0) return { ...DEFAULTS };
      let raw;
      try {
        raw = storage.getItem(STORAGE_KEY);
      } catch {
        return { ...DEFAULTS };
      }
      if (raw === null) return { ...DEFAULTS };
      try {
        const parsed = JSON.parse(raw);
        if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
          return { ...DEFAULTS };
        }
        const resolved = { ...DEFAULTS };
        for (const key of Object.keys(DEFAULTS)) {
          if (typeof parsed[key] === typeof DEFAULTS[key]) resolved[key] = parsed[key];
        }
        return resolved;
      } catch {
        return { ...DEFAULTS };
      }
    }
    function createPrefs(storage) {
      let value = readPrefs(storage);
      const listeners = /* @__PURE__ */ new Set();
      const publish = (next) => {
        value = next;
        for (const listener of [...listeners]) {
          try {
            listener();
          } catch (error) {
            console.error("[dsh-keyboard-shortcut] preference listener failed", error);
          }
        }
      };
      return {
        getSnapshot: () => value,
        subscribe: (listener) => {
          listeners.add(listener);
          return () => {
            listeners.delete(listener);
          };
        },
        set: (key, next) => {
          if (!(key in DEFAULTS)) throw new Error(`unknown preference: ${key}`);
          if (value[key] === next) return;
          const updated = { ...value, [key]: next };
          publish(updated);
          if (storage === void 0) return;
          try {
            storage.setItem(STORAGE_KEY, JSON.stringify(updated));
          } catch (error) {
            console.warn("[dsh-keyboard-shortcut] preference was not persisted", error);
          }
        },
        adopt: (event) => {
          if (event.key !== STORAGE_KEY) return;
          publish(readPrefs(storage));
        }
      };
    }

    // src/client/notices.js
    var import_react = require("react");
    var STYLE_TAG2 = "dsh-keyboard-shortcut/notices.css";
    var CSS = {
      root: "dshKbdToastRoot",
      toast: "dshKbdToast"
    };
    var STYLESHEET = `
    .${CSS.root}{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(var(--dsh-composer-height,152px) + 24px);z-index:1200;pointer-events:none;display:flex;justify-content:center}
    .${CSS.toast}{box-sizing:border-box;max-width:min(420px,calc(100vw - 48px));border-radius:var(--dsw-radius-md);background:var(--dsw-alias-bg-overlay);color:var(--dsw-alias-label-primary);box-shadow:var(--dsw-elevation-prominent);padding:8px 14px;font-size:13px;line-height:20px}
    `;
    function injectStyles(doc) {
      if (doc.querySelector(`style[data-plugin-css="${STYLE_TAG2}"]`) !== null) return;
      const tag = doc.createElement("style");
      tag.dataset.plugin = "dsh-keyboard-shortcut";
      tag.dataset.pluginCss = STYLE_TAG2;
      tag.textContent = STYLESHEET;
      doc.head.appendChild(tag);
    }
    var VISIBLE_MS = 2200;
    function createNotices() {
      let current;
      let timer;
      const listeners = /* @__PURE__ */ new Set();
      const publish = (next) => {
        current = next;
        for (const listener of [...listeners]) {
          try {
            listener();
          } catch (error) {
            console.error("[dsh-keyboard-shortcut] notice listener failed", error);
          }
        }
      };
      const clear = () => {
        if (timer !== void 0) {
          clearTimeout(timer);
          timer = void 0;
        }
        if (current !== void 0) publish(void 0);
      };
      return {
        get: () => current,
        clear,
        subscribe: (listener) => {
          listeners.add(listener);
          return () => {
            listeners.delete(listener);
          };
        },
        /**
         * Show one notice.
         *
         * @param text - Message text. An empty string is ignored.
         * @returns Nothing.
         */
        show: (text) => {
          if (typeof text !== "string" || text === "") return;
          if (current?.text === text) return;
          if (timer !== void 0) clearTimeout(timer);
          publish({ text, seq: (current?.seq ?? 0) + 1 });
          timer = setTimeout(() => {
            timer = void 0;
            if (current?.text === text) publish(void 0);
          }, VISIBLE_MS);
        },
        dispose: () => {
          if (timer !== void 0) clearTimeout(timer);
          timer = void 0;
          listeners.clear();
        }
      };
    }
    function createNoticeOverlay(notices) {
      return function KeyboardShortcutNotices() {
        const notice = (0, import_react.useSyncExternalStore)(notices.subscribe, notices.get);
        (0, import_react.useEffect)(() => {
          if (typeof document !== "undefined") injectStyles(document);
        }, []);
        if (notice === void 0) return null;
        return (0, import_react.createElement)(
          "div",
          { className: CSS.root, role: "status", "aria-live": "polite" },
          (0, import_react.createElement)("div", { className: CSS.toast, key: notice.seq }, notice.text)
        );
      };
    }

    // src/client/composer-keys.js
    var COMPOSER_SELECTOR = "[data-composer-input]";
    var MENU_SELECTOR = "[data-trigger-menu]";
    var FLAGS = ["shiftKey", "ctrlKey", "metaKey"];
    function applyFlags(event, next) {
      for (const flag of FLAGS) {
        try {
          Object.defineProperty(event, flag, {
            value: next[flag] ?? false,
            configurable: true,
            enumerable: true,
            writable: true
          });
        } catch {
          return false;
        }
      }
      return FLAGS.every((flag) => event[flag] === (next[flag] ?? false));
    }
    function rewriteFor(event) {
      const { altKey, ctrlKey, metaKey, shiftKey } = event;
      if (altKey || ctrlKey && metaKey) return void 0;
      if (ctrlKey || metaKey) {
        return { shiftKey: false, ctrlKey: false, metaKey: false };
      }
      if (shiftKey) {
        return { shiftKey: false, ctrlKey: true, metaKey: false };
      }
      return { shiftKey: true, ctrlKey: false, metaKey: false };
    }
    function isComposerEvent(event) {
      for (const node of event.composedPath()) {
        if (!(node instanceof Element)) continue;
        if (node.closest("[inert]") !== null) return false;
        if (!node.matches(COMPOSER_SELECTOR)) continue;
        const editable = node.getAttribute("contenteditable");
        return editable === "true" || editable === "";
      }
      return false;
    }
    function isMenuOpen(doc) {
      return doc.querySelector(MENU_SELECTOR) !== null;
    }
    function installComposerKeys(doc, isEnabled) {
      const view = doc.defaultView;
      if (view === null) return () => {
      };
      const onKeyDown = (event) => {
        if (!isEnabled()) return;
        if (event.key !== "Enter" || event.code !== "Enter") return;
        if (event.isComposing || event.keyCode === 229) return;
        if (event.defaultPrevented) return;
        if (!isComposerEvent(event)) return;
        if (isMenuOpen(doc)) return;
        const next = rewriteFor(event);
        if (next === void 0) return;
        applyFlags(event, next);
      };
      view.addEventListener("keydown", onKeyDown, true);
      return () => {
        view.removeEventListener("keydown", onKeyDown, true);
      };
    }

    // src/client/permission-cycle.js
    var PERMISSION_REMOTE = "permissionPresets";
    var PERMISSION_SERVICE = `remote.${PERMISSION_REMOTE}`;
    var CATALOG_CHANGED = "permission-presets/catalog-changed";
    var PERMISSION_PROJECTION = "permissions";
    function readPermissionMode(session) {
      if (session === void 0) return void 0;
      return session.projections.faceOf(PERMISSION_PROJECTION).getSnapshot()?.currentValue;
    }
    function createPermissionCatalog(ctx) {
      let options;
      let failure;
      let epoch = 0;
      let disposed = false;
      const namespace = () => {
        try {
          return ctx.get?.(PERMISSION_SERVICE);
        } catch {
          return void 0;
        }
      };
      const load = async () => {
        const remote = namespace();
        if (typeof remote?.catalog !== "function") {
          failure = new Error("the permission catalog is not available in this deployment");
          return options;
        }
        const mine = ++epoch;
        try {
          const result = await remote.catalog();
          if (disposed || mine !== epoch) return options;
          if (!result.ok) {
            failure = new Error(`${result.error.code}: ${result.error.message}`);
            return options;
          }
          failure = void 0;
          options = result.value.options.map((option) => ({ ...option }));
          return options;
        } catch (error) {
          if (!disposed && mine === epoch) failure = error;
          return options;
        }
      };
      let off;
      try {
        off = ctx.get?.("remote")?.$on?.(CATALOG_CHANGED, () => {
          void load();
        });
      } catch {
        off = void 0;
      }
      void load();
      return {
        load,
        get: () => options,
        failure: () => failure,
        dispose: () => {
          disposed = true;
          off?.();
        }
      };
    }
    async function cyclePermissionMode(ctx, catalog, session) {
      const options = catalog.get() ?? await catalog.load();
      if (options === void 0) {
        throw catalog.failure() ?? new Error("the permission catalog has no complete value");
      }
      if (options.length === 0) throw new Error("no permission modes are available");
      const current = readPermissionMode(session);
      const at = options.findIndex((option) => option.value === current);
      const next = options[(at + 1) % options.length];
      if (next === void 0) throw new Error("the permission catalog advertised no usable option");
      const result = await session.command(`/permission ${next.value}`);
      if (!result.ok) {
        throw new Error(`permission switch failed: ${result.error.code}: ${result.error.message}`);
      }
      if (!result.value.matched) throw new Error("the Host offers no /permission command");
      return next;
    }
    function permissionLabel(catalog, value) {
      return catalog.get()?.find((option) => option.value === value)?.name ?? value;
    }

    // src/client/model-cycle.js
    function orderedGroups(groups) {
      const rank = (id) => id === "deepseek-account" ? 0 : id === "deepseek-official" ? 1 : 2;
      return [...groups].sort((left, right) => rank(left.id) - rank(right.id));
    }
    function orderedModels(groups) {
      return orderedGroups(groups).flatMap(
        (group) => (group.models ?? []).map((model) => ({
          key: `${group.id}/${model.id}`,
          provider: group.id,
          providerName: group.name ?? group.label ?? group.id,
          model
        }))
      );
    }
    function scopeTerms(scope) {
      if (typeof scope !== "string") return [];
      return scope.split(",").map((term) => term.trim().toLowerCase()).filter((term) => term.length > 0);
    }
    function matchesScope(entry, terms) {
      if (terms.length === 0) return true;
      const haystack = `${entry.provider} ${entry.model.id} ${entry.model.name ?? ""}`.toLowerCase();
      const exact = `${entry.provider}/${entry.model.id}`.toLowerCase();
      return terms.some((term) => term.includes("/") ? term === exact : haystack.includes(term));
    }
    function resolveCycle(groups, scope) {
      const all = orderedModels(groups);
      const terms = scopeTerms(scope);
      if (scope === "[]") return { all, models: [], keys: [] };
      if (terms.length === 0 || terms.some((term) => !term.includes("/"))) {
        const models2 = all.filter((entry) => matchesScope(entry, terms));
        return { all, models: models2, keys: models2.map((entry) => entry.key) };
      }
      const catalog = new Map(all.map((entry) => [entry.key.toLowerCase(), entry]));
      const unique = [...new Set(terms)];
      const models = unique.map((term) => catalog.get(term)).filter(Boolean);
      return { all, models, keys: unique.map((term) => catalog.get(term)?.key ?? term) };
    }
    function toggleCycleKey(keys, key) {
      return keys.includes(key) ? keys.filter((item) => item !== key) : [...keys, key];
    }
    function moveCycleKey(keys, fromKey, toKey) {
      const from = keys.indexOf(fromKey);
      const to = keys.indexOf(toKey);
      if (from < 0 || to < 0 || from === to) return keys;
      const result = [...keys];
      result.splice(from, 1);
      result.splice(to, 0, fromKey);
      return result;
    }
    function serializeCycle(keys) {
      return keys.length === 0 ? "[]" : keys.join(", ");
    }
    function planCycle(state, selection, scope, direction = 1) {
      const { all, models } = resolveCycle(state.groups ?? [], scope);
      if (models.length === 0) {
        const error = new Error(all.length === 0 ? "the catalog lists no models" : "no model matches the cycle scope");
        error.code = all.length === 0 ? "model-none" : "scope-empty";
        throw error;
      }
      if (models.length === 1) {
        const error = new Error("the catalog lists no other model to cycle to");
        error.code = "model-none";
        throw error;
      }
      const index = selection === void 0 ? -1 : models.findIndex((entry) => entry.provider === selection.provider && entry.model.id === selection.model);
      const step = direction === -1 ? -1 : 1;
      const target = models[index === -1 ? 0 : (index + step + models.length) % models.length];
      if (target === void 0) {
        const error = new Error("the catalog lists no models");
        error.code = "model-none";
        throw error;
      }
      const targetReasoning = target.model.reasoning;
      const levels = targetReasoning?.efforts ?? [];
      const effort = levels.length === 0 ? void 0 : ["high", "medium"].find((id) => levels.some((level) => level.id === id)) ?? targetReasoning.defaultEffort;
      const next = {
        provider: target.provider,
        model: target.model.id,
        ...effort === void 0 ? {} : { reasoningEffort: effort }
      };
      const effortName = effort === void 0 ? void 0 : levels.find((level) => level.id === effort)?.name ?? effort;
      const ambiguous = models.some(
        (entry) => entry !== target && (entry.model.id === target.model.id || entry.model.name === target.model.name)
      );
      const label = ambiguous ? `${target.model.name}\uFF08${target.providerName}\uFF09` : target.model.name;
      return { selection: next, modelName: label, label: effortName === void 0 ? label : `${label} \xB7 ${effortName}` };
    }

    // src/client/effort-step.js
    var MODEL_SELECTION = "modelSelection";
    function readSelection(ctx, sessionId) {
      const binding = ctx.get("sessions")?.binding?.(sessionId);
      if (binding === void 0) return void 0;
      const projection = binding.session.projections.faceOf(MODEL_SELECTION).getSnapshot();
      return projection?.next ?? projection?.lastUsed ?? void 0;
    }
    function reasoningFor(groups, selection) {
      const model = groups.find((group) => group.id === selection.provider)?.models.find((candidate) => candidate.id === selection.model);
      const reasoning = model?.reasoning;
      if (reasoning === void 0 || reasoning.efforts.length === 0) return void 0;
      return reasoning;
    }
    function planEffort(state, selection, delta) {
      if (selection === void 0) throw new Error("this session has no model selection yet");
      const reasoning = reasoningFor(state.groups ?? [], selection);
      if (reasoning === void 0) throw new Error("this model advertises no reasoning effort levels");
      const levels = reasoning.efforts;
      const effective = selection.reasoningEffort ?? reasoning.defaultEffort;
      const index = levels.findIndex((level) => level.id === effective);
      if (index === -1) {
        if (delta < 0) {
          const error = new Error("already at the lowest reasoning effort");
          error.code = "effort-at-bottom";
          throw error;
        }
      }
      const from = index === -1 ? -1 : index;
      const to = Math.min(Math.max(from + delta, 0), levels.length - 1);
      if (to === index) {
        const limit = delta > 0 ? "top" : "bottom";
        const error = new Error(`already at the ${limit} reasoning effort`);
        error.code = limit === "top" ? "effort-at-top" : "effort-at-bottom";
        throw error;
      }
      const target = levels[to];
      if (target === void 0) throw new Error("this model advertises no reasoning effort levels");
      return {
        selection: { provider: selection.provider, model: selection.model, reasoningEffort: target.id },
        label: target.name
      };
    }

    // src/client/session-switch.js
    var same = (a, b) => a?.provider === b?.provider && a?.model === b?.model && a?.reasoningEffort === b?.reasoningEffort;
    async function writeSelection(sessionId, selection, signal) {
      const response = await fetch("api/keyboard-shortcut/session-model", {
        method: "POST",
        credentials: "same-origin",
        redirect: "error",
        signal,
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ sessionId, ...selection })
      });
      if (!response.ok) throw new Error(`session model: HTTP ${response.status}`);
      const result = await response.json();
      if (!result.ok || !same(result.selected, selection)) throw new Error("unconfirmed session model");
    }
    function createSessionSwitcher(ctx, { feedback, write = writeSelection, delay = 150 }) {
      const lanes = /* @__PURE__ */ new Map();
      const receipts = /* @__PURE__ */ new WeakMap();
      let disposed = false;
      function close(lane) {
        if (lanes.get(lane.id) !== lane) return;
        lanes.delete(lane.id);
        clearTimeout(lane.timer);
        lane.abort.abort();
        lane.unsubscribe?.();
        if (lane.deps.defaultSink === lane.guard) lane.deps.defaultSink = lane.sink;
      }
      function finish(lane, error) {
        if (lanes.get(lane.id) !== lane) return false;
        close(lane);
        feedback(lane.id, error ? "failed" : "confirmed", lane.target, error);
        return !error;
      }
      function flush(lane) {
        clearTimeout(lane.timer);
        if (lane.running) return lane.running;
        lane.running = drain(lane);
        return lane.running;
      }
      async function drain(lane) {
        try {
          if (lane.loading) await lane.loading;
          while (lanes.get(lane.id) === lane) {
            const target = lane.target;
            if (ctx.get("sessions")?.binding(lane.id) !== lane.binding) throw new Error("session closed");
            if (!same(target.selection, lane.confirmed)) {
              const signal = AbortSignal.any([lane.abort.signal, AbortSignal.timeout(1e4)]);
              const previous = readSelection(ctx, lane.id);
              await write(lane.id, target.selection, signal);
              signal.throwIfAborted();
              receipts.set(lane.binding, { previous, selection: target.selection });
              lane.confirmed = target.selection;
            }
            if (lane.target === target) return finish(lane);
            if (!lane.sending && lane.due > Date.now()) {
              lane.running = void 0;
              return false;
            }
          }
        } catch (error) {
          return finish(lane, error);
        }
        return false;
      }
      function open(id, binding, directory) {
        const deps = ctx.get("conversation")?.input?.for(binding.ctx)?.deps;
        if (typeof deps?.defaultSink !== "function") throw new Error("composer guard unavailable");
        const lane = { id, binding, directory, deps, sink: deps.defaultSink, abort: new AbortController(), queued: [] };
        lane.guard = async (...args) => {
          if (lane.sending || lanes.get(id) !== lane) return { kind: "error" };
          lane.sending = true;
          if (!await flush(lane) || args[3]?.aborted || disposed || ctx.get("sessions")?.binding(id) !== binding) {
            return { kind: "error" };
          }
          return lane.sink.apply(deps, args);
        };
        deps.defaultSink = lane.guard;
        lanes.set(id, lane);
        lane.unsubscribe = directory.store.subscribe(() => {
          if (!directory.store.getSnapshot().pending) return;
          receipts.delete(binding);
          close(lane);
          feedback(id, lane.sending ? "interrupted" : "cancelled", lane.target);
        });
        return lane;
      }
      function preview(lane, action) {
        const state = lane.directory.store.getSnapshot();
        const recorded = readSelection(ctx, lane.id);
        const receipt = receipts.get(lane.binding);
        if (receipt && receipt.previous !== recorded) receipts.delete(lane.binding);
        lane.confirmed ??= receipts.get(lane.binding)?.selection ?? recorded ?? state.current ?? void 0;
        const from = lane.target?.selection ?? lane.confirmed;
        const plan = action.effort ? planEffort(state, from, action.effort) : planCycle(state, from, action.scope, action.direction);
        const modelName = action.effort ? lane.target?.modelName ?? state.groups?.find((g) => g.id === from.provider)?.models.find((m) => m.id === from.model)?.name ?? from.model : plan.modelName;
        lane.target = { ...plan, action, modelName };
        feedback(lane.id, "pending", lane.target);
        clearTimeout(lane.timer);
        lane.due = Date.now() + delay;
        lane.timer = setTimeout(() => flush(lane), delay);
      }
      function press(id, action) {
        if (disposed) return;
        let lane = lanes.get(id);
        try {
          const binding = ctx.get("sessions")?.binding(id);
          if (lane && lane.binding !== binding) {
            close(lane);
            lane = void 0;
          }
          if (!binding || lane?.sending) return;
          const directory = lane?.directory ?? ctx.get("modelDirectories").directoryFor(id);
          const state = directory.store.getSnapshot();
          if (state.pending) return;
          lane ??= open(id, binding, directory);
          if (lane.loading || !state.groups?.length && state.status !== "ready") {
            lane.queued.push(action);
            lane.loading ??= directory.load().then(() => {
              if (lanes.get(id) !== lane) return;
              lane.loading = void 0;
              for (const item of lane.queued.splice(0)) preview(lane, item);
            }).catch((error) => finish(lane, error));
          } else {
            preview(lane, action);
          }
        } catch (error) {
          if (lane && !lane.target) close(lane);
          feedback(id, "failed", { action }, error);
        }
      }
      return {
        press,
        dispose() {
          disposed = true;
          for (const lane of lanes.values()) close(lane);
        }
      };
    }

    // src/client/prompt-nav.js
    var SCROLLER_SELECTOR = '[class*="scroller"]';
    var TURN_ROW_SELECTOR = "[data-chat-turn]";
    var CONVERSATION_REGION = "[data-conversation-region]";
    var MARK_PITCH_PX = 10;
    var RAIL_INSET_PX = 6;
    var MOUNT_FRAME_BUDGET = 30;
    function nextFrame(doc) {
      return new Promise((resolve) => {
        const view = doc.defaultView;
        if (view === null || typeof view.requestAnimationFrame !== "function") {
          setTimeout(resolve, 16);
          return;
        }
        view.requestAnimationFrame(() => {
          resolve();
        });
      });
    }
    function findRail(doc) {
      const rails = [...doc.querySelectorAll("nav")].filter(
        (nav) => nav.querySelector("button[data-index]") !== null
      );
      if (rails.length === 0) return void 0;
      const region = doc.querySelector(CONVERSATION_REGION);
      const rail = (region === null ? void 0 : rails.find((nav) => region.contains(nav))) ?? rails[0];
      if (rail === void 0) return void 0;
      const marks = [...rail.querySelectorAll("button[data-index]")].map((element) => ({ element, index: Number(element.dataset.index) })).filter((mark) => Number.isInteger(mark.index)).sort((left, right) => left.index - right.index);
      return marks.length === 0 ? void 0 : { rail, marks };
    }
    function activeIndex(marks) {
      return marks.find((mark) => mark.element.getAttribute("aria-current") === "true")?.index;
    }
    function scrollRailTo(rail, index) {
      const scroller = rail.querySelector(SCROLLER_SELECTOR) ?? rail;
      const centred = RAIL_INSET_PX + index * MARK_PITCH_PX - scroller.clientHeight / 2;
      const max = Math.max(0, scroller.scrollHeight - scroller.clientHeight);
      scroller.scrollTop = Math.min(Math.max(centred, 0), max);
    }
    function scrollTranscript(doc, delta, currentTurn) {
      const rows = [...doc.querySelectorAll(TURN_ROW_SELECTOR)].map((element) => ({ element, turn: Number(element.dataset.chatTurn) })).filter((row) => Number.isInteger(row.turn)).sort((left, right) => left.turn - right.turn);
      if (rows.length === 0) return false;
      const target = currentTurn === void 0 ? delta < 0 ? rows[rows.length - 1] : rows[0] : delta < 0 ? [...rows].reverse().find((row) => row.turn < currentTurn) : rows.find((row) => row.turn > currentTurn);
      if (target === void 0) return false;
      target.element.scrollIntoView({ block: "start", behavior: "smooth" });
      return true;
    }
    async function navigateInput(doc, delta) {
      const rail = findRail(doc);
      if (rail === void 0) {
        return scrollTranscript(doc, delta) ? "moved" : "unavailable";
      }
      const current = activeIndex(rail.marks);
      const first = rail.marks[0]?.index;
      const last = rail.marks[rail.marks.length - 1]?.index;
      if (current === void 0) {
        if (first === void 0 || last === void 0) return "unavailable";
        return clickMark(rail, delta < 0 ? first : last, doc) ? "moved" : "unavailable";
      }
      const target = current + delta;
      if (target < 0) return "edge";
      if (await clickMarkAsync(rail, target, doc)) return "moved";
      const moved = scrollTranscript(doc, delta, current);
      return moved ? "moved" : target === 0 ? "edge" : "unavailable";
    }
    function clickMark(rail, index, doc) {
      const mark = rail.marks.find((candidate) => candidate.index === index);
      if (mark === void 0) return false;
      mark.element.click();
      return true;
    }
    async function clickMarkAsync(rail, index, doc) {
      if (clickMark(rail, index, doc)) return true;
      scrollRailTo(rail.rail, index);
      for (let frame = 0; frame < MOUNT_FRAME_BUDGET; frame += 1) {
        await nextFrame(doc);
        const refreshed = findRail(doc);
        if (refreshed !== void 0 && clickMark(refreshed, index, doc)) return true;
      }
      return false;
    }

    // src/client/status-page.js
    var STATUS_URL = "https://status.deepseek.com/";
    var BROWSER_KIND = "browser";
    function openStatusPage(sidebar) {
      if (sidebar === void 0) return "no-sidebar";
      const screen = typeof sidebar.screen === "function" ? sidebar.screen() : void 0;
      if (screen === void 0) return "no-session";
      const sessionId = screen.sessionId;
      const tabs = sidebar.openTabs?.getSnapshot?.() ?? [];
      const existing = tabs.find((tab) => tab.kind === BROWSER_KIND && tab.sessionId === sessionId);
      if (existing !== void 0) {
        if (sidebar.isExpanded?.() !== true) sidebar.toggleExpanded?.();
        sidebar.focus?.(existing.tabId);
        return "focused";
      }
      sidebar.openTab(BROWSER_KIND, { params: { url: STATUS_URL } });
      return "opened";
    }

    // src/client/todo-toggle.js
    var PANEL_SELECTOR2 = '[data-testid="todo-panel"]';
    var COMPOSER_REGION = '[data-conversation-region="composer"]';
    function findPanel(doc) {
      const panels = [...doc.querySelectorAll(PANEL_SELECTOR2)];
      if (panels.length === 0) return void 0;
      const region = doc.querySelector(COMPOSER_REGION);
      if (region === null) return panels[0];
      return panels.find((panel) => region.contains(panel)) ?? panels[0];
    }
    function toggleTodoList(doc) {
      if (doc === void 0) return "unavailable";
      const panel = findPanel(doc);
      if (panel === void 0) return "unavailable";
      const header = panel.querySelector("button");
      if (header === null) return "unavailable";
      header.click();
      return "toggled";
    }

    // src/client/settings-page.js
    var import_react3 = require("react");

    // src/client/cycle-order.js
    var import_react2 = require("react");
    var ORDER_STYLES = `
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
    `;
    function glyph(path) {
      return (0, import_react2.createElement)(
        "svg",
        { "aria-hidden": true, width: 16, height: 16, viewBox: "0 0 16 16", fill: "none" },
        (0, import_react2.createElement)("path", { d: path, stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" })
      );
    }
    function CycleOrder({ cycle, save, t }) {
      const { models, keys } = cycle;
      const list = (0, import_react2.useRef)(null);
      const [drag, setDrag] = (0, import_react2.useState)(null);
      const active = drag?.cycle === cycle ? drag : null;
      const rows = active ? moveCycleKey(models, active.source, active.target) : models;
      function start(event, source) {
        if (!event.isPrimary || event.button !== 0 || models.length < 2) return;
        event.preventDefault();
        list.current.setPointerCapture(event.pointerId);
        setDrag({ cycle, source, target: source, pointer: event.pointerId });
      }
      function track(event) {
        if (!active || event.pointerId !== active.pointer) return;
        const children = Array.from(list.current.children);
        const index = children.findIndex((row) => row.getBoundingClientRect().bottom > event.clientY);
        const target = models.at(index);
        if (event.type === "pointerup") {
          setDrag(null);
          if (target !== active.source) save(moveCycleKey(keys, active.source.key, target.key));
        } else if (target !== active.target) {
          setDrag({ ...active, target });
          children.at(index).scrollIntoView({ block: "nearest" });
        }
      }
      function arrow(entry, index, delta) {
        const label = t(delta < 0 ? "cycle.up" : "cycle.down");
        const target = models[index + delta];
        return (0, import_react2.createElement)("button", {
          type: "button",
          title: label,
          "aria-label": `${label} \xB7 ${entry.model.name ?? entry.model.id} \xB7 ${entry.providerName}`,
          disabled: !target,
          onClick: () => save(moveCycleKey(keys, entry.key, target.key))
        }, glyph(delta < 0 ? "M3.5 10 8 5.5 12.5 10" : "M3.5 6 8 10.5 12.5 6"));
      }
      return (0, import_react2.createElement)("ol", {
        ref: list,
        className: "dshKbd_order",
        "aria-label": t("cycle.order"),
        "aria-live": "polite",
        "data-dragging": active ? "" : void 0,
        onPointerMove: track,
        onPointerUp: track,
        onLostPointerCapture: () => setDrag(null)
      }, rows.map((entry, index) => (0, import_react2.createElement)(
        "li",
        {
          key: entry.key,
          title: entry.key,
          "data-moving": active?.source === entry ? "" : void 0
        },
        (0, import_react2.createElement)(
          "span",
          { className: "dshKbd_grip", title: t("cycle.drag"), "aria-hidden": true, onPointerDown: (event) => start(event, entry) },
          glyph("M6 4h.1 M10 4h.1 M6 8h.1 M10 8h.1 M6 12h.1 M10 12h.1")
        ),
        (0, import_react2.createElement)("span", { className: "dshKbd_orderIndex" }, index + 1),
        (0, import_react2.createElement)("span", { className: "dshKbd_orderName" }, entry.model.name ?? entry.model.id),
        (0, import_react2.createElement)("span", { className: "dshKbd_orderProvider" }, entry.providerName),
        (0, import_react2.createElement)("span", { className: "dshKbd_orderActions" }, arrow(entry, index, -1), arrow(entry, index, 1))
      )));
    }

    // src/client/slots.js
    function entries(ctx, key) {
      try {
        const value = ctx.slots?.entries?.(key);
        return Array.isArray(value) ? value : [];
      } catch {
        return [];
      }
    }
    function findSectionEntry(ctx, key, id) {
      const all = entries(ctx, key);
      if (id === void 0) return all[0];
      return all.find((entry) => entry?.options?.id === id);
    }
    function sectionIndex(ctx, key, id) {
      const all = entries(ctx, key);
      if (all.length === 0) return void 0;
      const sorted = [...all].sort((left, right) => {
        const byPriority = (left?.options?.priority ?? 0) - (right?.options?.priority ?? 0);
        if (byPriority !== 0) return byPriority;
        return (left?.options?.order ?? 0) - (right?.options?.order ?? 0);
      });
      const at = sorted.findIndex((entry) => entry?.options?.id === id);
      return at === -1 ? void 0 : at;
    }
    function labelText(label) {
      try {
        const value = typeof label === "function" ? label() : label;
        return typeof value === "string" ? value : "";
      } catch {
        return "";
      }
    }

    // src/client/settings-page.js
    var STYLE_TAG3 = "dsh-keyboard-shortcut/settings-page.css";
    var CSS2 = {
      root: "dshKbd_root",
      intro: "dshKbd_intro",
      section: "dshKbd_section",
      sectionTitle: "dshKbd_sectionTitle",
      sectionText: "dshKbd_sectionText",
      row: "dshKbd_row",
      rowText: "dshKbd_rowText",
      rowTitle: "dshKbd_rowTitle",
      rowHint: "dshKbd_rowHint",
      control: "dshKbd_control",
      keys: "dshKbd_keys",
      key: "dshKbd_key",
      separator: "dshKbd_separator",
      button: "dshKbd_button",
      buttonQuiet: "dshKbd_buttonQuiet",
      recording: "dshKbd_recording",
      error: "dshKbd_error",
      empty: "dshKbd_empty",
      switchRow: "dshKbd_switchRow",
      switchTrack: "dshKbd_switchTrack",
      switchKnob: "dshKbd_switchKnob",
      switchOn: "dshKbd_switchOn",
      input: "dshKbd_input",
      inputHint: "dshKbd_inputHint",
      cycleList: "dshKbd_cycleList",
      cycleGroup: "dshKbd_cycleGroup",
      cycleGroupTitle: "dshKbd_cycleGroupTitle",
      cycleRow: "dshKbd_cycleRow",
      cycleCheck: "dshKbd_cycleCheck",
      cycleName: "dshKbd_cycleName",
      cycleId: "dshKbd_cycleId"
    };
    var STYLESHEET2 = `
    ${ORDER_STYLES}
    .${CSS2.root}{display:flex;flex-direction:column;gap:20px;padding:0 0 4px;min-width:0}
    .${CSS2.intro}{color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:18px;margin:0}
    .${CSS2.section}{display:flex;flex-direction:column;gap:4px;min-width:0}
    .${CSS2.sectionTitle}{color:var(--dsw-alias-label-primary);font-size:14px;font-weight:500;line-height:22px;margin:0}
    .${CSS2.sectionText}{color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:18px;margin:0 0 4px}
    .${CSS2.row}{box-sizing:border-box;display:flex;justify-content:space-between;align-items:center;gap:12px;min-height:52px;padding:12px 0;border-bottom:.5px solid var(--dsw-alias-border-l2)}
    .${CSS2.rowText}{display:flex;flex-direction:column;gap:2px;flex:1;min-width:0}
    .${CSS2.rowTitle}{color:var(--dsw-alias-label-primary);font-size:14px;line-height:22px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .${CSS2.rowHint}{color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:18px;margin:0}
    .${CSS2.control}{display:flex;align-items:center;gap:8px;flex:none}
    .${CSS2.keys}{display:inline-flex;align-items:center;gap:4px;border-radius:var(--dsw-radius-sm);background:var(--dsw-alias-bg-module-platform);color:var(--dsw-alias-label-secondary);padding:3px 8px;font-size:12px;line-height:18px;font-variant-numeric:tabular-nums}
    .${CSS2.key}{font-family:inherit}
    .${CSS2.separator}{font:inherit;color:var(--dsw-alias-label-tertiary)}
    .${CSS2.button}{border-radius:var(--dsw-radius-md);background:var(--dsw-alias-bg-module-platform);color:var(--dsw-alias-label-primary);border:none;cursor:pointer;font:inherit;font-size:13px;line-height:20px;height:30px;padding:0 12px;white-space:nowrap}
    .${CSS2.button}:hover{background:var(--dsw-alias-interactive-bg-hover)}
    .${CSS2.buttonQuiet}{background:0 0;color:var(--dsw-alias-label-secondary);padding:0 8px}
    .${CSS2.buttonQuiet}:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
    .${CSS2.recording}{box-shadow:0 0 0 2px var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary))}
    .${CSS2.error}{border:1px solid var(--dsw-alias-state-error-primary);background:0 0;color:var(--dsw-alias-state-error-primary)}
    .${CSS2.empty}{color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:18px;padding:8px 0}
    .${CSS2.switchRow}{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:4px 0}
    .${CSS2.switchTrack}{box-sizing:border-box;flex:none;width:36px;height:20px;border-radius:999px;background:var(--dsw-alias-border-l4,var(--dsw-alias-border-l2));border:none;cursor:pointer;padding:0;position:relative;transition:background-color .12s}
    .${CSS2.switchOn}{background:var(--dsw-alias-brand-primary)}
    .${CSS2.switchKnob}{position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:#fff;transition:transform .12s}
    .${CSS2.switchOn} .${CSS2.switchKnob}{transform:translateX(16px)}
    .${CSS2.input}{box-sizing:border-box;flex:none;width:220px;height:30px;border-radius:var(--dsw-radius-md);background:var(--dsw-alias-bg-module-platform);color:var(--dsw-alias-label-primary);border:.5px solid var(--dsw-alias-border-l2);padding:0 10px;font:inherit;font-size:13px;line-height:20px}
    .${CSS2.input}:focus{outline:none;border-color:var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary))}
    .${CSS2.input}::placeholder{color:var(--dsw-alias-label-dimmed,var(--dsw-alias-label-tertiary))}
    .${CSS2.inputHint}{color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:18px;margin:2px 0 0}
    .${CSS2.cycleList}{display:flex;flex-direction:column;gap:10px;padding:4px 0}
    .${CSS2.cycleGroup}{display:flex;flex-direction:column}
    .${CSS2.cycleGroupTitle}{color:var(--dsw-alias-label-tertiary);font-size:11px;line-height:16px;text-transform:uppercase;letter-spacing:.04em;padding:2px 0}
    .${CSS2.cycleRow}{display:flex;align-items:center;gap:8px;min-height:30px;cursor:pointer;color:var(--dsw-alias-label-primary);font-size:13px;line-height:20px}
    .${CSS2.cycleCheck}{accent-color:var(--dsw-alias-brand-primary);width:15px;height:15px;flex:none;cursor:pointer;margin:0}
    .${CSS2.cycleName}{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .${CSS2.cycleId}{color:var(--dsw-alias-label-tertiary);font-size:11px;line-height:16px;margin-left:auto;padding-left:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    `;
    function injectStyles2(doc) {
      const existing = doc.querySelector(`style[data-plugin-css="${STYLE_TAG3}"]`);
      if (existing) {
        if (existing.textContent !== STYLESHEET2) existing.textContent = STYLESHEET2;
        return;
      }
      const tag = doc.createElement("style");
      tag.dataset.plugin = "dsh-keyboard-shortcut";
      tag.dataset.pluginCss = STYLE_TAG3;
      tag.textContent = STYLESHEET2;
      doc.head.appendChild(tag);
    }
    var MODIFIER_CODES = /* @__PURE__ */ new Set([
      "ShiftLeft",
      "ShiftRight",
      "ControlLeft",
      "ControlRight",
      "AltLeft",
      "AltRight",
      "MetaLeft",
      "MetaRight"
    ]);
    function keycaps(keys, t) {
      if (!Array.isArray(keys) || keys.length === 0) {
        return (0, import_react3.createElement)("span", { className: CSS2.keys }, t("row.unbound"));
      }
      return (0, import_react3.createElement)(
        "span",
        { className: CSS2.keys },
        keys.map(
          (key, index) => (0, import_react3.createElement)("span", { className: key === "+" ? CSS2.separator : CSS2.key, key: `${key}:${index}` }, key)
        )
      );
    }
    function PreferenceRow(props) {
      const { label, description, value, onChange } = props;
      return (0, import_react3.createElement)(
        "div",
        { className: CSS2.switchRow },
        (0, import_react3.createElement)(
          "div",
          { className: CSS2.rowText },
          (0, import_react3.createElement)("div", { className: CSS2.rowTitle }, label),
          (0, import_react3.createElement)("p", { className: CSS2.rowHint }, description)
        ),
        (0, import_react3.createElement)("button", {
          type: "button",
          role: "switch",
          "aria-checked": value,
          "aria-label": label,
          className: value === true ? `${CSS2.switchTrack} ${CSS2.switchOn}` : CSS2.switchTrack,
          onClick: () => {
            onChange(value !== true);
          }
        }, (0, import_react3.createElement)("span", { className: CSS2.switchKnob }))
      );
    }
    function TextPreferenceRow(props) {
      const { label, description, hint, placeholder, value, onChange } = props;
      return (0, import_react3.createElement)(
        "div",
        { className: CSS2.switchRow },
        (0, import_react3.createElement)(
          "div",
          { className: CSS2.rowText },
          (0, import_react3.createElement)("div", { className: CSS2.rowTitle }, label),
          (0, import_react3.createElement)("p", { className: CSS2.rowHint }, description)
        ),
        (0, import_react3.createElement)(
          "div",
          { className: CSS2.control },
          (0, import_react3.createElement)(
            "div",
            { style: { display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "2px" } },
            (0, import_react3.createElement)("input", {
              type: "text",
              className: CSS2.input,
              value: typeof value === "string" ? value : "",
              placeholder,
              "aria-label": label,
              spellCheck: false,
              autoCapitalize: "off",
              autoCorrect: "off",
              onChange: (event) => {
                onChange(event.target.value);
              }
            }),
            hint === void 0 ? null : (0, import_react3.createElement)("p", { className: CSS2.inputHint }, hint)
          )
        )
      );
    }
    function CycleModelPicker(props) {
      const { service, prefs, t } = props;
      const [groups, setGroups] = (0, import_react3.useState)(void 0);
      const [failed, setFailed] = (0, import_react3.useState)(false);
      (0, import_react3.useEffect)(() => {
        let alive = true;
        void Promise.resolve(
          typeof service.loadCycleCatalog === "function" ? service.loadCycleCatalog() : void 0
        ).then(
          (result) => {
            if (alive) setGroups(Array.isArray(result) && result.length > 0 ? result : void 0);
          },
          () => {
            if (alive) setFailed(true);
          }
        );
        return () => {
          alive = false;
        };
      }, [service]);
      const cycle = (0, import_react3.useMemo)(() => resolveCycle(groups ?? [], prefs.cycleModels), [groups, prefs.cycleModels]);
      if (groups === void 0) {
        return (0, import_react3.createElement)(TextPreferenceRow, {
          label: t("input.cycle.label"),
          description: failed ? t("cycle.unavailable") : t("input.cycle.description"),
          hint: t("input.cycle.hint"),
          placeholder: t("input.cycle.placeholder"),
          value: typeof prefs.cycleModels === "string" ? prefs.cycleModels : "",
          onChange: (next) => {
            service.setPref("cycleModels", next);
          }
        });
      }
      const admitted = new Set(cycle.keys);
      const save = (keys) => service.setPref("cycleModels", serializeCycle(keys));
      return (0, import_react3.createElement)(
        "div",
        { className: CSS2.cycleList },
        cycle.models.length > 0 && (0, import_react3.createElement)(CycleOrder, { cycle, save, t }),
        cycle.models.length < 2 && (0, import_react3.createElement)("p", { className: CSS2.inputHint }, t("cycle.minimum")),
        (0, import_react3.createElement)("h3", { className: CSS2.sectionTitle }, t("cycle.catalog")),
        groups.map(
          (group) => (0, import_react3.createElement)(
            "div",
            { key: group.id, className: CSS2.cycleGroup },
            (0, import_react3.createElement)("div", { className: CSS2.cycleGroupTitle }, group.name ?? group.label ?? group.id),
            (group.models ?? []).map((model) => {
              const key = `${group.id}/${model.id}`;
              return (0, import_react3.createElement)(
                "label",
                { key, className: CSS2.cycleRow },
                (0, import_react3.createElement)("input", {
                  type: "checkbox",
                  className: CSS2.cycleCheck,
                  checked: admitted.has(key),
                  onChange: () => save(toggleCycleKey(cycle.keys, key))
                }),
                (0, import_react3.createElement)("span", { className: CSS2.cycleName }, model.name ?? model.id),
                (0, import_react3.createElement)("span", { className: CSS2.cycleId }, key)
              );
            })
          )
        )
      );
    }
    function makeRecorder(props) {
      const { onCommit, onCancel } = props;
      return (event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          event.stopPropagation();
          onCancel();
          return;
        }
        if (MODIFIER_CODES.has(event.code)) return;
        event.preventDefault();
        event.stopPropagation();
        const modifiers = [];
        if (event.ctrlKey || event.metaKey) modifiers.push("primary");
        if (event.altKey) modifiers.push("alt");
        if (event.shiftKey) modifiers.push("shift");
        if (modifiers.length === 0) {
          onCommit(void 0, "A shortcut needs at least one modifier key.");
          return;
        }
        onCommit({ code: event.code, modifiers });
      };
    }
    function EditableRow(props) {
      const { row, t, recordingId, setRecordingId, save, describeBinding } = props;
      const [failure, setFailure] = (0, import_react3.useState)(void 0);
      const active = recordingId === row.id;
      const commit = (0, import_react3.useCallback)(
        async (binding, message) => {
          setRecordingId(void 0);
          if (message !== void 0) {
            setFailure(message);
            return;
          }
          const outcome = await save(row.id, binding);
          setFailure(outcome === "saved" ? void 0 : t("status.failed"));
        },
        [row.id, save, setRecordingId, t]
      );
      const cancel = (0, import_react3.useCallback)(() => {
        setRecordingId(void 0);
        setFailure(void 0);
      }, [setRecordingId]);
      (0, import_react3.useEffect)(() => {
        if (!active) return void 0;
        const handler = makeRecorder({ onCommit: commit, onCancel: cancel });
        window.addEventListener("keydown", handler, true);
        return () => {
          window.removeEventListener("keydown", handler, true);
        };
      }, [active, commit, cancel]);
      const conflict = (0, import_react3.useMemo)(() => {
        if (row.binding === null || row.binding === void 0) return void 0;
        const conflicts = describeBinding?.(row.binding)?.conflicts ?? [];
        return conflicts.filter((id) => id !== row.id);
      }, [row.binding, row.id, describeBinding]);
      const issue = row.issue ?? void 0;
      const hint = failure ?? (issue === "reserved" ? t("row.reserved") : issue === "unsupported-browser" ? t("row.unsupported") : void 0);
      return (0, import_react3.createElement)(
        "div",
        { className: CSS2.row },
        (0, import_react3.createElement)(
          "div",
          { className: CSS2.rowText },
          (0, import_react3.createElement)("div", { className: CSS2.rowTitle }, labelText(row.label) || row.id),
          hint === void 0 ? null : (0, import_react3.createElement)("p", { className: CSS2.rowHint }, hint),
          conflict !== void 0 && conflict.length > 0 ? (0, import_react3.createElement)("p", { className: CSS2.rowHint }, t("row.conflict", { ids: conflict.join(", ") })) : null
        ),
        (0, import_react3.createElement)(
          "div",
          { className: CSS2.control },
          active ? (0, import_react3.createElement)("span", { className: `${CSS2.keys} ${CSS2.recording}` }, t("row.recording")) : keycaps(row.keys, t),
          active ? (0, import_react3.createElement)("button", { type: "button", className: `${CSS2.button} ${CSS2.buttonQuiet}`, onClick: cancel }, t("row.cancel")) : (0, import_react3.createElement)("button", {
            type: "button",
            className: `${CSS2.button} ${failure === void 0 ? CSS2.buttonQuiet : CSS2.error}`,
            "aria-label": t("row.edit", { label: labelText(row.label) || row.id }),
            onClick: () => {
              setFailure(void 0);
              setRecordingId(row.id);
            }
          }, t("row.change")),
          row.modified === true && !active ? (0, import_react3.createElement)("button", {
            type: "button",
            className: `${CSS2.button} ${CSS2.buttonQuiet}`,
            onClick: () => {
              void save(row.id, "reset");
            }
          }, t("row.restore")) : null
        )
      );
    }
    function ReferenceRow(props) {
      const { row, t } = props;
      return (0, import_react3.createElement)(
        "div",
        { className: CSS2.row },
        (0, import_react3.createElement)(
          "div",
          { className: CSS2.rowText },
          (0, import_react3.createElement)("div", { className: CSS2.rowTitle }, labelText(row.label) || row.id),
          row.hint === void 0 ? null : (0, import_react3.createElement)("p", { className: CSS2.rowHint }, row.hint)
        ),
        (0, import_react3.createElement)("div", { className: CSS2.control }, keycaps(row.keys, t))
      );
    }
    function createSettingsPage(service) {
      return function KeyboardShortcutPage(props) {
        const { t } = props;
        const [recordingId, setRecordingId] = (0, import_react3.useState)(void 0);
        const [status, setStatus] = (0, import_react3.useState)(void 0);
        const catalog = (0, import_react3.useSyncExternalStore)(service.subscribeCatalog, service.getCatalog, service.getCatalog);
        const prefs = (0, import_react3.useSyncExternalStore)(service.subscribePrefs, service.getPrefs, service.getPrefs);
        (0, import_react3.useEffect)(() => {
          if (typeof document !== "undefined") injectStyles2(document);
        }, []);
        (0, import_react3.useEffect)(() => {
          void service.setRecording(recordingId !== void 0);
          return () => {
            if (recordingId !== void 0) void service.setRecording(false);
          };
        }, [recordingId]);
        const rows = (0, import_react3.useMemo)(() => Array.isArray(catalog) ? catalog : [], [catalog]);
        const fixed = (0, import_react3.useMemo)(
          () => typeof service.fixedKeys === "function" ? service.fixedKeys() : [],
          [service, t]
        );
        const mine = (0, import_react3.useMemo)(
          () => rows.filter((row) => service.ownedCommandIds.has(row.id)).sort((l, r) => l.id.localeCompare(r.id)),
          [rows]
        );
        const others = (0, import_react3.useMemo)(
          () => rows.filter((row) => !service.ownedCommandIds.has(row.id)).sort((l, r) => l.id.localeCompare(r.id)),
          [rows]
        );
        const save = (0, import_react3.useCallback)(
          async (id, binding) => {
            setStatus("saving");
            const outcome = await service.saveBinding(id, binding);
            setStatus(outcome === "saved" ? "saved" : "failed");
            return outcome;
          },
          []
        );
        return (0, import_react3.createElement)(
          "div",
          { className: CSS2.root },
          (0, import_react3.createElement)("p", { className: CSS2.intro }, t("page.description")),
          (0, import_react3.createElement)(
            "section",
            { className: CSS2.section },
            (0, import_react3.createElement)("h3", { className: CSS2.sectionTitle }, t("section.plugin.title")),
            (0, import_react3.createElement)("p", { className: CSS2.sectionText }, t("section.plugin.description")),
            mine.length === 0 ? (0, import_react3.createElement)("p", { className: CSS2.empty }, t("row.unbound")) : mine.map(
              (row) => (0, import_react3.createElement)(EditableRow, {
                key: row.id,
                row,
                t,
                recordingId,
                setRecordingId,
                save,
                describeBinding: service.describeBinding
              })
            )
          ),
          (0, import_react3.createElement)(
            "section",
            { className: CSS2.section },
            (0, import_react3.createElement)("h3", { className: CSS2.sectionTitle }, t("section.fixed.title")),
            (0, import_react3.createElement)("p", { className: CSS2.sectionText }, t("section.fixed.description")),
            fixed.length === 0 ? (0, import_react3.createElement)("p", { className: CSS2.empty }, t("row.unbound")) : fixed.map((row) => (0, import_react3.createElement)(ReferenceRow, { key: row.id, row, t }))
          ),
          (0, import_react3.createElement)(
            "section",
            { className: CSS2.section },
            (0, import_react3.createElement)("h3", { className: CSS2.sectionTitle }, t("section.input.title")),
            (0, import_react3.createElement)("p", { className: CSS2.sectionText }, t("section.input.description")),
            (0, import_react3.createElement)(PreferenceRow, {
              label: t("input.optimize.label"),
              description: t("input.optimize.description"),
              value: prefs.optimizeComposerKeys === true,
              onChange: (next) => {
                service.setPref("optimizeComposerKeys", next);
              }
            })
          ),
          (0, import_react3.createElement)(
            "section",
            { className: CSS2.section },
            (0, import_react3.createElement)("h3", { className: CSS2.sectionTitle }, t("section.cycle.title")),
            (0, import_react3.createElement)("p", { className: CSS2.sectionText }, t("section.cycle.description")),
            (0, import_react3.createElement)(CycleModelPicker, { service, prefs, t })
          ),
          (0, import_react3.createElement)(
            "section",
            { className: CSS2.section },
            (0, import_react3.createElement)("h3", { className: CSS2.sectionTitle }, t("section.core.title")),
            (0, import_react3.createElement)("p", { className: CSS2.sectionText }, t("section.core.description")),
            others.length === 0 ? (0, import_react3.createElement)("p", { className: CSS2.empty }, t("row.unbound")) : others.map((row) => (0, import_react3.createElement)(ReferenceRow, { key: row.id, row, t }))
          ),
          status === void 0 ? null : (0, import_react3.createElement)(
            "p",
            { className: CSS2.sectionText },
            status === "saving" ? t("status.saving") : status === "saved" ? t("status.saved") : t("status.failed")
          )
        );
      };
    }

    // src/client/open-settings.js
    var SECTION_ID = "keyboard-shortcut";
    var OPEN_COMMAND_ID = "keyboard-shortcut.open";
    var BUILTIN_COMMAND_ID = "shortcuts.open";
    var SHORTCUT_BINDING = { code: "Slash", modifiers: ["primary"] };
    var NAV_CELL_SELECTOR = '[class*="navCell"]';
    var NAV_LABEL_SELECTOR = '[class*="navLabel"]';
    var WRITE_ATTEMPTS = 4;
    var PANEL_FRAME_BUDGET = 30;
    function settingsStore(ctx) {
      const entry = findSectionEntry(ctx, "sidebar.settings");
      const handle = entry?.store;
      if (handle === void 0 || typeof handle.create !== "function") return void 0;
      try {
        const instance = handle.create();
        return typeof instance?.actions?.openSection === "function" ? instance : void 0;
      } catch {
        return void 0;
      }
    }
    function nextFrame2(doc) {
      return new Promise((resolve) => {
        const view = doc.defaultView;
        if (view === null || typeof view.requestAnimationFrame !== "function") {
          setTimeout(resolve, 16);
          return;
        }
        view.requestAnimationFrame(() => {
          resolve();
        });
      });
    }
    function clickNavRow(doc, label) {
      if (label === "") return false;
      const panel = doc.querySelector('[data-shortcut-modal="settings"]');
      if (panel === null) return false;
      const cells = [...panel.querySelectorAll(NAV_CELL_SELECTOR)];
      const target = cells.find((cell) => cell.querySelector(NAV_LABEL_SELECTOR)?.textContent?.trim() === label);
      if (target === void 0) return false;
      target.click();
      return true;
    }
    async function openShortcutSection(ctx, label) {
      const store = settingsStore(ctx);
      if (store !== void 0) {
        store.actions.openSection(SECTION_ID);
        return true;
      }
      const doc = typeof document === "undefined" ? void 0 : document;
      if (doc === void 0) return false;
      if (clickNavRow(doc, label())) return true;
      const trigger = [...doc.querySelectorAll('button[aria-haspopup="dialog"]')].find(
        (button) => button.closest('[data-shortcut-modal="settings"]') === null
      );
      if (trigger === void 0) return false;
      trigger.click();
      for (let frame = 0; frame < PANEL_FRAME_BUDGET; frame += 1) {
        await nextFrame2(doc);
        if (clickNavRow(doc, label())) return true;
      }
      return false;
    }
    function catalogById(ctx) {
      const rows = ctx.shortcuts?.catalog?.getSnapshot?.();
      if (!Array.isArray(rows)) return void 0;
      return new Map(rows.map((row) => [row.id, row]));
    }
    function isWantedBinding(row) {
      const binding = row?.binding;
      if (binding === void 0 || binding === null) return false;
      if (binding.code !== "Slash") return false;
      return binding.modifiers.length === 1 && ["control", "meta"].includes(binding.modifiers[0]);
    }
    async function writeShortcut(ctx, edit) {
      const shortcuts = ctx.shortcuts;
      if (typeof shortcuts?.edit !== "function") return "unavailable";
      for (let attempt = 0; attempt < WRITE_ATTEMPTS; attempt += 1) {
        const snapshot = shortcuts.config.getSnapshot();
        if (snapshot.status === "loading") {
          await new Promise((resolve) => setTimeout(resolve, 50));
          continue;
        }
        if (snapshot.status === "unreadable") return "unreadable";
        const result = await shortcuts.edit(edit, snapshot.revision);
        if (result.status === "saved") return "saved";
        if (result.status !== "stale") return result.status;
      }
      return "stale";
    }
    async function reconcileShortcutKey(ctx, enabled) {
      const rows = catalogById(ctx);
      if (rows === void 0) return "unavailable";
      const mine = rows.get(OPEN_COMMAND_ID);
      const builtin = rows.get(BUILTIN_COMMAND_ID);
      if (mine === void 0) return "not-registered";
      const mineIsBound = isWantedBinding(mine);
      const builtinHolds = isWantedBinding(builtin);
      if (!enabled) {
        if (mine.modified !== true && builtin?.modified !== true) return "done";
        const released = await writeShortcut(ctx, { type: "reset", id: OPEN_COMMAND_ID });
        if (released !== "saved") return released;
        if (builtin?.modified === true) {
          const restored = await writeShortcut(ctx, { type: "reset", id: BUILTIN_COMMAND_ID });
          if (restored !== "saved") return restored;
        }
        return "done";
      }
      if (mineIsBound && !builtinHolds) return "done";
      if (builtinHolds && builtin?.modified === true && !mineIsBound) return "skipped";
      if (builtinHolds) {
        const cleared = await writeShortcut(ctx, { type: "set", id: BUILTIN_COMMAND_ID, binding: null });
        if (cleared !== "saved") return cleared;
      }
      if (!mineIsBound) {
        const claimed = await writeShortcut(ctx, { type: "set", id: OPEN_COMMAND_ID, binding: SHORTCUT_BINDING });
        if (claimed !== "saved") return claimed;
      }
      return "done";
    }

    // src/client/index.js
    var inject = ["slots", "locale", "shortcuts"];
    var SECTION_ORDER = 5;
    var OWNED_COMMANDS = [
      OPEN_COMMAND_ID,
      "keyboard-shortcut.cycle-permission",
      "keyboard-shortcut.effort-up",
      "keyboard-shortcut.effort-down",
      "keyboard-shortcut.cycle-model",
      "keyboard-shortcut.cycle-model-previous",
      "keyboard-shortcut.status-page",
      "keyboard-shortcut.toggle-todos"
    ];
    var PERMISSION_DEFAULTS = {
      "desktop:windows": { code: "KeyQ", modifiers: ["control"] },
      "desktop:macos": { code: "KeyQ", modifiers: ["control"] }
    };
    var EFFORT_DOWN_DEFAULTS = {
      "desktop:windows": { code: "Digit3", modifiers: ["control"] },
      "desktop:macos": { code: "Digit3", modifiers: ["primary"] },
      "desktop:linux": { code: "Digit3", modifiers: ["control"] }
    };
    var EFFORT_UP_DEFAULTS = {
      "desktop:windows": { code: "Digit4", modifiers: ["control"] },
      "desktop:macos": { code: "Digit4", modifiers: ["primary"] },
      "desktop:linux": { code: "Digit4", modifiers: ["control"] }
    };
    var MODEL_CYCLE_DEFAULTS = {
      "desktop:windows": { code: "Digit1", modifiers: ["control"] },
      "desktop:macos": { code: "Digit1", modifiers: ["primary"] },
      "desktop:linux": { code: "Digit1", modifiers: ["control"] }
    };
    var MODEL_CYCLE_PREV_DEFAULTS = {
      "desktop:windows": { code: "Digit2", modifiers: ["control"] },
      "desktop:macos": { code: "Digit2", modifiers: ["primary"] },
      "desktop:linux": { code: "Digit2", modifiers: ["control"] }
    };
    var STATUS_DEFAULTS = {
      "desktop:windows": { code: "KeyA", modifiers: ["alt"] },
      "desktop:macos": { code: "KeyA", modifiers: ["alt"] },
      "desktop:linux": { code: "KeyA", modifiers: ["alt"] }
    };
    var TODO_DEFAULTS = {
      "desktop:windows": { code: "KeyL", modifiers: ["control"] },
      "desktop:macos": { code: "KeyL", modifiers: ["control"] },
      "desktop:linux": { code: "KeyL", modifiers: ["control"] }
    };
    var NAV_KEYS = [
      { id: "nav.keyboard-shortcut.previous", code: "PageUp", cap: "PgUp", labelKey: "command.previousInput" },
      { id: "nav.keyboard-shortcut.next", code: "PageDown", cap: "PgDn", labelKey: "command.nextInput" }
    ];
    var RECONCILE_ATTEMPTS = 20;
    var RECONCILE_DELAY_MS = 250;
    function activeSessionId(ctx) {
      const current = ctx.get("uiSession")?.adapter?.current?.getSnapshot?.();
      if (typeof current?.key === "string") return current.key;
      const sessions = ctx.get("sessions");
      const list = sessions?.list?.getSnapshot?.();
      const ids = list?.byId === void 0 ? [] : Object.keys(list.byId);
      return ids[0];
    }
    function sessionFace(ctx, sessionId) {
      if (sessionId === void 0) return void 0;
      return ctx.get("sessions")?.binding?.(sessionId)?.session;
    }
    function apply(ctx) {
      const doc = typeof document === "undefined" ? void 0 : document;
      ctx.effect(() => ctx.locale.register(NS, { en, zh }), "keyboard-shortcut: dictionaries");
      const t = ctx.locale.bind(NS);
      const sectionLabel = () => t("nav.title");
      const warn = (message, error) => {
        if (typeof ctx.logger?.warn === "function") ctx.logger.warn(message, error);
        else console.warn(`[dsh-keyboard-shortcut] ${message}`, error);
      };
      const prefs = createPrefs(safeStorage());
      const TARGET_SCOPE = "deepseek-account/deepseek-flash,openai-codex/gpt-6.1-sol,zai-coding-cn/glm-5.3-flash";
      if (!prefs.getSnapshot().cycleModelsSeeded) {
        if (prefs.getSnapshot().cycleModels === "") prefs.set("cycleModels", TARGET_SCOPE);
        prefs.set("cycleModelsSeeded", true);
      } else if (prefs.getSnapshot().cycleModels === "sol,deepseek-flash,glm" || prefs.getSnapshot().cycleModels === "sol,deepseek-flash,zai-coding-cn glm-5.3-flash") {
        prefs.set("cycleModels", TARGET_SCOPE);
      }
      if (typeof window !== "undefined") {
        const onStorage = (event) => {
          prefs.adopt(event);
        };
        window.addEventListener("storage", onStorage);
        ctx.effect(
          () => () => {
            window.removeEventListener("storage", onStorage);
          },
          "keyboard-shortcut: cross-tab preferences"
        );
      }
      const notices = createNotices();
      ctx.effect(() => () => {
        notices.dispose();
      }, "keyboard-shortcut: notices");
      ctx.slots.inject(
        "shell.overlay",
        () => ctx.slots.register(
          { name: "shell.overlay", id: "keyboard-shortcut-notices", order: 100 },
          createNoticeOverlay(notices)
        )
      );
      const permissionCatalog = createPermissionCatalog(ctx);
      ctx.effect(() => () => {
        permissionCatalog.dispose();
      }, "keyboard-shortcut: permission catalog");
      const report = (error, fallbackKey) => {
        if (fallbackKey !== void 0 && error?.code === "effort-at-top") {
          notices.show(t("toast.effortAtTop"));
          return;
        }
        if (fallbackKey !== void 0 && error?.code === "effort-at-bottom") {
          notices.show(t("toast.effortAtBottom"));
          return;
        }
        if (fallbackKey !== void 0 && error?.code === "model-none") {
          notices.show(t("toast.modelNone"));
          return;
        }
        if (fallbackKey !== void 0 && error?.code === "scope-empty") {
          notices.show(t("toast.modelScopeEmpty"));
          return;
        }
        console.error("[dsh-keyboard-shortcut]", error);
        if (fallbackKey !== void 0) notices.show(t(fallbackKey));
      };
      const currentSessionId = () => activeSessionId(ctx);
      const modelSessionId = () => ctx.get("uiSession")?.adapter?.current?.getSnapshot?.()?.key;
      let modelNotice;
      const clearModelNotice = () => {
        if (modelNotice && notices.get() === modelNotice.value) notices.clear();
        modelNotice = void 0;
      };
      ctx.effect(() => ctx.get("uiSession")?.adapter?.current?.subscribe?.(() => {
        if (modelNotice && modelNotice.id !== modelSessionId()) clearModelNotice();
      }), "keyboard-shortcut: clear model feedback on navigation");
      const switcher = createSessionSwitcher(ctx, {
        feedback(id, phase, target, error) {
          if (modelSessionId() !== id) return;
          if (phase === "cancelled") return clearModelNotice();
          if (phase === "interrupted") {
            notices.show(t("toast.modelInterrupted"));
          } else if (phase === "failed") {
            report(error, "toast.modelFailed");
          } else {
            const name = target.action.effort ? `${target.modelName} \xB7 ${target.label}` : target.label;
            notices.show(t(phase === "pending" ? "toast.modelPending" : "toast.model", { name }));
          }
          modelNotice = { id, value: notices.get() };
        }
      });
      ctx.effect(() => () => switcher.dispose(), "keyboard-shortcut: session model switching");
      const register = (command) => {
        try {
          ctx.effect(() => ctx.shortcuts.register(command), `keyboard-shortcut: ${command.id}`);
        } catch (error) {
          warn(`command "${command.id}" was not registered`, error);
        }
      };
      register({
        id: OPEN_COMMAND_ID,
        label: () => t("command.openSettings"),
        aliases: ["keyboard shortcuts", "keybindings", "hotkeys"],
        // No default: the built-in `shortcuts.open` already owns Ctrl+/. The
        // binding is claimed through the preference layer instead, so this command
        // does not make registration throw.
        defaults: {},
        regions: ["page", "editable", "terminal"],
        modals: [],
        resolve: () => ({
          status: "handled",
          run: () => {
            void openShortcutSection(ctx, sectionLabel).catch((error) => {
              warn("could not open the shortcut settings", error);
            });
          }
        })
      });
      register({
        id: "keyboard-shortcut.cycle-permission",
        label: () => t("command.cyclePermission"),
        aliases: ["permission", "sandbox", "approval"],
        defaults: PERMISSION_DEFAULTS,
        regions: ["page", "editable"],
        modals: [],
        resolve: () => {
          const sessionId = currentSessionId();
          const session = sessionFace(ctx, sessionId);
          if (session === void 0) {
            return { status: "blocked", reason: t("toast.noSession") };
          }
          return {
            status: "handled",
            run: () => {
              void cyclePermissionMode(ctx, permissionCatalog, session).then(
                (mode) => {
                  notices.show(t("toast.permission", { name: permissionLabel(permissionCatalog, mode.value) }));
                },
                (error) => {
                  report(error, "toast.permissionUnavailable");
                }
              );
            }
          };
        }
      });
      const effortCommand = (id, delta, defaults, labelKey) => ({
        id,
        label: () => t(labelKey),
        aliases: ["reasoning effort", "thinking level"],
        defaults,
        regions: ["page", "editable"],
        modals: [],
        resolve: () => {
          const sessionId = modelSessionId();
          const sessions = ctx.get("sessions");
          if (sessionId === void 0 || sessions?.binding?.(sessionId) === void 0) {
            return { status: "blocked", reason: t("toast.noSession") };
          }
          if (sessions.subagentAddress?.(sessionId) !== void 0) {
            return { status: "blocked", reason: t("toast.effortUnavailable") };
          }
          if (ctx.get("modelDirectories") === void 0) {
            return { status: "blocked", reason: t("toast.effortUnavailable") };
          }
          return {
            status: "handled",
            run: () => {
              switcher.press(sessionId, { effort: delta });
            }
          };
        }
      });
      register(
        effortCommand(
          "keyboard-shortcut.effort-down",
          -1,
          EFFORT_DOWN_DEFAULTS,
          "command.effortDown"
        )
      );
      register(
        effortCommand("keyboard-shortcut.effort-up", 1, EFFORT_UP_DEFAULTS, "command.effortUp")
      );
      register({
        id: "keyboard-shortcut.cycle-model",
        label: () => t("command.cycleModel"),
        aliases: ["switch model", "cycle model", "next model"],
        defaults: MODEL_CYCLE_DEFAULTS,
        regions: ["page", "editable"],
        modals: [],
        resolve: () => {
          const sessionId = modelSessionId();
          const sessions = ctx.get("sessions");
          if (sessionId === void 0 || sessions?.binding?.(sessionId) === void 0) {
            return { status: "blocked", reason: t("toast.noSession") };
          }
          if (sessions.subagentAddress?.(sessionId) !== void 0) {
            return { status: "blocked", reason: t("toast.modelUnavailable") };
          }
          if (ctx.get("modelDirectories") === void 0) {
            return { status: "blocked", reason: t("toast.modelUnavailable") };
          }
          return {
            status: "handled",
            run: () => {
              const scope = typeof prefs.getSnapshot().cycleModels === "string" ? prefs.getSnapshot().cycleModels : "";
              switcher.press(sessionId, { scope, direction: 1 });
            }
          };
        }
      });
      register({
        id: "keyboard-shortcut.cycle-model-previous",
        label: () => t("command.cycleModelPrevious"),
        aliases: ["previous model", "switch model back"],
        defaults: MODEL_CYCLE_PREV_DEFAULTS,
        regions: ["page", "editable"],
        modals: [],
        resolve: () => {
          const sessionId = modelSessionId();
          const sessions = ctx.get("sessions");
          if (sessionId === void 0 || sessions?.binding?.(sessionId) === void 0) {
            return { status: "blocked", reason: t("toast.noSession") };
          }
          if (sessions.subagentAddress?.(sessionId) !== void 0) {
            return { status: "blocked", reason: t("toast.modelUnavailable") };
          }
          if (ctx.get("modelDirectories") === void 0) {
            return { status: "blocked", reason: t("toast.modelUnavailable") };
          }
          return {
            status: "handled",
            run: () => {
              const scope = typeof prefs.getSnapshot().cycleModels === "string" ? prefs.getSnapshot().cycleModels : "";
              switcher.press(sessionId, { scope, direction: -1 });
            }
          };
        }
      });
      register({
        id: "keyboard-shortcut.status-page",
        label: () => t("command.statusPage"),
        aliases: ["status", "deepseek status", "service status"],
        defaults: STATUS_DEFAULTS,
        regions: ["page", "editable"],
        modals: [],
        resolve: () => {
          const sidebar = ctx.get("sidebarRight");
          if (sidebar === void 0) {
            return { status: "blocked", reason: t("toast.sidebarUnavailable") };
          }
          return {
            status: "handled",
            run: () => {
              try {
                const outcome = openStatusPage(sidebar);
                if (outcome === "no-sidebar") notices.show(t("toast.sidebarUnavailable"));
                else if (outcome === "no-session") notices.show(t("toast.noSession"));
              } catch (error) {
                report(error, "toast.sidebarUnavailable");
              }
            }
          };
        }
      });
      register({
        id: "keyboard-shortcut.toggle-todos",
        label: () => t("command.toggleTodos"),
        aliases: ["todo", "task list", "checklist"],
        defaults: TODO_DEFAULTS,
        regions: ["page", "editable"],
        modals: [],
        resolve: () => {
          if (doc === void 0) return { status: "blocked", reason: t("toast.todoUnavailable") };
          return {
            status: "handled",
            run: () => {
              try {
                if (toggleTodoList(doc) === "unavailable") notices.show(t("toast.todoUnavailable"));
              } catch (error) {
                report(error, "toast.todoUnavailable");
              }
            }
          };
        }
      });
      ctx.effect(
        () => ctx.shortcuts.observeFixedInput((input) => {
          if (input.type !== "keydown") return;
          const { gesture, context } = input;
          if (gesture.composing || gesture.defaultPrevented) return;
          if (gesture.alt || gesture.control || gesture.meta || gesture.shift) return;
          if (gesture.code !== "PageUp" && gesture.code !== "PageDown") return;
          if (context.modal !== null) return;
          if (context.region === "terminal") return;
          if (doc === void 0) return;
          input.consume();
          const delta = gesture.code === "PageUp" ? -1 : 1;
          void navigateInput(doc, delta).then(
            (outcome) => {
              if (outcome === "edge") {
                notices.show(t("toast.navAtEdge", { direction: t(delta < 0 ? "toast.previous" : "toast.next") }));
              } else if (outcome === "unavailable") {
                notices.show(t("toast.navUnavailable"));
              }
            },
            (error) => {
              report(error, "toast.navUnavailable");
            }
          );
        }),
        "keyboard-shortcut: prompt navigation"
      );
      if (doc !== void 0) {
        ctx.effect(
          () => installComposerKeys(doc, () => prefs.getSnapshot().optimizeComposerKeys === true),
          "keyboard-shortcut: composer keys"
        );
      }
      const service = createService(ctx, prefs, t, notices, warn);
      ctx.slots.inject(
        "settings.section",
        () => ctx.slots.register(
          {
            name: "settings.section",
            id: SECTION_ID,
            order: SECTION_ORDER,
            label: sectionLabel,
            locale: NS
          },
          createSettingsPage(service)
        )
      );
      if (doc !== void 0) {
        ctx.effect(
          () => installNavIcon(
            { id: SECTION_ID, label: sectionLabel, renderSvg: () => keyboardIconSvg() },
            () => sectionIndex(ctx, "settings.section", SECTION_ID)
          ),
          "keyboard-shortcut: settings navigation icon"
        );
      }
      let wanted = prefs.getSnapshot().takeOverShortcutKey === true;
      ctx.effect(
        () => prefs.subscribe(() => {
          const next = prefs.getSnapshot().takeOverShortcutKey === true;
          if (next === wanted) return;
          wanted = next;
          void reconcileShortcutKey(ctx, next);
        }),
        "keyboard-shortcut: shortcut ownership"
      );
      const reconcileWhenReady = (attempt) => {
        void reconcileShortcutKey(ctx, wanted).then((outcome) => {
          if (outcome === "done" || outcome === "skipped") return;
          if (attempt >= RECONCILE_ATTEMPTS) {
            if (outcome !== "not-registered") {
              warn(`Ctrl+/ was left with its built-in binding (${outcome})`);
            }
            return;
          }
          setTimeout(() => {
            reconcileWhenReady(attempt + 1);
          }, RECONCILE_DELAY_MS);
        });
      };
      if (wanted) reconcileWhenReady(0);
    }
    function createService(ctx, prefs, t, notices, warn) {
      return {
        /** Command ids editable from the page. */
        ownedCommandIds: new Set(OWNED_COMMANDS),
        /**
         * Fixed keys this plugin handles outside the shortcut registry.
         *
         * They have no catalog row — the registry cannot hold their codes — so the
         * page reads them from here. They are shown as reference rows because a
         * binding that cannot be registered cannot be rebound either.
         *
         * @returns One entry per fixed key, localized at read time.
         */
        fixedKeys: () => NAV_KEYS.map((key) => ({
          id: key.id,
          label: t(key.labelKey),
          keys: [key.cap],
          hint: t("row.fixedHint")
        })),
        getCatalog: () => ctx.shortcuts.catalog.getSnapshot(),
        subscribeCatalog: (listener) => ctx.shortcuts.catalog.subscribe(listener),
        getPrefs: () => prefs.getSnapshot(),
        subscribePrefs: (listener) => prefs.subscribe(listener),
        setPref: (key, value) => {
          prefs.set(key, value);
        },
        /**
         * Load the model catalog as cycle-pickable rows.
         *
         * Reads the same shared directory the composer's model seat renders from,
         * so the picker always mirrors what the session can actually route to.
         * Rows are grouped by provider in the picker's display order.
         *
         * @returns Rows grouped by provider, or `undefined` when this composition
         * has no model directory (the page then falls back to the scope text).
         */
        loadCycleCatalog: async () => {
          const directories = ctx.get("modelDirectories");
          if (directories === void 0) return void 0;
          await directories.catalog.load();
          const value = directories.catalog.store.getSnapshot().value;
          return value?.groups ?? [];
        },
        describeBinding: (binding) => ctx.shortcuts.describeBinding(binding),
        /**
         * Persist one binding change.
         *
         * @param id - Command id.
         * @param binding - The new binding, or the string `'reset'` to restore the
         * command's own default.
         * @returns `'saved'` or a failure classification.
         */
        saveBinding: async (id, binding) => {
          const snapshot = ctx.shortcuts.config.getSnapshot();
          if (snapshot.status === "unreadable") return "unreadable";
          const edit = binding === "reset" ? { type: "reset", id } : { type: "set", id, binding };
          const result = await ctx.shortcuts.edit(edit, snapshot.revision);
          if (result.status !== "saved") {
            notices.show(t(result.status === "conflict" ? "status.failed" : "status.failed"));
          }
          return result.status;
        },
        /**
         * Suspend or resume the shortcut service's own interception.
         *
         * @param active - Whether a recorder is open.
         * @returns Nothing.
         */
        setRecording: async (active) => {
          try {
            await ctx.shortcuts.recording(active);
          } catch (error) {
            warn("could not change recording state", error);
          }
        }
      };
    }
    function safeStorage() {
      try {
        return typeof localStorage === "undefined" ? void 0 : localStorage;
      } catch {
        return void 0;
      }
    }

    return module.exports
  },
})
