"use strict";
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

// src/planner/index.ts
var planner_exports = {};
__export(planner_exports, {
  DEFAULT_DURATION_MS: () => DEFAULT_DURATION_MS,
  DEFAULT_STAGGER_MS: () => DEFAULT_STAGGER_MS,
  LOADING_OWN_WORD_MS: () => LOADING_OWN_WORD_MS,
  LOADING_WORDS: () => LOADING_WORDS,
  LOADING_WORD_MS: () => LOADING_WORD_MS,
  createBoard: () => createBoard,
  loadingPlan: () => loadingPlan,
  planTransition: () => planTransition,
  splitGlyphs: () => splitGlyphs,
  widthGlyphs: () => widthGlyphs
});
module.exports = __toCommonJS(planner_exports);

// src/planner/fold.ts
var FOLD_FROM = "\xE0\xE1\xE2\xE3\xE4\xE5\xE7\xE8\xE9\xEA\xEB\xEC\xED\xEE\xEF\xF1\xF2\xF3\xF4\xF5\xF6\xF9\xFA\xFB\xFC\xFD\xFF\u0101\u0103\u0105\u0107\u0109\u010B\u010D\u010F\u0113\u0115\u0117\u0119\u011B\u011D\u011F\u0121\u0123\u0125\u0129\u012B\u012D\u012F\u0135\u0137\u013A\u013C\u013E\u0144\u0146\u0148\u014D\u014F\u0151\u0155\u0157\u0159\u015B\u015D\u015F\u0161\u0163\u0165\u0169\u016B\u016D\u016F\u0171\u0173\u0175\u0177\u017A\u017C\u017E\u01A1\u01B0\u01CE\u01D0\u01D2\u01D4\u01D6\u01D8\u01DA\u01DC\u01DF\u01E1\u01E3\u01E7\u01E9\u01EB\u01ED\u01EF\u01F0\u01F5\u01F9\u01FB\u01FD\u01FF\u0201\u0203\u0205\u0207\u0209\u020B\u020D\u020F\u0211\u0213\u0215\u0217\u0219\u021B\u021F\u0227\u0229\u022B\u022D\u022F\u0231\u0233\u1E01\u1E03\u1E05\u1E07\u1E09\u1E0B\u1E0D\u1E0F\u1E11\u1E13\u1E15\u1E17\u1E19\u1E1B\u1E1D\u1E1F\u1E21\u1E23\u1E25\u1E27\u1E29\u1E2B\u1E2D\u1E2F\u1E31\u1E33\u1E35\u1E37\u1E39\u1E3B\u1E3D\u1E3F\u1E41\u1E43\u1E45\u1E47\u1E49\u1E4B\u1E4D\u1E4F\u1E51\u1E53\u1E55\u1E57\u1E59\u1E5B\u1E5D\u1E5F\u1E61\u1E63\u1E65\u1E67\u1E69\u1E6B\u1E6D\u1E6F\u1E71\u1E73\u1E75\u1E77\u1E79\u1E7B\u1E7D\u1E7F\u1E81\u1E83\u1E85\u1E87\u1E89\u1E8B\u1E8D\u1E8F\u1E91\u1E93\u1E95\u1E96\u1E97\u1E98\u1E99\u1E9B\u1EA1\u1EA3\u1EA5\u1EA7\u1EA9\u1EAB\u1EAD\u1EAF\u1EB1\u1EB3\u1EB5\u1EB7\u1EB9\u1EBB\u1EBD\u1EBF\u1EC1\u1EC3\u1EC5\u1EC7\u1EC9\u1ECB\u1ECD\u1ECF\u1ED1\u1ED3\u1ED5\u1ED7\u1ED9\u1EDB\u1EDD\u1EDF\u1EE1\u1EE3\u1EE5\u1EE7\u1EE9\u1EEB\u1EED\u1EEF\u1EF1\u1EF3\u1EF5\u1EF7\u1EF9\u0374\u037E\u0385\u03AC\u0387\u03AD\u03AE\u03AF\u03CC\u03CD\u03CE\u0390\u03CA\u03CB\u03B0\u03D3\u03D4\u1F00\u1F01\u1F02\u1F03\u1F04\u1F05\u1F06\u1F07\u1F10\u1F11\u1F12\u1F13\u1F14\u1F15\u1F20\u1F21\u1F22\u1F23\u1F24\u1F25\u1F26\u1F27\u1F30\u1F31\u1F32\u1F33\u1F34\u1F35\u1F36\u1F37\u1F40\u1F41\u1F42\u1F43\u1F44\u1F45\u1F50\u1F51\u1F52\u1F53\u1F54\u1F55\u1F56\u1F57\u1F60\u1F61\u1F62\u1F63\u1F64\u1F65\u1F66\u1F67\u1F70\u1F71\u1F72\u1F73\u1F74\u1F75\u1F76\u1F77\u1F78\u1F79\u1F7A\u1F7B\u1F7C\u1F7D\u1F80\u1F81\u1F82\u1F83\u1F84\u1F85\u1F86\u1F87\u1F90\u1F91\u1F92\u1F93\u1F94\u1F95\u1F96\u1F97\u1FA0\u1FA1\u1FA2\u1FA3\u1FA4\u1FA5\u1FA6\u1FA7\u1FB0\u1FB1\u1FB2\u1FB3\u1FB4\u1FB6\u1FB7\u1FBE\u1FC1\u1FC2\u1FC3\u1FC4\u1FC6\u1FC7\u1FCD\u1FCE\u1FCF\u1FD0\u1FD1\u1FD2\u1FD3\u1FD6\u1FD7\u1FDD\u1FDE\u1FDF\u1FE0\u1FE1\u1FE2\u1FE3\u1FE4\u1FE5\u1FE6\u1FE7\u1FED\u1FEE\u1FEF\u1FF2\u1FF3\u1FF4\u1FF6\u1FF7\u1FFD\u0450\u0451\u0453\u0457\u045C\u045D\u045E\u0439\u0477\u04C2\u04D1\u04D3\u04D7\u04DB\u04DD\u04DF\u04E3\u04E5\u04E7\u04EB\u04ED\u04EF\u04F1\u04F3\u04F5\u04F9";
var FOLD_TO = "aaaaaaceeeeiiiinooooouuuuyyaaaccccdeeeeegggghiiiijklllnnnooorrrssssttuuuuuuwyzzzouaiouuuuuaa\xE6gkoo\u0292jgna\xE6\xF8aaeeiioorruusthaeooooyabbbcdddddeeeeefghhhhhiikkkllllmmmnnnnoooopprrrrsssssttttuuuuuvvwwwwwxxyzzzhtwy\u017Faaaaaaaaaaaaeeeeeeeeiioooooooooooouuuuuuuyyyy\u02B9;\xA8\u03B1\xB7\u03B5\u03B7\u03B9\u03BF\u03C5\u03C9\u03B9\u03B9\u03C5\u03C5\u03D2\u03D2\u03B1\u03B1\u03B1\u03B1\u03B1\u03B1\u03B1\u03B1\u03B5\u03B5\u03B5\u03B5\u03B5\u03B5\u03B7\u03B7\u03B7\u03B7\u03B7\u03B7\u03B7\u03B7\u03B9\u03B9\u03B9\u03B9\u03B9\u03B9\u03B9\u03B9\u03BF\u03BF\u03BF\u03BF\u03BF\u03BF\u03C5\u03C5\u03C5\u03C5\u03C5\u03C5\u03C5\u03C5\u03C9\u03C9\u03C9\u03C9\u03C9\u03C9\u03C9\u03C9\u03B1\u03B1\u03B5\u03B5\u03B7\u03B7\u03B9\u03B9\u03BF\u03BF\u03C5\u03C5\u03C9\u03C9\u03B1\u03B1\u03B1\u03B1\u03B1\u03B1\u03B1\u03B1\u03B7\u03B7\u03B7\u03B7\u03B7\u03B7\u03B7\u03B7\u03C9\u03C9\u03C9\u03C9\u03C9\u03C9\u03C9\u03C9\u03B1\u03B1\u03B1\u03B1\u03B1\u03B1\u03B1\u03B9\xA8\u03B7\u03B7\u03B7\u03B7\u03B7\u1FBF\u1FBF\u1FBF\u03B9\u03B9\u03B9\u03B9\u03B9\u03B9\u1FFE\u1FFE\u1FFE\u03C5\u03C5\u03C5\u03C5\u03C1\u03C1\u03C5\u03C5\xA8\xA8`\u03C9\u03C9\u03C9\u03C9\u03C9\xB4\u0435\u0435\u0433\u0456\u043A\u0438\u0443\u0438\u0475\u0436\u0430\u0430\u0435\u04D9\u0436\u0437\u0438\u0438\u043E\u04E9\u044D\u0443\u0443\u0443\u0447\u044B";

// src/planner/glyphs.ts
function splitGlyphs(text) {
  const out = [];
  let joinNext = false;
  let flagHalf = false;
  let linker = -1;
  for (const ch of Array.from(text)) {
    const cp = ch.codePointAt(0) ?? 0;
    const last = out.length - 1;
    const conjunct = linker >= 0 && sameBlock(linker, cp) && !isMark(ch);
    if (last >= 0 && (joinNext || conjunct || extendsPrevious(cp, ch) || flagHalf && isRegionalIndicator(cp))) {
      out[last] += ch;
      joinNext = cp === ZWJ;
      flagHalf = false;
      linker = LINKERS.has(cp) ? cp : cp === ZWJ ? linker : -1;
      continue;
    }
    out.push(ch);
    joinNext = false;
    flagHalf = isRegionalIndicator(cp);
    linker = -1;
  }
  return out;
}
var ZWJ = 8205;
var LINKERS = /* @__PURE__ */ new Set([2381, 2509, 2765, 2893, 3149, 3405]);
function sameBlock(a, b) {
  return Math.floor(a / 128) === Math.floor(b / 128);
}
var MARK = (() => {
  try {
    return new RegExp("^\\p{M}$", "u");
  } catch {
    return null;
  }
})();
function isMark(ch) {
  return MARK !== null && MARK.test(ch);
}
function isRegionalIndicator(cp) {
  return cp >= 127462 && cp <= 127487;
}
function extendsPrevious(cp, ch) {
  return cp === ZWJ || isMark(ch) || cp >= 768 && cp <= 879 || // combining diacritical marks
  cp >= 6832 && cp <= 6911 || cp >= 7616 && cp <= 7679 || cp >= 8400 && cp <= 8447 || // combining marks for symbols, the keycap U+20E3
  cp >= 65024 && cp <= 65039 || // variation selectors: text or emoji presentation
  cp >= 65056 && cp <= 65071 || cp >= 127995 && cp <= 127999 || // skin tones
  cp >= 917536 && cp <= 917631 || // tags: subdivision flags (England, Scotland)
  cp >= 917760 && cp <= 917999;
}

// src/planner/alphabets.ts
var letters = (s) => s.split(" ");
var range = (from, to) => Array.from(
  { length: to - from + 1 },
  (_, i) => String.fromCodePoint(from + i)
);
function table(id, order, core = order) {
  return { id, order, core: new Set(core) };
}
var LATIN = table(
  "latin",
  letters(
    "a \xE6 b c d \u0111 \xF0 e f g h i \u0131 j k l \u0142 m n \xF1 \u014B o \xF8 \u0153 p q r s \xDF t \xFE u v w x y z"
  ),
  letters("a b c d e f g h i j k l m n o p q r s t u v w x y z")
);
var CYRILLIC = table(
  "cyrillic",
  letters(
    "\u0430 \u04D9 \u0431 \u0432 \u0433 \u0491 \u0493 \u0434 \u0452 \u0453 \u0435 \u0454 \u0451 \u0436 \u0497 \u0437 \u0455 \u0438 \u0456 \u0457 \u0439 \u0458 \u043A \u049B \u045C \u043B \u0459 \u043C \u043D \u04A3 \u045A \u043E \u04E9 \u043F \u0440 \u0441 \u0442 \u045B \u0443 \u045E \u04AF \u04B1 \u0444 \u0445 \u04BB \u0446 \u0447 \u045F \u0448 \u0449 \u044A \u044B \u044C \u044D \u044E \u044F"
  ),
  letters("\u0430 \u0431 \u0432 \u0433 \u0434 \u0435 \u0436 \u0437 \u0438 \u043A \u043B \u043C \u043D \u043E \u043F \u0440 \u0441 \u0442 \u0443 \u0444 \u0445 \u0446 \u0447 \u0448")
);
var GREEK = table(
  "greek",
  letters("\u03B1 \u03B2 \u03B3 \u03B4 \u03B5 \u03B6 \u03B7 \u03B8 \u03B9 \u03BA \u03BB \u03BC \u03BD \u03BE \u03BF \u03C0 \u03C1 \u03C3 \u03C2 \u03C4 \u03C5 \u03C6 \u03C7 \u03C8 \u03C9"),
  letters("\u03B1 \u03B2 \u03B3 \u03B4 \u03B5 \u03B6 \u03B7 \u03B8 \u03B9 \u03BA \u03BB \u03BC \u03BD \u03BE \u03BF \u03C0 \u03C1 \u03C3 \u03C4 \u03C5 \u03C6 \u03C7 \u03C8 \u03C9")
);
var ARMENIAN = table(
  "armenian",
  [...range(1377, 1414), "\u0587"],
  range(1377, 1414)
);
var GEORGIAN = table("georgian", range(4304, 4336));
var LETTER = (() => {
  try {
    return new RegExp("^\\p{L}$", "u");
  } catch {
    return null;
  }
})();
var MARK2 = (() => {
  try {
    return new RegExp("^\\p{M}$", "u");
  } catch {
    return null;
  }
})();
var BLOCKS = [
  ["devanagari", 2308, 2361],
  ["bengali", 2437, 2489],
  ["gurmukhi", 2565, 2617],
  ["gujarati", 2693, 2745],
  ["oriya", 2821, 2873],
  ["tamil", 2949, 3001],
  ["telugu", 3077, 3129],
  ["kannada", 3205, 3257],
  ["malayalam", 3333, 3386],
  ["sinhala", 3461, 3526],
  ["thai", 3585, 3630],
  ["lao", 3713, 3758],
  ["tibetan", 3904, 3948],
  ["myanmar", 4096, 4138],
  ["khmer", 6016, 6067],
  ["hiragana", 12353, 12438],
  ["katakana", 12449, 12538]
];
var SYLLABIC_TABLES = LETTER === null ? [] : BLOCKS.map(
  ([id, from, to]) => table(
    id,
    range(from, to).filter((ch) => LETTER.test(ch))
  )
);
var SYLLABLE_LETTERS = new Set(SYLLABIC_TABLES.flatMap((t) => t.order));
var DIGIT_TABLES = [
  48,
  1632,
  1776,
  2406,
  2534,
  2662,
  2790,
  2918,
  3046,
  3174,
  3302,
  3430,
  3558,
  3664,
  3792,
  3872,
  4160,
  6112,
  65296
].map((zero) => table("digit", range(zero, zero + 9)));
var LETTER_TABLES = [
  LATIN,
  CYRILLIC,
  GREEK,
  ARMENIAN,
  GEORGIAN,
  ...SYLLABIC_TABLES
];
var TABLES = [...LETTER_TABLES, ...DIGIT_TABLES];
var KNOWN = new Set(TABLES.flatMap((t) => t.order));
var FOLD = new Map(
  Array.from(FOLD_FROM).map((ch, i) => [ch, Array.from(FOLD_TO)[i]])
);
function base(ch) {
  const lower = ch.toLowerCase();
  if (KNOWN.has(lower)) return lower;
  const folded = FOLD.get(lower);
  if (folded !== void 0) return folded;
  const [first, ...rest] = Array.from(lower);
  if (first !== void 0 && rest.length > 0) {
    if (rest.every(isCombiningMark)) return base(first);
    if (SYLLABLE_LETTERS.has(first)) return first;
  }
  return lower;
}
function isCombiningMark(ch) {
  if (MARK2 !== null && MARK2.test(ch)) return true;
  const cp = ch.codePointAt(0) ?? 0;
  return cp >= 768 && cp <= 879 || cp >= 6832 && cp <= 6911 || cp >= 7616 && cp <= 7679 || cp >= 8400 && cp <= 8447 || cp >= 65056 && cp <= 65071;
}
function tableOf(ch) {
  const b = base(ch);
  return TABLES.find((t) => t.order.includes(b));
}
function travel(t, seen) {
  return {
    id: t.id,
    letters: t.order.filter((l) => t.core.has(l) || seen.has(l))
  };
}
function resolveScripts(option, seen) {
  if (typeof option === "object") {
    return [
      {
        id: "custom",
        letters: Array.from(new Set(Array.from(option.letters.toLowerCase())))
      }
    ];
  }
  const glyphs = splitGlyphs(seen);
  const bases = new Set(glyphs.map(base));
  const first = option === "auto" ? glyphs.map(tableOf).find((t) => t !== void 0 && t.id !== "digit") : LETTER_TABLES.find((t) => t.id === option);
  const ordered = first ? [first, ...TABLES.filter((t) => t !== first)] : TABLES;
  return ordered.map((t) => travel(t, bases));
}
function scriptOf(ch, scripts) {
  if (!ch) return void 0;
  const b = base(ch);
  return scripts.find((s) => s.letters.includes(b));
}
function indexIn(s, ch) {
  return s.letters.indexOf(base(ch));
}
function isUpperCase(ch) {
  return ch !== "" && ch !== ch.toLowerCase();
}
function withCase(letter, ref) {
  return isUpperCase(ref) ? letter.toUpperCase() : letter;
}
function scrambleLetters(target, scripts) {
  const s = scriptOf(target, scripts);
  if (!s) return "";
  return s.letters.map((l) => withCase(l, target)).join("");
}
function widthGlyphs(text) {
  const scripts = resolveScripts("auto", text);
  const glyphs = /* @__PURE__ */ new Set();
  for (const ch of splitGlyphs(text)) {
    glyphs.add(ch);
    for (const letter of Array.from(scrambleLetters(ch, scripts)))
      glyphs.add(letter);
  }
  return Array.from(glyphs).sort().join("");
}

// src/planner/random.ts
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = a + 1831565813 >>> 0;
    let t = a;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function hash(...parts) {
  let h = 2166136261;
  for (const part of parts) {
    h ^= part | 0;
    h = Math.imul(h, 2654435761);
    h ^= h >>> 15;
  }
  return h >>> 0;
}
function pick(rng, items) {
  const item = items[Math.floor(rng() * items.length)];
  if (item === void 0) throw new Error("pick from an empty list");
  return item;
}
function permutation(rng, n) {
  const order = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const a = order[i];
    order[i] = order[j];
    order[j] = a;
  }
  return order;
}

// src/planner/paths.ts
var NEIGHBOUR_REACH = 9;
function randomLetters(n, s, caseRef, rng) {
  return Array.from(
    { length: n },
    () => withCase(pick(rng, s.letters), caseRef)
  );
}
function oneStep(from, to, dir = 1) {
  return { path: [from, to], dir };
}
function through(from, letters2, to, dir = 1) {
  return { path: [from, ...letters2, to], dir };
}
function orderDir(from, to, scripts) {
  const sf = scriptOf(from, scripts);
  const st = scriptOf(to, scripts);
  if (!sf || sf !== st) return 1;
  return indexIn(sf, to) >= indexIn(sf, from) ? 1 : -1;
}
function edgePath(from, to, steps, ctx) {
  const s = scriptOf(from || to, ctx.scripts);
  if (!s) return oneStep(from, to);
  return through(from, randomLetters(steps, s, to || from, ctx.rng), to);
}
function rollPath(from, to, ctx) {
  if (!from || !to) return edgePath(from, to, 2, ctx);
  return oneStep(from, to, orderDir(from, to, ctx.scripts));
}
function alphabetPath(from, to, ctx, flip) {
  if (!to && flip) return oneStep(from, "", -1);
  if (!from || !to) return edgePath(from, to, 3, ctx);
  const sf = scriptOf(from, ctx.scripts);
  const st = scriptOf(to, ctx.scripts);
  if (sf && sf === st) {
    const i = indexIn(sf, from);
    const j = indexIn(sf, to);
    const step = j > i ? 1 : -1;
    const dist = Math.abs(j - i);
    if (dist === 0) return oneStep(from, to);
    if (dist <= NEIGHBOUR_REACH) {
      const between = [];
      for (let k = i + step; k !== j; k += step)
        between.push(withCase(sf.letters[k], to));
      return through(from, between, to, step);
    }
    return through(from, randomLetters(5, sf, to, ctx.rng), to, step);
  }
  if (!st) return oneStep(from, to);
  return through(from, randomLetters(3, st, to, ctx.rng), to);
}
function knownTransition(transition) {
  return transition === "roll" || transition === "flip" || transition === "scramble" ? transition : "reel";
}
function cellPath(transition, from, to, ctx) {
  switch (transition) {
    case "roll":
      return rollPath(from, to, ctx);
    case "scramble":
      return oneStep(from, to, orderDir(from, to, ctx.scripts));
    case "reel":
      return alphabetPath(from, to, ctx, false);
    case "flip":
      return alphabetPath(from, to, ctx, true);
  }
}
function durationFor(transition, duration) {
  switch (transition) {
    case "flip":
      return Math.round(duration * 1.6);
    default:
      return duration;
  }
}
function easingFor(transition) {
  switch (transition) {
    case "reel":
      return "inOut";
    case "flip":
      return "linear";
    default:
      return "out";
  }
}
var SCRAMBLE_STEP_MS = 55;

// src/planner/timeline.ts
var ease = {
  out: (t) => 1 - Math.pow(1 - t, 3),
  inOut: (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
  linear: (t) => t
};
function cellTime(bc, now) {
  let t = now - bc.startMs;
  if (bc.loopMs !== void 0 && bc.loopMs > 0)
    t = (t % bc.loopMs + bc.loopMs) % bc.loopMs;
  return t - bc.cell.delayMs;
}
function positionAt(bc, now) {
  const { cell } = bc;
  const t = cellTime(bc, now);
  if (cell.land <= 0 || cell.durationMs <= 0 || t >= cell.durationMs) {
    return { k: cell.land, f: 0, moving: false };
  }
  if (t <= 0) return { k: 0, f: 0, moving: false };
  const p = ease[cell.easing](t / cell.durationMs) * cell.land;
  const k = Math.floor(p);
  if (k >= cell.land) return { k: cell.land, f: 0, moving: false };
  return { k, f: p - k, moving: true };
}
function glyphAt(bc, now) {
  const { k, f } = positionAt(bc, now);
  const path = bc.cell.path;
  const index = f < 0.5 ? k : Math.min(k + 1, path.length - 1);
  return path[index] ?? "";
}

// src/planner/retarget.ts
var roundFraction = (f) => Math.round(f * 1e3) / 1e3;
function originAt(bc, now) {
  if (!bc) return { from: "" };
  const from = glyphAt(bc, now);
  const pos = positionAt(bc, now);
  return pos.moving ? { from, resume: { k: pos.k, f: roundFraction(pos.f) } } : { from };
}

// src/planner/plan.ts
var DEFAULT_DURATION_MS = 650;
var DEFAULT_STAGGER_MS = 40;
var BOARD_CELL = -1;
var BOARD_DIRECTION = -2;
function createBoard() {
  return { revision: 0, cells: [] };
}
function drafts(board, input) {
  const chars = splitGlyphs(input.text);
  const start = input.startingText === void 0 ? null : splitGlyphs(input.startingText);
  const n = Math.max(chars.length, (start ?? board.cells).length);
  return Array.from({ length: n }, (_, i) => ({
    i,
    to: chars[i] ?? "",
    ...start ? { from: start[i] ?? "" } : originAt(board.cells[i], input.now)
  }));
}
function staggerFor(input, changed) {
  const stagger = input.stagger ?? DEFAULT_STAGGER_MS;
  if (input.maxTotalStagger === void 0 || changed < 2) return stagger;
  return Math.min(stagger, Math.max(0, input.maxTotalStagger) / (changed - 1));
}
function settled(d) {
  const cell = {
    i: d.i,
    from: d.to,
    to: d.to,
    path: [d.to],
    delayMs: 0,
    durationMs: 0,
    easing: "out",
    dir: 1,
    land: 0
  };
  return d.resume ? { ...cell, resume: d.resume } : cell;
}
function staggerOrdinals(count, order, seed) {
  switch (order) {
    case "rtl":
      return Array.from({ length: count }, (_, i) => count - 1 - i);
    case "random":
      return permutation(mulberry32(seed), count);
    // 'ltr', and whatever plain JavaScript or an HTML attribute spells wrong.
    default:
      return Array.from({ length: count }, (_, i) => i);
  }
}
function forcedDir(s, i, dir) {
  if (s.direction === "up") return 1;
  if (s.direction === "down") return -1;
  if (s.direction === "random") return i % 2 === s.topParity ? -1 : 1;
  return dir;
}
function animated(d, ordinal, s) {
  const rng = mulberry32(hash(s.seed, s.revision, d.i));
  const { path, dir } = cellPath(s.transition, d.from, d.to, {
    scripts: s.scripts,
    rng
  });
  const cell = {
    i: d.i,
    from: d.from,
    to: d.to,
    path,
    delayMs: ordinal * s.stagger,
    durationMs: durationFor(s.transition, s.duration),
    easing: d.resume ? "out" : easingFor(s.transition),
    dir: forcedDir(s, d.i, dir),
    land: path.length - 1
  };
  if (s.transition === "scramble") {
    cell.stepMs = SCRAMBLE_STEP_MS;
    if (d.to !== "") cell.letters = scrambleLetters(d.to, s.scripts);
  }
  if (d.resume) cell.resume = d.resume;
  return cell;
}
function withoutTrailingBlanks(cells) {
  let end = cells.length;
  while (end > 0) {
    const last = cells[end - 1];
    if (last.from !== "" || last.to !== "") break;
    end--;
  }
  return cells.slice(0, end);
}
function totalMs(cells) {
  return cells.reduce((max, c) => Math.max(max, c.delayMs + c.durationMs), 0);
}
function planTransition(board, input) {
  const transition = knownTransition(input.transition);
  const revision = board.revision + 1;
  const seed = input.seed ?? 1;
  const all = drafts(board, input);
  let cells;
  if (input.instant) {
    cells = all.map((d) => settled({ i: d.i, to: d.to, from: d.to }));
  } else {
    const changed = all.filter((d) => d.from !== d.to);
    const settings = {
      transition,
      duration: input.duration ?? DEFAULT_DURATION_MS,
      stagger: staggerFor(input, changed.length),
      direction: input.direction ?? "random",
      topParity: mulberry32(hash(seed, revision, BOARD_DIRECTION))() < 0.5 ? 0 : 1,
      seed,
      revision,
      // Every glyph before and after: a letter the board is leaving must still be in its alphabet.
      scripts: resolveScripts(
        input.alphabet ?? "auto",
        all.map((d) => d.from + d.to).join("")
      )
    };
    const ordinals = staggerOrdinals(
      changed.length,
      input.staggerOrder ?? "ltr",
      hash(seed, revision, BOARD_CELL)
    );
    const ordinalOf = new Map(
      changed.map((d, n) => [d.i, ordinals[n]])
    );
    cells = all.map((d) => {
      const ordinal = ordinalOf.get(d.i);
      return ordinal === void 0 ? settled(d) : animated(d, ordinal, settings);
    });
  }
  cells = withoutTrailingBlanks(cells);
  const plan = { v: 1, transition, totalMs: totalMs(cells), cells };
  if (input.startingText !== void 0 && !input.instant) plan.fresh = true;
  const next = {
    revision,
    cells: cells.map((cell) => ({ cell, startMs: input.now }))
  };
  return { plan, board: next };
}

// src/planner/loading.ts
var LOADING_WORD_MS = 430;
var LOADING_WORDS = 8;
var LOADING_OWN_WORD_MS = 1200;
var WORDS_CELL = -2;
function randomWord(length, s, previous, rng) {
  return Array.from({ length }, (_, i) => {
    const letter = pick(rng, s.letters);
    return letter === previous[i] ? pick(rng, s.letters) : letter;
  });
}
function lengthRange(length, exact) {
  if (typeof length === "number") {
    return exact ? { min: length, max: length } : { min: length - 1, max: length + 1 };
  }
  const a = Math.floor(length.min);
  const b = Math.floor(length.max);
  return { min: Math.min(a, b), max: Math.max(a, b) };
}
function randomWords(length, s, rng, exact) {
  const range2 = lengthRange(length, exact);
  const min = Math.max(1, Number.isFinite(range2.min) ? range2.min : 1);
  const max = Math.max(min, Number.isFinite(range2.max) ? range2.max : min);
  const words = [];
  for (let w = 0; w < LOADING_WORDS; w++) {
    const len = min + Math.floor(rng() * (max - min + 1));
    words.push(randomWord(len, s, words[w - 1] ?? [], rng));
  }
  return words;
}
function wordScript(scripts, alphabet, glyphs) {
  if (alphabet === void 0 || alphabet === "auto") {
    const seen = glyphs.map((g) => scriptOf(g, scripts));
    const found = seen.find((s) => s !== void 0 && s.id !== "digit") ?? seen.find((s) => s !== void 0);
    if (found) return found;
  }
  return scripts[0];
}
function loadingPlan(length, seed, options) {
  const wordMs = options.wordMs ?? LOADING_WORD_MS;
  const scripts = resolveScripts(
    options.alphabet ?? "auto",
    options.text ?? ""
  );
  const glyphs = splitGlyphs(options.text ?? "");
  const letters2 = glyphs.filter((g) => g.toLowerCase() !== g.toUpperCase());
  const capitals = options.capitals || letters2.length > 0 && letters2.every(isUpperCase);
  const words = randomWords(
    length,
    wordScript(scripts, options.alphabet, glyphs),
    mulberry32(hash(seed, 0, WORDS_CELL)),
    options.exactLength ?? false
  ).map(
    (word) => capitals ? word.map((letter) => letter.toUpperCase()) : word
  );
  const cycle = [...words, words[0]];
  const width = Math.max(...words.map((w) => w.length));
  const durationMs = LOADING_WORDS * wordMs;
  const cells = Array.from({ length: width }, (_, i) => {
    const path = cycle.map((w) => w[i] ?? "");
    const to = path[LOADING_WORDS];
    return {
      i,
      from: path[0],
      to,
      path,
      delayMs: 0,
      durationMs,
      easing: "linear",
      dir: 1,
      land: LOADING_WORDS,
      ...options.transition === "scramble" && to !== "" ? { letters: scrambleLetters(to, scripts) } : {}
    };
  });
  const plan = {
    v: 1,
    transition: knownTransition(options.transition),
    totalMs: durationMs,
    cells,
    loop: true
  };
  const board = {
    revision: 0,
    cells: cells.map((cell) => ({
      cell,
      startMs: options.now,
      loopMs: durationMs
    }))
  };
  return { plan, board };
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  DEFAULT_DURATION_MS,
  DEFAULT_STAGGER_MS,
  LOADING_OWN_WORD_MS,
  LOADING_WORDS,
  LOADING_WORD_MS,
  createBoard,
  loadingPlan,
  planTransition,
  splitGlyphs,
  widthGlyphs
});
