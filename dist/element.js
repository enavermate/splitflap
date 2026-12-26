import {
  SplitflapBoard
} from "./chunk-2TL5HKKL.js";
import "./chunk-25A4XGMM.js";

// src/element.ts
var SCRIPTS = /* @__PURE__ */ new Set([
  "latin",
  "cyrillic",
  "greek",
  "armenian",
  "georgian",
  "devanagari",
  "bengali",
  "gurmukhi",
  "gujarati",
  "oriya",
  "tamil",
  "telugu",
  "kannada",
  "malayalam",
  "sinhala",
  "thai",
  "lao",
  "tibetan",
  "myanmar",
  "khmer",
  "hiragana",
  "katakana"
]);
var ATTRIBUTES = [
  "text",
  "transition",
  "surface-color",
  "cell-width",
  "direction",
  "duration",
  "stagger",
  "max-total-stagger",
  "stagger-order",
  "alphabet",
  "seed",
  "loading",
  "loading-length",
  "loading-words",
  "loading-word-ms",
  "content-key",
  "animate-on-mount",
  "starting-text",
  "reduce-motion",
  "tabular-digits"
];
function parseAlphabet(value) {
  if (value === null || value === "") return void 0;
  if (value === "auto" || SCRIPTS.has(value))
    return value;
  return { letters: value };
}
function parseLength(value) {
  if (value === null || value === "") return void 0;
  const range = /^\s*(\d+)\s*-\s*(\d+)\s*$/.exec(value);
  if (range) return { min: Number(range[1]), max: Number(range[2]) };
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? n : void 0;
}
function parseWords(value) {
  const words = value?.split(",").map((word) => word.trim());
  const given = words?.filter((word) => word !== "");
  return given?.length ? given : void 0;
}
function parseNumber(value) {
  if (value === null || value === "") return void 0;
  const n = Number(value);
  return Number.isFinite(n) ? n : void 0;
}
function parseFlag(value) {
  if (value === null) return void 0;
  return value !== "false";
}
var Base = typeof HTMLElement === "undefined" ? class {
} : HTMLElement;
var SplitflapElement = class extends Base {
  // A plain string[], as lib.dom types it: a union of the names would be emitted in whatever order
  // the compiler met them, and the published declarations would differ from build to build.
  static observedAttributes = [...ATTRIBUTES];
  board = null;
  ownText = "";
  alphabetValue;
  loadingLengthValue;
  loadingWordsValue;
  scheduled = false;
  get text() {
    return this.getAttribute("text") ?? this.ownText;
  }
  set text(value) {
    this.setAttribute("text", value);
  }
  /** As a property too, for `{ letters }` without encoding. */
  get alphabet() {
    return this.alphabetValue ?? parseAlphabet(this.getAttribute("alphabet"));
  }
  set alphabet(value) {
    this.alphabetValue = value;
    this.schedule();
  }
  get loadingLength() {
    return this.loadingLengthValue ?? parseLength(this.getAttribute("loading-length"));
  }
  set loadingLength(value) {
    this.loadingLengthValue = value;
    this.schedule();
  }
  /** As a property too, for words with commas in them. */
  get loadingWords() {
    return this.loadingWordsValue ?? parseWords(this.getAttribute("loading-words"));
  }
  set loadingWords(value) {
    this.loadingWordsValue = value;
    this.schedule();
  }
  get loading() {
    return parseFlag(this.getAttribute("loading")) ?? false;
  }
  set loading(value) {
    this.toggleAttribute("loading", value);
  }
  connectedCallback() {
    if (this.board) return;
    if (this.ownerDocument.readyState === "loading" && !this.hasAttribute("text")) {
      this.ownerDocument.addEventListener(
        "DOMContentLoaded",
        () => this.mount(),
        {
          once: true
        }
      );
    } else {
      queueMicrotask(() => this.mount());
    }
  }
  mount() {
    if (this.board || !this.isConnected) return;
    if (!this.hasAttribute("text")) this.ownText = this.textContent ?? "";
    this.board = new SplitflapBoard(this, this.options());
  }
  disconnectedCallback() {
    this.board?.destroy();
    this.board = null;
  }
  attributeChangedCallback() {
    this.schedule();
  }
  /** Re-reads the CSS after a change the board cannot observe (a class toggled, a font loaded). */
  refresh() {
    this.board?.refresh();
  }
  // Several attributes set in a row make one change, not one transition each.
  schedule() {
    if (this.scheduled || !this.board) return;
    this.scheduled = true;
    queueMicrotask(() => {
      this.scheduled = false;
      this.board?.update(this.options());
    });
  }
  options() {
    const get = (name) => this.getAttribute(name);
    const reduceMotion = get("reduce-motion");
    return {
      text: this.text,
      transition: get("transition") ?? void 0,
      surfaceColor: get("surface-color") ?? void 0,
      cellWidth: get("cell-width") ?? void 0,
      direction: get("direction") ?? void 0,
      duration: parseNumber(get("duration")),
      stagger: parseNumber(get("stagger")),
      maxTotalStagger: parseNumber(get("max-total-stagger")),
      staggerOrder: get("stagger-order") ?? void 0,
      alphabet: this.alphabet,
      seed: parseNumber(get("seed")),
      loading: this.loading,
      loadingLength: this.loadingLength,
      loadingWords: this.loadingWords,
      loadingWordMs: parseNumber(get("loading-word-ms")),
      contentKey: get("content-key") ?? void 0,
      animateOnMount: parseFlag(get("animate-on-mount")),
      startingText: get("starting-text") ?? void 0,
      reduceMotion: reduceMotion === "always" || reduceMotion === "never" ? reduceMotion : "system",
      tabularDigits: parseFlag(get("tabular-digits")),
      onTransitionStart: (detail) => this.dispatchEvent(
        new CustomEvent("splitflap-transition-start", {
          detail,
          bubbles: true
        })
      ),
      onTransitionEnd: (detail) => this.dispatchEvent(
        new CustomEvent("splitflap-transition-end", { detail, bubbles: true })
      )
    };
  }
};
if (typeof customElements !== "undefined" && !customElements.get("split-flap")) {
  customElements.define("split-flap", SplitflapElement);
}
export {
  SplitflapElement
};
