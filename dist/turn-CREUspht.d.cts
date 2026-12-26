import { D as Direction, f as SplitflapTransition, L as LoadingLength, g as StaggerOrder, A as AlphabetOption } from './loading-O8rJF8xz.cjs';

/**
 * How wide each cell is. `natural`: a cell moves from the old glyph's width to the new one's, as
 * text reflows — `reel` and `roll` only. `uniform`: every cell as wide as the widest letter of the
 * text's alphabets, each glyph centred — a station board, where words never move sideways.
 *
 * Without one, `reel` and `roll` are `natural`, and `flip` and `scramble` keep each letter close to
 * its own width — narrow, regular and wide cells measured from the text's alphabets — since they
 * show two glyphs in one cell at once and must not reflow.
 */
type SplitflapCellWidth = 'natural' | 'uniform';
/** What `flip` and `scramble` accept: they never reflow mid-turn. */
type SplitflapSteadyCellWidth = Exclude<SplitflapCellWidth, 'natural'>;
type SplitflapTransitionStartEvent = {
    text: string;
};
type SplitflapTransitionEndEvent = {
    text: string;
    interrupted: boolean;
};
/**
 * Each transition takes only the settings it can show well. `direction` is the way a reel or a
 * roll travels; a flip always falls and a scramble does not travel. A transition chosen at run time
 * takes what every transition can show: steady widths, no direction, and `surfaceColor` in case it
 * is `flip`.
 */
type SplitflapTransitionOptions = {
    /** `reel` by default. */
    transition?: 'reel' | 'roll';
    surfaceColor?: string;
    /** `natural` by default. */
    cellWidth?: SplitflapCellWidth;
    /** `random` by default. */
    direction?: Direction;
} | {
    transition: 'scramble';
    surfaceColor?: string;
    /** Letters at about their own width by default. */
    cellWidth?: SplitflapSteadyCellWidth;
    direction?: never;
} | {
    transition: SplitflapTransition;
    /**
     * The colour right under the text. A flip paints its flaps solid so the half they cover
     * never shows through — with this colour, so the flaps vanish into the background. Without
     * it the board takes the first opaque background among its ancestors.
     */
    surfaceColor?: string;
    /** `natural` for reel and roll; letters at about their own width for flip and scramble. */
    cellWidth?: SplitflapSteadyCellWidth;
    direction?: never;
};
type SplitflapOptions = SplitflapTransitionOptions & {
    /** The only option a board needs. */
    text: string;
    /** Loops random words of the text's script until it turns false; the real text then lands. */
    loading?: boolean;
    /**
     * How long the loading words are, in cells. A number: every word exactly that long. `{ min, max }`:
     * each word a length in that range. Without it the words wander ±1 around the text's length.
     */
    loadingLength?: LoadingLength;
    /**
     * The app's own words to show while `loading`, in this order and from the first: each turns into
     * the next as any change does, and the real text lands from the one on screen. They send no events.
     * `loadingLength` does not apply to them.
     */
    loadingWords?: readonly string[];
    /** Ms each loading word shows: 1200 for `loadingWords`, 430 for the random ones. */
    loadingWordMs?: number;
    /** Replans when it changes even if `text` did not (a new item with the same label). */
    contentKey?: string | number;
    /** `false`: the first text, and the first after `contentKey` changes, appears at once. */
    animateOnMount?: boolean;
    /**
     * The text the first show turns from — and the first after `contentKey` changes — instead of an
     * empty board; it wins over `animateOnMount`. Random loading words do not use it.
     */
    startingText?: string;
    /** Ms one cell takes (650). */
    duration?: number;
    /** Ms between consecutive changed cells (40). */
    stagger?: number;
    /**
     * The longest the last changed cell may wait, in ms: a change of many cells takes a shorter
     * `stagger` to fit, and one of few keeps its own.
     */
    maxTotalStagger?: number;
    staggerOrder?: StaggerOrder;
    alphabet?: AlphabetOption;
    /** The same seed plays the same way. */
    seed?: number;
    /** `system` follows `prefers-reduced-motion`. */
    reduceMotion?: 'system' | 'always' | 'never';
    /**
     * Digits of one width, so a changing number holds still. On unless the element's CSS says
     * `font-variant-numeric: proportional-nums`.
     */
    tabularDigits?: boolean;
    /** A transition began to play; not called when the change shows at once. */
    onTransitionStart?: (event: SplitflapTransitionStartEvent) => void;
    onTransitionEnd?: (event: SplitflapTransitionEndEvent) => void;
    /** The board's clock in ms; `performance.now` by default. For tests and frame-exact captures. */
    clock?: () => number;
};

type Without<P, K extends PropertyKey> = P extends unknown ? Omit<P, K> : never;
type TurnTextOptions = Without<SplitflapTransitionOptions, 'cellWidth'> & Pick<SplitflapOptions, 'duration' | 'stagger' | 'maxTotalStagger' | 'staggerOrder' | 'alphabet' | 'seed' | 'reduceMotion' | 'tabularDigits' | 'onTransitionStart' | 'onTransitionEnd' | 'clock'>;
/**
 * Changes an element's text with one turn of a board over it. The element is plain text before and
 * after; its new width is taken at once, so its neighbours never move while the letters turn. A call
 * mid-turn continues from where every letter is. With Reduce Motion, or while the element is off
 * the screen, the text just changes; so does a text that wraps, since a board is one line.
 *
 * Any markup inside the element is replaced by the text, as `textContent` does.
 */
declare function turnText(element: HTMLElement, text: string, options?: TurnTextOptions): void;

export { turnText as t };
export type { SplitflapOptions as S, TurnTextOptions as T, SplitflapCellWidth as a, SplitflapSteadyCellWidth as b, SplitflapTransitionEndEvent as c, SplitflapTransitionOptions as d, SplitflapTransitionStartEvent as e };
