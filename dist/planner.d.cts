import { B as Board, T as TransitionInput, P as Plan } from './loading-DWeoWpQP.cjs';
export { A as AlphabetOption, a as BoardCell, C as CellPlan, D as Direction, E as Easing, b as LOADING_OWN_WORD_MS, c as LOADING_WORDS, d as LOADING_WORD_MS, L as LoadingLength, e as LoadingOptions, S as SplitflapScript, f as SplitflapTransition, g as StaggerOrder, l as loadingPlan } from './loading-DWeoWpQP.cjs';

declare const DEFAULT_DURATION_MS = 650;
declare const DEFAULT_STAGGER_MS = 40;
declare function createBoard(): Board;
declare function planTransition(board: Board, input: TransitionInput): {
    plan: Plan;
    board: Board;
};

/**
 * `cellWidth: 'uniform'`, and the default width of `flip` and `scramble`: the glyphs a board's cell
 * widths are measured over — every glyph of `text` and the letters each of them travels through, in
 * its case. `uniform` takes the widest of them for every cell; the `flip` and `scramble` default
 * sorts them into narrow, regular and wide.
 */
declare function widthGlyphs(text: string): string;

/**
 * What one cell shows: a user-perceived character, not a code point. A flag is two regional
 * indicators, a family emoji is several emoji joined by ZWJ, a keycap is a digit with U+FE0F and
 * U+20E3, an "é" may be "e" with a combining accent — each is one cell, never torn into pieces.
 *
 * A syllable of an Indic or Thai script is one cell too: a consonant with its vowel signs (कि,
 * ดี), and consonants joined by a virama (क्ष, स्ते) — Unicode's conjunct rule GB9c.
 *
 * This is a deliberate subset of Unicode's extended grapheme clusters (UAX #29): the joins real
 * text uses. Hermes has no Intl.Segmenter, and the native players do not split at all: they take
 * this split as the `glyphs` prop, so every layer agrees on what a cell is. Whatever this misses
 * shows as two cells; it never fails.
 */
declare function splitGlyphs(text: string): string[];

export { Board, DEFAULT_DURATION_MS, DEFAULT_STAGGER_MS, Plan, TransitionInput, createBoard, planTransition, splitGlyphs, widthGlyphs };
