import {
  LOADING_OWN_WORD_MS,
  createBoard,
  ease,
  loadingPlan,
  planTransition,
  splitGlyphs,
  widthGlyphs
} from "./chunk-KDTKXBNM.js";

// src/planner/letterCase.ts
var BREAK = /[\s!-&(-\-/:-@[-^`{-\u00a9\u00ab\u00ac\u00ae-\u00b4\u00b6-\u00b9\u00bb-\u00bf\u00d7\u00f7\u2000-\u200b\u2010-\u2018\u201a-\u206f\u20a0-\u2bff\u3000-\u9fff]/;
var isCased = (ch) => ch.toLowerCase() !== ch.toUpperCase();
function capitalize(text, {
  afterDot = false,
  afterDigit = false,
  upper = (letter) => letter.toUpperCase()
} = {}) {
  let out = "";
  let inWord = false;
  for (const ch of Array.from(text)) {
    if (isCased(ch)) {
      out += inWord ? ch : upper(ch);
      inWord = true;
      continue;
    }
    out += ch;
    if (ch === "'" || ch === "\u2019" || ch === "." && !afterDot) continue;
    inWord = ch !== "." && !BREAK.test(ch) && (ch.codePointAt(0) ?? 0) < 126976 && !(afterDigit && /[\d_]/.test(ch));
  }
  return out;
}

// src/player/atlas.ts
var PAGE = 2048;
var MAX_PAGES = 4;
var Atlas = class {
  constructor(doc) {
    this.doc = doc;
  }
  doc;
  pages = [];
  tiles = /* @__PURE__ */ new Map();
  shelfX = 0;
  shelfY = 0;
  shelfHeight = 0;
  tile(key, width, height, paint) {
    const found = this.tiles.get(key);
    if (found) return found;
    if (width > PAGE || height > PAGE) {
      const canvas2 = this.doc.createElement("canvas");
      canvas2.width = width;
      canvas2.height = height;
      paint(canvas2.getContext("2d"));
      const tile2 = { canvas: canvas2, x: 0, y: 0, width, height };
      this.tiles.set(key, tile2);
      return tile2;
    }
    if (this.shelfX + width > PAGE) {
      this.shelfX = 0;
      this.shelfY += this.shelfHeight + 1;
      this.shelfHeight = 0;
    }
    if (!this.pages.length || this.shelfY + height > PAGE) this.newPage();
    const canvas = this.pages[this.pages.length - 1];
    const tile = { canvas, x: this.shelfX, y: this.shelfY, width, height };
    const ctx = canvas.getContext("2d");
    ctx.save();
    ctx.translate(tile.x, tile.y);
    ctx.beginPath();
    ctx.rect(0, 0, width, height);
    ctx.clip();
    paint(ctx);
    ctx.restore();
    this.shelfX += width + 1;
    this.shelfHeight = Math.max(this.shelfHeight, height);
    this.tiles.set(key, tile);
    return tile;
  }
  newPage() {
    if (this.pages.length >= MAX_PAGES) {
      this.pages = [];
      this.tiles.clear();
    }
    const canvas = this.doc.createElement("canvas");
    canvas.width = PAGE;
    canvas.height = PAGE;
    this.pages.push(canvas);
    this.shelfX = 0;
    this.shelfY = 0;
    this.shelfHeight = 0;
  }
};
var atlases = /* @__PURE__ */ new WeakMap();
function atlasFor(doc) {
  let atlas = atlases.get(doc);
  if (!atlas) {
    atlas = new Atlas(doc);
    atlases.set(doc, atlas);
  }
  return atlas;
}

// src/player/measure.ts
function widthTiers(alphabet, single) {
  if (alphabet.length === 0) return [];
  const sorted = [...alphabet].sort((a, b) => a - b);
  if (single) {
    return [{ limit: Infinity, width: Math.ceil(sorted[sorted.length - 1]) }];
  }
  const median = sorted[Math.floor(sorted.length / 2)];
  const narrowLimit = median * 0.75;
  const wideLimit = median * 1.25;
  let narrow = 0;
  let regular = 0;
  let wide = 0;
  for (const width of sorted) {
    if (width <= narrowLimit) narrow = Math.max(narrow, width);
    else if (width < wideLimit) regular = Math.max(regular, width);
    else wide = Math.max(wide, width);
  }
  const tiers = [];
  if (narrow > 0) tiers.push({ limit: narrowLimit, width: Math.ceil(narrow) });
  if (regular > 0) tiers.push({ limit: wideLimit, width: Math.ceil(regular) });
  if (wide > 0) tiers.push({ limit: Infinity, width: Math.ceil(wide) });
  return tiers;
}
function tierWidth(tiers, width) {
  for (const tier of tiers) {
    if (width <= tier.limit) return Math.max(tier.width, Math.ceil(width));
  }
  return Math.ceil(width);
}
function cellWidths(own, mode, kerning, alphabet) {
  let widths;
  if (mode === "tiered" || mode === "uniform") {
    const letters = mode === "uniform" ? [...alphabet(), ...own] : [...alphabet()];
    const tiers = widthTiers(letters, mode === "uniform");
    widths = own.map((w) => tierWidth(tiers, w));
  } else {
    widths = own.map((w, i) => Math.max(0, w + kerning(i)));
  }
  return {
    cellWidths: widths,
    centred: mode !== "natural",
    total: widths.reduce((a, b) => a + b, 0)
  };
}
function visibleCount(widths, glyphs, available, ellipsis) {
  const total = widths.reduce((a, b) => a + b, 0);
  if (!(available > 0) || total <= available + 0.5) return -1;
  let fit = 0;
  let used = 0;
  while (fit < widths.length && used + widths[fit] + ellipsis <= available + 0.5) {
    used += widths[fit];
    fit++;
  }
  while (fit > 0 && glyphs[fit - 1] === " ") fit--;
  return fit < glyphs.length ? fit : -1;
}
var DIGIT = /^\p{Nd}$/u;
function isDigit(glyph) {
  return DIGIT.test(glyph);
}

// src/player/options.ts
var DEFAULT_CELL_WIDTH = {
  flip: "tiered",
  reel: "natural",
  roll: "natural",
  scramble: "tiered"
};
var ON_TEXT = "on-text";
function resolveCellWidth(transition, requested) {
  if (requested === ON_TEXT) return "text";
  const fallback = DEFAULT_CELL_WIDTH[transition ?? "reel"] ?? "natural";
  if (requested === "uniform") return "uniform";
  if (requested === "natural" && fallback === "natural") return "natural";
  return fallback;
}
var DEFAULT_LOADING_LENGTH = 6;
function ownWords(o) {
  return o.loading && o.loadingWords?.length ? o.loadingWords : null;
}
function planKey(o, shown) {
  const random = (o.loading ?? false) && !ownWords(o);
  return JSON.stringify([
    shown,
    random,
    random ? o.loadingLength : void 0,
    random ? o.loadingWordMs : void 0,
    o.contentKey,
    o.transition,
    o.duration,
    o.stagger,
    o.maxTotalStagger,
    o.staggerOrder,
    o.direction,
    o.alphabet,
    o.seed
  ]);
}
var AS_GIVEN = { apply: (text) => text, capitals: false };
function makePlan(board, o, shown, now2, firstShow, { apply, capitals } = AS_GIVEN) {
  if (o.loading && !ownWords(o)) {
    return loadingPlan(
      o.loadingLength ?? (splitGlyphs(o.text).length || DEFAULT_LOADING_LENGTH),
      o.seed ?? 1,
      {
        now: now2,
        alphabet: o.alphabet,
        text: apply(o.text),
        capitals,
        wordMs: o.loadingWordMs,
        transition: o.transition,
        exactLength: typeof o.loadingLength === "number"
      }
    );
  }
  return planTransition(board, {
    text: apply(shown),
    now: now2,
    transition: o.transition,
    duration: o.duration,
    stagger: o.stagger,
    maxTotalStagger: o.maxTotalStagger,
    staggerOrder: o.staggerOrder,
    direction: o.direction,
    alphabet: o.alphabet,
    seed: o.seed,
    startingText: firstShow && o.startingText !== void 0 ? apply(o.startingText) : void 0,
    instant: firstShow && o.animateOnMount === false && o.startingText === void 0
  });
}

// src/player/timeline.ts
var MASK_FADE = 0.16;
var MASK_RAMP = 6;
var MASK_LEVELS = 32;
var WIDTH_WINDOW = 1.15;
var FLIP_PERSPECTIVE = 220;
var FLAP_FOLD = -1;
var SCRAMBLE_DIM = 0.55;
var SCRAMBLE_MAX_STEPS = 2e3;
var DEFAULT_STEP_MS = 55;
var ELLIPSIS = "\u2026";
function rendererFor(transition) {
  if (transition === "scramble") return "scramble";
  if (transition === "flip") return "flip";
  return "drum";
}
var clamp01 = (x) => Math.min(1, Math.max(0, x));
function easeValue(easing, x) {
  return ease[easing](clamp01(x));
}
function easeInverse(easing, p) {
  const q = clamp01(p);
  switch (easing) {
    case "out":
      return 1 - Math.cbrt(1 - q);
    case "inOut":
      return q < 0.5 ? Math.cbrt(q / 4) : 1 - Math.cbrt(2 * (1 - q)) / 2;
    case "linear":
      return q;
  }
}
function glyphOf(cell, index) {
  return cell.path[index] ?? "";
}
function progress(cell, t) {
  const steps = cell.land;
  if (steps <= 0 || cell.durationMs <= 0) return steps;
  if (t <= cell.delayMs) return 0;
  const x = (t - cell.delayMs) / cell.durationMs;
  return x >= 1 ? steps : steps * easeValue(cell.easing, x);
}
function truncatePlan(plan, count, glyph) {
  if (count <= 0 || count >= plan.cells.length) return plan;
  const cells = plan.cells.slice(0, count);
  const last = cells[count - 1];
  const path = [...last.path];
  path[last.land] = glyph;
  cells[count - 1] = { ...last, to: glyph, path };
  return { ...plan, cells };
}
function playWindow(plan, reduceMotion) {
  if (reduceMotion) return 0;
  let window = plan.totalMs;
  if (window > 0 && !plan.loop) {
    for (const cell of plan.cells) {
      window = Math.max(window, cell.delayMs + cell.durationMs * WIDTH_WINDOW);
    }
  }
  return window;
}
function isMoving(cell, window) {
  return window > 0 && cell.land > 0 && cell.durationMs > 0;
}
function presented(width) {
  return {
    width,
    glyphYs: /* @__PURE__ */ new Map(),
    topAngle: NaN,
    bottomAngle: NaN,
    dimmed: false
  };
}
function drumLayers(cell, t, h, resume) {
  const steps = cell.land;
  const s = progress(cell, t);
  const k = Math.min(Math.floor(s), steps - 1);
  const blend = k === 0 ? resume * (1 - Math.min(1, s)) : 0;
  const layer = (isA) => {
    const even = k % 2 === 0;
    const glyph = isA === even ? k : k + 1;
    return { glyph, y: cell.dir * (glyph - s) * h + blend };
  };
  return [layer(true), layer(false)];
}
function resumeOffset(cell, previous, h) {
  const y = previous?.glyphYs.get(glyphOf(cell, 0));
  return y !== void 0 && Math.abs(y) < h ? y : 0;
}
function drumMask(layers, h) {
  const rest = Math.min(...layers.map((l) => Math.abs(l.y))) / h;
  return Math.min(1, rest * MASK_RAMP);
}
function flickerOf(cell, index) {
  const to = glyphOf(cell, cell.land);
  if (to === "" || cell.land === 0 || cell.durationMs <= 0) return [];
  const letters = cell.letters ? splitGlyphs(cell.letters) : [to];
  const stepMs = cell.stepMs ?? DEFAULT_STEP_MS;
  const steps = Math.min(
    SCRAMBLE_MAX_STEPS,
    Math.ceil((cell.delayMs + cell.durationMs) / stepMs) + 1
  );
  let state = (2654435769 ^ Math.imul(index + 1, 2246822507)) >>> 0;
  const out = [];
  for (let i = 0; i < steps; i++) {
    state = Math.imul(state, 1664525) + 1013904223 >>> 0;
    out.push(letters[(state >>> 8) % letters.length]);
  }
  return out;
}
function scrambleFrame(cell, t, flicker, previous) {
  const from = glyphOf(cell, 0);
  const to = glyphOf(cell, cell.land);
  const lock = cell.delayMs + cell.durationMs;
  if (to === "") {
    const alpha = t <= cell.delayMs ? 1 : Math.max(0, 1 - (t - cell.delayMs) / (lock - cell.delayMs));
    return t < lock ? { glyph: from, alpha } : null;
  }
  const start = previous?.dimmed ? 0 : cell.delayMs;
  if (t >= lock) return { glyph: to, alpha: 1 };
  if (t < start) return { glyph: from, alpha: 1 };
  const step = Math.floor((t - start) / (cell.stepMs ?? DEFAULT_STEP_MS));
  return { glyph: flicker[step] ?? to, alpha: SCRAMBLE_DIM };
}
function isFlickering(cell, t, previous) {
  const start = previous?.dimmed ? 0 : cell.delayMs;
  return t >= start && t < cell.delayMs + cell.durationMs;
}
var pose = (top, bottom, flapTop, flapTopAngle, flapTopVisible, flapBottom, flapBottomAngle, flapBottomVisible) => ({
  top,
  bottom,
  flapTop,
  flapTopAngle,
  flapTopVisible,
  flapBottom,
  flapBottomAngle,
  flapBottomVisible
});
function flipPose(cell, t, previous) {
  const steps = cell.land;
  const folded = FLAP_FOLD * Math.PI / 2;
  const raised = -FLAP_FOLD * Math.PI / 2;
  const path0 = glyphOf(cell, 0);
  const resumeTop = previous !== void 0 && !Number.isNaN(previous.topAngle) && previous.topGlyph === path0 && previous.topAngle * FLAP_FOLD > 0 && Math.abs(previous.topAngle) < Math.PI / 2;
  const resumeBottom = previous !== void 0 && !resumeTop && !Number.isNaN(previous.bottomAngle) && previous.bottomGlyph === path0 && previous.bottomAngle * FLAP_FOLD < 0 && Math.abs(previous.bottomAngle) < Math.PI / 2;
  const edge = (k2) => cell.delayMs + cell.durationMs * easeInverse(cell.easing, k2 / steps);
  if (t < edge(0)) {
    return pose(
      resumeTop ? 1 : 0,
      0,
      0,
      resumeTop ? previous.topAngle : 0,
      resumeTop,
      0,
      resumeBottom ? previous.bottomAngle : raised,
      resumeBottom
    );
  }
  if (t >= cell.delayMs + cell.durationMs) {
    return pose(steps, steps, 0, 0, false, 0, 0, false);
  }
  let k = 0;
  while (k < steps - 1 && t >= edge(k + 1)) k++;
  const from = edge(k);
  const to = edge(k + 1);
  const mid = (from + to) / 2;
  const topStart = k === 0 && resumeTop ? previous.topAngle : 0;
  if (t < mid) {
    const f2 = (t - from) / (mid - from);
    if (k === 0 && resumeBottom) {
      const a = previous.bottomAngle;
      return pose(
        k + 1,
        k,
        k,
        topStart + (folded - topStart) * f2,
        true,
        0,
        a + (0 - a) * f2,
        true
      );
    }
    return pose(
      k + 1,
      k,
      k,
      topStart + (folded - topStart) * f2,
      true,
      k + 1,
      raised,
      false
    );
  }
  const f = (t - mid) / (to - mid);
  return pose(k + 1, k, k, 0, false, k + 1, raised + (0 - raised) * f, true);
}
function projectRow(y, h, angle, distance) {
  const hinge = h / 2;
  const r = y - hinge;
  const ry = hinge + r * Math.cos(angle);
  const z = r * Math.sin(angle);
  const scale = distance / (distance - z);
  const cy = h / 2;
  return { y: cy + (ry - cy) * scale, scale };
}
function widthAt(w, i, t) {
  const cell = w.plan.cells[i];
  const start = w.startWidths[i] ?? 0;
  const target = w.targetWidths[i] ?? 0;
  if (w.plan.loop && w.loopWidth) {
    const s = progress(cell, t);
    const k = Math.min(Math.floor(s), cell.path.length - 1);
    const here = w.loopWidth(glyphOf(cell, k), i);
    if (k + 1 >= cell.path.length || s >= cell.land) return here;
    const next = w.loopWidth(glyphOf(cell, k + 1), i);
    return here + (next - here) * easeValue("inOut", s - k);
  }
  if (w.steady && cell.durationMs > 0) {
    const part = cell.durationMs / 6;
    const from = cell.delayMs + (target > 0 ? 0 : cell.durationMs - part);
    const p = easeValue("inOut", Math.min(1, Math.max(0, (t - from) / part)));
    return start + (target - start) * p;
  }
  const span = cell.durationMs * WIDTH_WINDOW;
  if (t < cell.delayMs) return start;
  if (span <= 0 || t >= cell.delayMs + span) return target;
  return start + (target - start) * easeValue("inOut", (t - cell.delayMs) / span);
}

// src/player/board.ts
var FLAP_STRIP_PX = 6;
var FLAP_STRIPS_MAX = 16;
var BLEED = 0.3;
var LONG = 2e3;
var MAX_CANVAS = 16384;
var now = () => typeof performance !== "undefined" ? performance.now() : Date.now();
var advanceCaches = /* @__PURE__ */ new Map();
var alphabetCaches = /* @__PURE__ */ new Map();
var CACHE_LIMIT = 256;
function cached(cache, key, make) {
  let value = cache.get(key);
  if (value === void 0) {
    if (cache.size >= CACHE_LIMIT) cache.clear();
    value = make();
    cache.set(key, value);
  }
  return value;
}
function isOpaque(color) {
  if (color === "transparent") return false;
  const rgba = /^rgba\((?:[^,]+,){3}\s*([\d.]+)\s*\)$/.exec(color);
  return !rgba || Number(rgba[1]) >= 1;
}
function canvasFont(ctx, styleWeightSize, family) {
  for (const candidate of [
    `${styleWeightSize} ${family}`,
    `${styleWeightSize} ${family.replace(/-webkit-standard|-apple-system-body/g, "serif")}`,
    `${styleWeightSize} serif`
  ]) {
    ctx.font = "1px serif";
    ctx.font = candidate;
    if (ctx.font !== "1px serif") return candidate;
  }
  return `${styleWeightSize} serif`;
}
function langOf(element) {
  let at = element;
  while (at) {
    const holder = at.closest("[lang]");
    if (holder) return holder.getAttribute("lang") ?? "";
    const root = at.getRootNode();
    at = "host" in root ? root.host : null;
  }
  return "";
}
var capitalizing = null;
function howItCapitalizes(doc) {
  if (capitalizing) return capitalizing;
  const probe = doc.createElement("span");
  probe.lang = "tr";
  probe.textContent = "a i.i";
  Object.assign(probe.style, {
    position: "fixed",
    opacity: "0",
    textTransform: "capitalize"
  });
  doc.documentElement.append(probe);
  const seen = probe.innerText;
  probe.remove();
  capitalizing = {
    afterDot: !seen.endsWith("i"),
    inLanguage: seen.includes("\u0130")
  };
  return capitalizing;
}
function letterCase(transform, lang, doc) {
  const inLanguage = (text, to) => {
    try {
      if (lang) return text[`toLocale${to}Case`](lang);
    } catch {
    }
    return text[`to${to}Case`]();
  };
  if (transform.includes("uppercase")) return (t) => inLanguage(t, "Upper");
  if (transform.includes("lowercase")) return (t) => inLanguage(t, "Lower");
  if (transform.includes("capitalize")) {
    const how = howItCapitalizes(doc);
    return (t) => capitalize(t, {
      afterDot: how.afterDot,
      upper: how.inLanguage ? (ch) => inLanguage(ch, "Upper") : void 0
    });
  }
  return (t) => t;
}
function zeroOf(digit) {
  const cp = digit.codePointAt(0);
  let start = cp;
  while (start > cp - 60 && isDigit(String.fromCodePoint(start - 1))) start--;
  return start + 10 * Math.floor((cp - start) / 10);
}
var SplitflapBoard = class {
  host;
  canvas;
  ctx;
  label;
  strut;
  resizeObserver;
  motionQuery;
  /** Matches while the screen keeps its pixel density. */
  densityQuery = null;
  options;
  board = createBoard();
  plannedKey = null;
  plannedContentKey;
  style = null;
  cellWidth = "natural";
  /** The letters drawn for `shown`: in the case the CSS asks for. Events and the label keep the text. */
  drawn = "";
  plannedDrawn = "";
  textGlyphs = [];
  measured = { cellWidths: [], centred: false, total: 0 };
  measuredKey = "";
  visible = -1;
  /** Width the host's container allows, or Infinity while the whole text fits. */
  available = Infinity;
  requestedWidth = -1;
  asked = "";
  maxWidth = "100%";
  observedHeight = -1;
  /** The host has no computed style yet (it is outside the document): shown once it has one. */
  waiting = false;
  resizeFrame = 0;
  dpr = 1;
  /** Transition of the last plan: the settled look of `flip` (tiles) outlives its plan. */
  styleTransition = "roll";
  /** Where each cell settled last, so the next plan widens or narrows it from there. */
  modelWidths = [];
  playback = null;
  inFlightText = null;
  /** Loading words start over in a new font or room: nothing began or ended for the app. */
  restarting = false;
  /** What moves is a loading word of the app's own: it sends no events. */
  inFlightSilent = false;
  /** The app's own loading words, while they show; `word` counts through them. */
  words = null;
  word = 0;
  wordTimer;
  wordMs = 0;
  generation = 0;
  frame = 0;
  destroyed = false;
  /** No 2D canvas (jsdom, happy-dom): the host just shows the text, so tests of an app run. */
  plain;
  constructor(host, options) {
    this.host = host;
    this.options = options;
    const doc = host.ownerDocument;
    this.canvas = doc.createElement("canvas");
    let context = null;
    try {
      context = this.canvas.getContext("2d");
    } catch {
    }
    this.plain = context === null;
    this.ctx = context;
    this.strut = doc.createElement("span");
    this.strut.setAttribute("aria-hidden", "true");
    this.strut.textContent = "\u200B";
    this.canvas.setAttribute("aria-hidden", "true");
    Object.assign(this.canvas.style, {
      position: "absolute",
      pointerEvents: "none"
    });
    this.label = doc.createElement("span");
    Object.assign(this.label.style, {
      position: "absolute",
      width: "1px",
      height: "1px",
      overflow: "hidden",
      clipPath: "inset(50%)",
      whiteSpace: "nowrap"
    });
    if (this.plain) {
      this.resizeObserver = null;
      this.motionQuery = null;
      this.update(options);
      return;
    }
    host.replaceChildren(this.strut, this.canvas, this.label);
    Object.assign(host.style, {
      display: "inline-block",
      maxWidth: "100%",
      whiteSpace: "nowrap",
      verticalAlign: "baseline"
    });
    const view = doc.defaultView;
    this.resizeObserver = typeof ResizeObserver === "undefined" ? null : (
      // A resize can redraw the board and so resize it again: done in the callback, the browser
      // reports a loop. The next frame sees the settled size.
      new ResizeObserver(() => {
        if (this.resizeFrame) return;
        this.resizeFrame = requestAnimationFrame(() => {
          this.resizeFrame = 0;
          this.onResize();
        });
      })
    );
    this.resizeObserver?.observe(host);
    this.motionQuery = view?.matchMedia?.("(prefers-reduced-motion: reduce)") ?? null;
    this.watchDensity();
    doc.fonts?.addEventListener("loadingdone", this.onFonts);
    if (doc.fonts && doc.fonts.status !== "loaded") {
      doc.fonts.ready.then(this.onFonts, () => {
      });
    }
    if (doc.readyState !== "complete") {
      view?.addEventListener("load", this.onFonts, { once: true });
    }
    this.update(options);
  }
  /** Applies new options: a new text plans a transition from what is on screen. */
  update(options) {
    if (this.destroyed) return;
    this.options = options;
    if (this.plain) {
      if (this.host.textContent !== options.text) {
        this.host.textContent = options.text;
        this.finishInstantly(options.text);
      }
      return;
    }
    this.label.textContent = options.text;
    this.updateWords();
    this.show();
  }
  /** The text, or the loading word in its place. */
  get shown() {
    return this.words ? this.words[this.word % this.words.length] : this.options.text;
  }
  updateWords() {
    const words = ownWords(this.options);
    if (words && !this.words) this.word = 0;
    this.words = words;
    const ms = words && words.length > 1 ? this.options.loadingWordMs ?? LOADING_OWN_WORD_MS : 0;
    if (ms === this.wordMs) return;
    this.wordMs = ms;
    clearInterval(this.wordTimer);
    if (ms > 0) {
      this.wordTimer = setInterval(() => {
        this.word++;
        this.show();
      }, ms);
    }
  }
  /** Plans and plays what `shown` turned into, if anything changed. */
  show() {
    const { options, shown } = this;
    const restyled = this.readStyle();
    this.waiting = restyled === null;
    if (this.waiting) return;
    this.cellWidth = resolveCellWidth(options.transition, options.cellWidth);
    const remeasured = this.remeasure();
    if (remeasured && this.measured.total > LONG) {
      this.requestWidth(this.measured.total);
      this.readRoom();
      this.visible = this.visibleGlyphCount();
    }
    const key = planKey(options, shown);
    if (key !== this.plannedKey) {
      const firstShow = this.plannedKey === null || this.plannedContentKey !== options.contentKey;
      this.plannedKey = key;
      this.plannedDrawn = this.drawn;
      this.plannedContentKey = options.contentKey;
      const startMs = this.now();
      const result = makePlan(
        this.board,
        options,
        shown,
        startMs,
        firstShow,
        this.letterCase()
      );
      this.board = result.board;
      this.styleTransition = result.plan.transition;
      if (result.plan.v > 1 || !result.plan.loop && result.plan.cells.length < this.textGlyphs.length) {
        this.showTextInstantly(true);
      } else {
        this.playPlan(result.plan, startMs);
      }
    } else if (restyled || remeasured) {
      this.restyled();
    }
  }
  /** Re-reads the host's CSS: call after a class or font change the board cannot observe. */
  refresh() {
    if (this.destroyed || this.plain) return;
    if (this.waiting) {
      this.show();
      return;
    }
    const restyled = this.readStyle();
    if (restyled === null) return;
    if (this.remeasure() || restyled) this.restyled();
  }
  destroy() {
    if (this.destroyed) return;
    this.destroyed = true;
    clearInterval(this.wordTimer);
    this.stopFrames();
    this.interruptIfInFlight();
    this.resizeObserver?.disconnect();
    this.densityQuery?.removeEventListener("change", this.onDensity);
    if (this.resizeFrame) cancelAnimationFrame(this.resizeFrame);
    this.host.ownerDocument.fonts?.removeEventListener(
      "loadingdone",
      this.onFonts
    );
    this.host.ownerDocument.defaultView?.removeEventListener(
      "load",
      this.onFonts
    );
    this.host.replaceChildren(this.options.text);
    this.host.style.width = "";
  }
  now() {
    return (this.options.clock ?? now)();
  }
  onFonts = () => this.refresh();
  /** The page was zoomed, or the window moved to another screen: the letters are drawn anew. */
  onDensity = () => {
    this.watchDensity();
    if (!this.playback) this.render();
  };
  watchDensity() {
    const view = this.host.ownerDocument.defaultView;
    this.densityQuery?.removeEventListener("change", this.onDensity);
    this.densityQuery = view?.matchMedia?.(`(resolution: ${view.devicePixelRatio}dppx)`) ?? null;
    this.densityQuery?.addEventListener("change", this.onDensity);
  }
  // Style and measurement
  /** Whether the style changed; null when there is none to read, as outside the document. */
  readStyle() {
    const view = this.host.ownerDocument.defaultView;
    if (!view) return null;
    const cs = view.getComputedStyle(this.host);
    if (!cs.fontSize) return null;
    if (cs.position === "static") this.host.style.position = "relative";
    const asked = `${cs.fontVariantNumeric} ${cs.fontFeatureSettings}`;
    const features = asked !== "normal normal" && this.host.getClientRects().length > 0 ? asked : "";
    const own = features ? "" : "normal";
    this.canvas.style.fontVariantNumeric = own;
    this.canvas.style.fontFeatureSettings = own;
    const font = canvasFont(
      this.ctx,
      `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize}`,
      cs.fontFamily
    );
    const letterSpacing = cs.letterSpacing === "normal" ? "0px" : cs.letterSpacing;
    const tabular = this.options.tabularDigits ?? !cs.fontVariantNumeric.includes("proportional-nums");
    const ctx = this.ctx;
    ctx.letterSpacing = letterSpacing;
    this.appliedFont = "";
    const metrics = ctx.measureText("H");
    const size = parseFloat(cs.fontSize);
    const fontAscent = metrics.fontBoundingBoxAscent ?? size * 0.9;
    const fontDescent = metrics.fontBoundingBoxDescent ?? size * 0.25;
    const contentHeight = fontAscent + fontDescent;
    const lineHeight = cs.lineHeight === "normal" ? Math.ceil(contentHeight) : parseFloat(cs.lineHeight);
    const ascent = (lineHeight - contentHeight) / 2 + fontAscent;
    const key = `${font}\0${letterSpacing}\0${tabular}\0${features}`;
    const left = parseFloat(cs.paddingLeft) || 0;
    const top = parseFloat(cs.paddingTop) || 0;
    const sides = left + (parseFloat(cs.paddingRight) || 0) + (parseFloat(cs.borderLeftWidth) || 0) + (parseFloat(cs.borderRightWidth) || 0);
    const borderBox = cs.boxSizing === "border-box";
    const maxWidth = borderBox || sides === 0 ? "100%" : `calc(100% - ${sides}px)`;
    if (maxWidth !== this.maxWidth) this.host.style.maxWidth = maxWidth;
    this.maxWidth = maxWidth;
    const next = {
      font,
      color: cs.color,
      letterSpacing,
      tabular,
      features,
      lineHeight,
      ascent,
      left,
      top,
      inset: borderBox ? sides : 0,
      transform: cs.textTransform,
      lang: cs.textTransform === "none" ? "" : langOf(this.host),
      key
    };
    const previous = this.style;
    this.style = next;
    return previous === null || previous.key !== key || previous.color !== next.color || previous.lineHeight !== lineHeight || previous.left !== left || previous.top !== top || previous.inset !== next.inset || previous.transform !== next.transform || previous.lang !== next.lang;
  }
  /** The style key the canvas context holds now; a resize of the canvas resets the context. */
  appliedFont = "";
  masks = /* @__PURE__ */ new Map();
  applyFont() {
    const s = this.style;
    if (this.appliedFont === s.key) return;
    this.ctx.font = s.font;
    this.ctx.letterSpacing = s.letterSpacing;
    this.appliedFont = s.key;
  }
  /** A glyph's own advance in the board's font, as the page sets it. */
  advance(glyph) {
    if (glyph === "") return 0;
    if (!this.style.features) return this.paintedAdvance(glyph);
    const cache = cached(advanceCaches, this.style.key, () => /* @__PURE__ */ new Map());
    let width = cache.get(glyph);
    if (width === void 0) {
      width = this.pageAdvance(glyph);
      if (Number.isNaN(width)) return this.paintedAdvance(glyph);
      cache.set(glyph, width);
    }
    return width;
  }
  /** The advance of a glyph as the canvas paints it. */
  paintedAdvance(glyph) {
    const key = `canvas\0${this.style.key}`;
    const cache = cached(advanceCaches, key, () => /* @__PURE__ */ new Map());
    let width = cache.get(glyph);
    if (width === void 0) {
      this.applyFont();
      width = this.ctx.measureText(glyph).width;
      cache.set(glyph, width);
    }
    return width;
  }
  /** A feature may widen any glyph, as `tabular-nums` does Inter's hyphen. */
  pageAdvance(text) {
    const doc = this.host.ownerDocument;
    const probe = doc.createElement("span");
    probe.textContent = text;
    Object.assign(probe.style, {
      position: "absolute",
      visibility: "hidden",
      whiteSpace: "pre",
      textTransform: "none"
    });
    this.strut.append(probe);
    const width = parseFloat(doc.defaultView.getComputedStyle(probe).width);
    probe.remove();
    return width;
  }
  /** The advance a glyph takes in a line: with tabular digits, every digit as wide as the widest. */
  glyphWidth(glyph) {
    if (this.style.tabular && isDigit(glyph)) {
      const zero = zeroOf(glyph);
      let widest = 0;
      for (let d = 0; d < 10; d++) {
        widest = Math.max(widest, this.advance(String.fromCodePoint(zero + d)));
      }
      return widest;
    }
    return this.advance(glyph);
  }
  /** How much closer (negative) or further apart the font sets two glyphs than their advances say. */
  kerning(glyph, next) {
    if (!next || this.style.tabular && (isDigit(glyph) || isDigit(next))) {
      return 0;
    }
    return this.advance(glyph + next) - this.advance(glyph) - this.advance(next);
  }
  /** `tiered` and `uniform`: cells with room to spare. */
  get steady() {
    return this.cellWidth === "tiered" || this.cellWidth === "uniform";
  }
  get onText() {
    return this.cellWidth === "text";
  }
  /**
   * The room a settled glyph is drawn in: its own width where cells are as tight as the text — a
   * kerned «T» reaches over the «o» after it.
   */
  drawnWidth(glyph, cell) {
    return this.steady ? cell : this.glyphWidth(glyph);
  }
  alphabetWidths(text) {
    const letters = widthGlyphs(text);
    return cached(
      alphabetCaches,
      `${letters}\0${this.style.key}`,
      () => splitGlyphs(letters).map((g) => this.glyphWidth(g))
    );
  }
  letterCase() {
    const { transform, lang } = this.style;
    return {
      apply: letterCase(transform, lang, this.host.ownerDocument),
      capitals: transform.includes("uppercase")
    };
  }
  remeasure() {
    const text = this.letterCase().apply(this.shown);
    const key = `${text}\0${this.cellWidth}\0${this.style.key}`;
    if (key === this.measuredKey) return false;
    this.measuredKey = key;
    this.drawn = text;
    this.textGlyphs = splitGlyphs(text);
    this.measured = cellWidths(
      this.textGlyphs.map((g) => this.glyphWidth(g)),
      this.cellWidth,
      (i) => this.kerning(this.textGlyphs[i], this.textGlyphs[i + 1]),
      () => this.alphabetWidths(text)
    );
    this.visible = this.visibleGlyphCount();
    return true;
  }
  visibleGlyphCount() {
    return visibleCount(
      this.measured.cellWidths,
      this.textGlyphs,
      this.available,
      this.advance(ELLIPSIS)
    );
  }
  onResize() {
    if (this.destroyed) return;
    if (this.waiting) this.show();
    if (this.destroyed || this.waiting) return;
    const height = this.host.offsetHeight;
    if (height !== this.observedHeight) {
      this.observedHeight = height;
      this.refresh();
      if (this.destroyed) return;
    }
    if (!this.host.getClientRects().length) return;
    this.readRoom();
    const visible = this.visibleGlyphCount();
    if (visible !== this.visible) {
      this.visible = visible;
      this.restyled();
    }
  }
  /** How much of the text the container has room for, once the host has asked for its width. */
  readRoom() {
    const view = this.host.ownerDocument.defaultView;
    const used = view ? parseFloat(view.getComputedStyle(this.host).width) : NaN;
    const width = used - this.style.inset;
    if (width < this.requestedWidth - 0.5) this.available = Math.max(0, width);
    else if (this.requestedWidth >= this.measured.total - 0.5)
      this.available = Infinity;
  }
  /** A new font, size or room: settled text shows at once, loading words start over. */
  restyled() {
    if (this.options.loading && !this.words) {
      const startMs = this.now();
      const result = makePlan(
        this.board,
        this.options,
        this.shown,
        startMs,
        false,
        this.letterCase()
      );
      this.board = result.board;
      this.restarting = true;
      this.playPlan(result.plan, startMs);
      this.restarting = false;
    } else {
      const landed = this.inFlightText !== null;
      if (this.plannedDrawn !== this.drawn) {
        this.plannedDrawn = this.drawn;
        this.board = planTransition(this.board, {
          text: this.drawn,
          now: this.now(),
          instant: true
        }).board;
      }
      this.inFlightText = null;
      this.showTextInstantly(landed);
    }
  }
  // Settled layout
  /** What the board shows at rest: the text, or the part that fits and «…». */
  settledGlyphs() {
    return this.visible >= 0 ? [...this.textGlyphs.slice(0, this.visible), ELLIPSIS] : this.textGlyphs;
  }
  /** Left edges of the settled glyphs plus the right edge of the last. */
  settledEdges(glyphs) {
    const edges = new Array(glyphs.length + 1).fill(0);
    for (let i = 0; i < glyphs.length; i++) {
      const own = this.visible >= 0 && i === this.visible ? this.advance(ELLIPSIS) : this.textGlyphWidth(glyphs[i], i);
      edges[i + 1] = edges[i] + own;
    }
    return edges;
  }
  /** The measured width when the glyph is the text's own at that place; its advance otherwise. */
  textGlyphWidth(glyph, index) {
    if (glyph === "") return 0;
    if (this.textGlyphs[index] === glyph && index < this.measured.cellWidths.length) {
      return this.measured.cellWidths[index];
    }
    return this.glyphWidth(glyph);
  }
  // Playback
  reduceMotion() {
    const setting = this.options.reduceMotion ?? "system";
    if (setting === "always") return true;
    if (setting === "never") return false;
    return this.motionQuery?.matches ?? false;
  }
  /** The final text with no motion: Reduce Motion, an unreadable plan, or a new font or size. */
  showTextInstantly(notify) {
    if (!this.takeOver()) return;
    this.stopFrames();
    this.playback = null;
    const settled = this.settledGlyphs();
    const edges = this.settledEdges(settled);
    this.modelWidths = settled.map((_, i) => edges[i + 1] - edges[i]);
    this.render();
    if (notify) this.finishInstantly(this.shown);
  }
  playPlan(full, startMs) {
    const renderer = rendererFor(full.transition);
    const previous = this.playback;
    const captured = previous && this.inFlightText !== null && !full.fresh ? this.capturePresented(previous, renderer, startMs) : [];
    if (!this.takeOver()) return;
    this.generation++;
    const plan = this.visible >= 0 ? truncatePlan(full, this.visible + 1, ELLIPSIS) : full;
    const settled = this.settledGlyphs();
    const edges = this.settledEdges(settled);
    const window = playWindow(plan, this.reduceMotion());
    const settledWidth = (glyph, i) => settled[i] === glyph ? edges[i + 1] - edges[i] : glyph === "" ? 0 : this.glyphWidth(glyph);
    const targetWidths = plan.cells.map(
      (cell, i) => settledWidth(glyphOf(cell, cell.land), i)
    );
    const startWidths = this.onText ? targetWidths : full.fresh ? this.freshWidths(plan, targetWidths) : plan.cells.map(
      (_, i) => captured[i]?.width ?? this.modelWidths[i] ?? 0
    );
    let loopWidth;
    if (plan.loop) {
      const words = plan.cells.flatMap((c) => c.path).join("");
      const tiers = this.measured.centred ? widthTiers(this.alphabetWidths(words), this.cellWidth === "uniform") : null;
      loopWidth = (glyph) => {
        if (glyph === "") return 0;
        const own = this.glyphWidth(glyph);
        return tiers ? tierWidth(tiers, own) : own;
      };
    }
    this.stopFrames();
    this.modelWidths = targetWidths;
    const surface = renderer === "flip" || rendererFor(this.styleTransition) === "flip" ? this.surfaceColor() : "";
    const next = {
      plan,
      startWidths,
      targetWidths,
      steady: this.steady,
      overhangs: plan.cells.map((cell, i) => {
        const glyph = glyphOf(cell, cell.land);
        return this.drawnWidth(glyph, targetWidths[i]) - targetWidths[i];
      }),
      loopWidth,
      text: this.shown,
      renderer,
      window,
      startMs,
      presented: plan.cells.map((_, i) => captured[i]),
      flicker: plan.cells.map(
        (cell, i) => renderer === "scramble" ? flickerOf(cell, i) : []
      ),
      surface
    };
    if (window > 0) {
      this.playback = next;
      this.inFlightText = next.text;
      this.inFlightSilent = this.words !== null;
      this.render();
      this.startFrames();
      this.emitStart(next.text);
    } else {
      this.playback = null;
      this.render();
      this.finishInstantly(next.text);
    }
  }
  /** Each cell as wide as the glyph it opens on: the starting text, as if it had been settled. */
  freshWidths(plan, targetWidths) {
    const tiers = this.measured.centred ? widthTiers(
      this.alphabetWidths(plan.cells.map((c) => c.from).join("")),
      this.cellWidth === "uniform"
    ) : null;
    return plan.cells.map((cell, i) => {
      if (cell.from === "") return 0;
      if (cell.from === cell.to) return targetWidths[i];
      const own = this.glyphWidth(cell.from);
      if (tiers) return tierWidth(tiers, own);
      return own + this.kerning(cell.from, plan.cells[i + 1]?.from);
    });
  }
  time(p, at) {
    const elapsed = Math.max(0, at - p.startMs);
    return p.plan.loop && p.window > 0 ? elapsed % p.window : Math.min(elapsed, p.window);
  }
  // Frames
  startFrames() {
    if (this.frame === 0 && typeof requestAnimationFrame !== "undefined") {
      this.frame = requestAnimationFrame(this.onFrame);
    }
  }
  stopFrames() {
    if (this.frame !== 0) {
      cancelAnimationFrame(this.frame);
      this.frame = 0;
    }
  }
  onFrame = () => {
    this.frame = 0;
    const current = this.playback;
    if (!current || this.destroyed) return;
    const elapsed = this.now() - current.startMs;
    if (current.plan.loop || elapsed < current.window) {
      this.render();
      this.frame = requestAnimationFrame(this.onFrame);
    } else {
      this.playback = null;
      this.render();
      if (this.inFlightText !== null) {
        this.inFlightText = null;
        if (!this.inFlightSilent) this.emitEnd(current.text, false);
      }
    }
  };
  // Events
  emitStart(text) {
    const handler = this.options.onTransitionStart;
    if (handler && !this.words && !this.restarting)
      queueMicrotask(() => handler({ text }));
  }
  emitEnd(text, interrupted) {
    this.options.onTransitionEnd?.({ text, interrupted });
  }
  finishInstantly(text) {
    const expected = ++this.generation;
    this.inFlightText = null;
    if (this.words) return;
    queueMicrotask(() => {
      if (this.generation === expected && !this.destroyed) {
        this.emitEnd(text, false);
      }
    });
  }
  /** Ends what plays; false when the app's handler destroyed the board or gave it a newer text. */
  takeOver() {
    const { generation } = this;
    this.interruptIfInFlight();
    return !this.destroyed && this.generation === generation;
  }
  interruptIfInFlight() {
    const text = this.inFlightText;
    if (text === null) return;
    this.inFlightText = null;
    if (!this.inFlightSilent && !this.restarting) this.emitEnd(text, true);
  }
  // Drawing
  /** The colour under the board: what a flap paints so the half it covers never shows through. */
  surfaceColor() {
    if (this.options.surfaceColor) return this.options.surfaceColor;
    const view = this.host.ownerDocument.defaultView;
    for (let el = this.host; el && view; el = el.parentElement) {
      const background = view.getComputedStyle(el).backgroundColor;
      if (isOpaque(background)) return background;
    }
    return "#fff";
  }
  render() {
    const style = this.style;
    if (!style || this.destroyed) return;
    const p = this.playback;
    const t = p ? this.time(p, this.now()) : 0;
    const h = style.lineHeight;
    let widths;
    let settled = null;
    let edges = null;
    if (p) {
      widths = p.plan.cells.map((_, i) => widthAt(p, i, t));
    } else {
      settled = this.settledGlyphs();
      edges = this.settledEdges(settled);
      widths = settled.map((_, i) => edges[i + 1] - edges[i]);
    }
    const content = widths.reduce((a, b) => a + b, 0);
    this.requestWidth(p ? content : Math.max(content, this.measured.total));
    this.resize(content, h);
    if (!(h > 0)) return;
    const ctx = this.ctx;
    const bleed = Math.ceil(h * BLEED);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    ctx.setTransform(
      this.dpr,
      0,
      0,
      this.dpr,
      bleed * this.dpr,
      bleed * this.dpr
    );
    this.applyFont();
    ctx.fillStyle = style.color;
    ctx.textBaseline = "alphabetic";
    if (!p) {
      const flip = rendererFor(this.styleTransition) === "flip";
      const surface = flip ? this.surfaceColor() : "";
      for (let i = 0; i < settled.length; i++) {
        if (flip) this.fillRect(edges[i], 0, widths[i], h, surface);
        const w = this.drawnWidth(settled[i], widths[i]);
        this.drawGlyph(settled[i], edges[i], 0, 1, w);
      }
      return;
    }
    let x = 0;
    for (let i = 0; i < p.plan.cells.length; i++) {
      const cell = p.plan.cells[i];
      const w = Math.max(0, widths[i] + p.overhangs[i]);
      if (!isMoving(cell, p.window) || t >= cell.delayMs + cell.durationMs && !p.plan.loop) {
        if (p.renderer === "flip" && !this.onText)
          this.fillRect(x, 0, w, h, p.surface);
        this.drawGlyph(glyphOf(cell, cell.land), x, 0, 1, w);
      } else {
        ctx.save();
        ctx.beginPath();
        ctx.rect(x, 0, w, h);
        ctx.clip();
        if (p.renderer === "drum")
          this.drawDrumCell(cell, x, w, t, h, p.presented[i]);
        else if (p.renderer === "scramble") {
          const frame = scrambleFrame(cell, t, p.flicker[i], p.presented[i]);
          if (frame) this.drawGlyph(frame.glyph, x, 0, frame.alpha, w);
        } else this.drawFlipCell(cell, x, w, t, h, p.surface, p.presented[i]);
        ctx.restore();
      }
      x += widths[i];
    }
  }
  requestWidth(content) {
    const width = content + this.style.inset;
    const css = `${width}px`;
    if (Math.abs(content - this.requestedWidth) > 0.01 || this.asked !== css) {
      this.requestedWidth = content;
      this.asked = css;
      this.host.style.width = css;
    }
  }
  /** Sizes the canvas to the content plus room for the flaps. */
  resize(content, h) {
    const bleed = Math.ceil(h * BLEED);
    const cssWidth = Math.ceil(content) + 2 * bleed;
    const dpr = Math.min(
      this.host.ownerDocument.defaultView?.devicePixelRatio || 1,
      MAX_CANVAS / Math.max(1, cssWidth)
    );
    const cssHeight = Math.ceil(h) + 2 * bleed;
    const fits = this.playback && dpr === this.dpr && this.canvas.width >= cssWidth * dpr && this.canvas.height === cssHeight * dpr;
    if (fits) return;
    this.dpr = dpr;
    this.appliedFont = "";
    this.canvas.width = Math.ceil(cssWidth * dpr);
    this.canvas.height = Math.ceil(cssHeight * dpr);
    Object.assign(this.canvas.style, {
      left: `${this.style.left - bleed}px`,
      top: `${this.style.top - bleed}px`,
      width: `${this.canvas.width / dpr}px`,
      height: `${this.canvas.height / dpr}px`
    });
  }
  fillRect(x, y, w, h, color) {
    const ctx = this.ctx;
    const fill = ctx.fillStyle;
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = fill;
  }
  /** Centred boards and tabular digits centre a glyph in its cell. */
  centres(glyph) {
    return this.measured.centred || this.style.tabular && isDigit(glyph);
  }
  /** From the left of a cell to where the canvas paints the glyph. */
  inset(glyph, cell, centre) {
    const room = centre ? cell : this.advance(glyph);
    return (room - this.paintedAdvance(glyph)) / 2;
  }
  /** `w`: the cell's width now. */
  drawGlyph(glyph, x, dy, alpha, w) {
    if (glyph === "" || alpha <= 0) return;
    const ctx = this.ctx;
    const dpr = this.dpr;
    const inset = this.inset(glyph, w, this.centres(glyph));
    const tile = this.glyphTile(glyph);
    const left = Math.round((x + inset - tile.bleed) * dpr) / dpr;
    const top = Math.round((dy - tile.bleed) * dpr) / dpr;
    ctx.globalAlpha = alpha;
    ctx.drawImage(
      tile.canvas,
      tile.x,
      tile.y,
      tile.width,
      tile.height,
      left,
      top,
      tile.width / dpr,
      tile.height / dpr
    );
    ctx.globalAlpha = 1;
  }
  /**
   * A glyph painted once in the board's font and colour, with room around its line for marks and
   * swashes that reach past it: fillText for every glyph of every frame was most of a drum's cost.
   */
  glyphTile(glyph) {
    const style = this.style;
    const dpr = this.dpr;
    const bleed = Math.ceil(style.lineHeight * BLEED);
    const width = Math.max(
      1,
      Math.ceil((this.paintedAdvance(glyph) + 2 * bleed) * dpr)
    );
    const height = Math.max(1, Math.ceil((style.lineHeight + 2 * bleed) * dpr));
    const key = `glyph\0${style.key}\0${style.color}\0${style.ascent}\0${width}\0${height}\0${dpr}\0${glyph}`;
    const tile = atlasFor(this.host.ownerDocument).tile(
      key,
      width,
      height,
      (tctx) => {
        this.paintGlyph(
          tctx,
          glyph,
          bleed,
          bleed + style.ascent,
          width,
          height
        );
      }
    );
    return { ...tile, bleed };
  }
  /** Paints a glyph on its tile of `width` by `height` device pixels. */
  paintGlyph(tile, glyph, x, baseline, width, height) {
    const style = this.style;
    let ctx = tile;
    if (style.features) {
      const canvas = this.host.ownerDocument.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      canvas.style.display = "none";
      this.strut.append(canvas);
      ctx = canvas.getContext("2d");
    }
    ctx.scale(this.dpr, this.dpr);
    ctx.font = style.font;
    ctx.letterSpacing = style.letterSpacing;
    ctx.fillStyle = style.color;
    ctx.textBaseline = "alphabetic";
    ctx.fillText(glyph, x, baseline);
    if (ctx === tile) return;
    ctx.canvas.remove();
    tile.drawImage(ctx.canvas, 0, 0);
  }
  drawDrumCell(cell, x, w, t, h, previous) {
    const layers = drumLayers(cell, t, h, resumeOffset(cell, previous, h));
    for (const { glyph, y } of layers)
      this.drawGlyph(glyphOf(cell, glyph), x, y, 1, w);
    const strength = drumMask(layers, h);
    if (strength <= 0) return;
    const ctx = this.ctx;
    ctx.globalCompositeOperation = "destination-out";
    this.fillRect(x, 0, w, h, this.maskGradient(strength, h));
    ctx.globalCompositeOperation = "source-over";
  }
  /** The drum's fade in one of MASK_LEVELS strengths, as the Android player keeps it. */
  maskGradient(strength, h) {
    const level = Math.max(1, Math.round(strength * MASK_LEVELS));
    const key = `${h}\0${level}`;
    let gradient = this.masks.get(key);
    if (!gradient) {
      if (this.masks.size > 4 * MASK_LEVELS) this.masks.clear();
      gradient = this.ctx.createLinearGradient(0, 0, 0, h);
      const edge = `rgba(0,0,0,${level / MASK_LEVELS})`;
      gradient.addColorStop(0, edge);
      gradient.addColorStop(MASK_FADE, "rgba(0,0,0,0)");
      gradient.addColorStop(1 - MASK_FADE, "rgba(0,0,0,0)");
      gradient.addColorStop(1, edge);
      this.masks.set(key, gradient);
    }
    return gradient;
  }
  drawFlipCell(cell, x, w, t, h, surface, previous) {
    const pose2 = flipPose(cell, t, previous);
    const half = h / 2;
    this.drawHalf(glyphOf(cell, pose2.top), x, w, 0, half, h, surface, null);
    this.drawHalf(glyphOf(cell, pose2.bottom), x, w, half, h, h, surface, null);
    if (pose2.flapTopVisible) {
      this.drawHalf(
        glyphOf(cell, pose2.flapTop),
        x,
        w,
        0,
        half,
        h,
        surface,
        pose2.flapTopAngle
      );
    }
    if (pose2.flapBottomVisible) {
      this.drawHalf(
        glyphOf(cell, pose2.flapBottom),
        x,
        w,
        half,
        h,
        h,
        surface,
        pose2.flapBottomAngle
      );
    }
  }
  /** One half of a flip cell, on the surface colour, optionally turned about the hinge. */
  drawHalf(glyph, x, w, top, bottom, h, surface, angle) {
    const ctx = this.ctx;
    const dpr = this.dpr;
    const tile = this.flipTile(glyph, w, h, surface);
    const sy = tile.y + Math.round(top * dpr);
    const sh = Math.round(bottom * dpr) - Math.round(top * dpr);
    if (angle === null) {
      ctx.drawImage(
        tile.canvas,
        tile.x,
        sy,
        tile.width,
        sh,
        Math.round(x * dpr) / dpr,
        Math.round(top * dpr) / dpr,
        tile.width / dpr,
        sh / dpr
      );
      return;
    }
    const strips = Math.min(
      FLAP_STRIPS_MAX,
      Math.max(1, Math.round((bottom - top) * dpr / FLAP_STRIP_PX))
    );
    const band = (bottom - top) / strips;
    const edgeA = projectRow(top, h, angle, FLIP_PERSPECTIVE).y;
    const edgeB = projectRow(bottom, h, angle, FLIP_PERSPECTIVE).y;
    if (Math.abs(edgeB - edgeA) * dpr < 1) return;
    for (let s = 0; s < strips; s++) {
      const y0 = top + band * s;
      const y1 = y0 + band;
      const a = projectRow(y0, h, angle, FLIP_PERSPECTIVE);
      const b = projectRow(y1, h, angle, FLIP_PERSPECTIVE);
      const scale = projectRow((y0 + y1) / 2, h, angle, FLIP_PERSPECTIVE).scale;
      const dy = Math.min(a.y, b.y);
      const dh = Math.abs(b.y - a.y);
      if (dh < 0.01) continue;
      const dw = w * scale;
      ctx.drawImage(
        tile.canvas,
        tile.x,
        tile.y + y0 * dpr,
        tile.width,
        band * dpr,
        x + (w - dw) / 2,
        dy,
        dw,
        dh + (dh * dpr >= 1 ? 0.35 : 0)
      );
    }
  }
  /** The glyph on its surface, a whole cell tall, as the atlas keeps it for this board's look. */
  flipTile(glyph, w, h, surface) {
    const style = this.style;
    const dpr = this.dpr;
    const width = Math.max(1, Math.round(w * dpr));
    const height = Math.max(1, Math.ceil(h * dpr));
    const centre = this.centres(glyph);
    const key = `${style.key}\0${style.color}\0${style.ascent}\0${surface}\0${centre}\0${width}\0${height}\0${dpr}\0${glyph}`;
    return atlasFor(this.host.ownerDocument).tile(
      key,
      width,
      height,
      (tctx) => {
        tctx.fillStyle = surface;
        tctx.fillRect(0, 0, width, height);
        if (glyph === "") return;
        const inset = this.inset(glyph, width / dpr, centre);
        this.paintGlyph(tctx, glyph, inset, style.ascent, width, height);
      }
    );
  }
  // Interruption: the old plan read at this instant.
  capturePresented(old, renderer, at) {
    const t = this.time(old, at);
    const h = this.style.lineHeight;
    const same = old.renderer === renderer;
    return old.plan.cells.map((cell, i) => {
      const state = presented(widthAt(old, i, t));
      if (same && isMoving(cell, old.window)) {
        const previous = old.presented[i];
        if (renderer === "drum") {
          for (const { glyph, y } of drumLayers(
            cell,
            t,
            h,
            resumeOffset(cell, previous, h)
          )) {
            const g = glyphOf(cell, glyph);
            if (!state.glyphYs.has(g)) state.glyphYs.set(g, y);
          }
        } else if (renderer === "flip") {
          const pose2 = flipPose(cell, t, previous);
          if (pose2.flapTopVisible) {
            state.topGlyph = glyphOf(cell, pose2.flapTop);
            state.topAngle = pose2.flapTopAngle;
          }
          if (pose2.flapBottomVisible) {
            state.bottomGlyph = glyphOf(cell, pose2.flapBottom);
            state.bottomAngle = pose2.flapBottomAngle;
          }
        } else {
          state.dimmed = isFlickering(cell, t, previous);
        }
      }
      return state;
    });
  }
};

export {
  ON_TEXT,
  SplitflapBoard
};
