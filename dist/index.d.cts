import { S as SplitflapOptions } from './options-CJ_y4hYn.cjs';
export { a as SplitflapCellWidth, b as SplitflapSteadyCellWidth, c as SplitflapTransitionEndEvent, d as SplitflapTransitionOptions, e as SplitflapTransitionStartEvent } from './options-CJ_y4hYn.cjs';
export { DEFAULT_DURATION_MS, DEFAULT_STAGGER_MS, createBoard, planTransition, splitGlyphs, widthGlyphs } from './planner.cjs';
export { A as AlphabetOption, B as Board, a as BoardCell, C as CellPlan, D as Direction, E as Easing, b as LOADING_WORDS, c as LOADING_WORD_MS, L as LoadingLength, d as LoadingOptions, P as Plan, S as SplitflapScript, e as SplitflapTransition, f as StaggerOrder, T as TransitionInput, l as loadingPlan } from './loading-CWmzHYLW.cjs';

declare class SplitflapBoard {
    private readonly host;
    private readonly canvas;
    private readonly ctx;
    private readonly label;
    private readonly strut;
    private readonly resizeObserver;
    private readonly motionQuery;
    private readonly restoreText;
    private options;
    private board;
    private plannedKey;
    private plannedContentKey;
    private style;
    private cellWidth;
    private textGlyphs;
    private measured;
    private measuredKey;
    private visible;
    /** Width the host's container allows, or Infinity while the whole text fits. */
    private available;
    private requestedWidth;
    private observedHeight;
    private resizeFrame;
    private dpr;
    /** Transition of the last plan: the settled look of `flip` (tiles) outlives its plan. */
    private styleTransition;
    /** Where each cell settled last, so the next plan widens or narrows it from there. */
    private modelWidths;
    private playback;
    private inFlightText;
    private generation;
    private frame;
    private destroyed;
    /** No 2D canvas (jsdom, happy-dom): the host just shows the text, so tests of an app run. */
    private readonly plain;
    constructor(host: HTMLElement, options: SplitflapOptions);
    /** Applies new options: a new text plans a transition from what is on screen. */
    update(options: SplitflapOptions): void;
    /** Re-reads the host's CSS: call after a class or font change the board cannot observe. */
    refresh(): void;
    destroy(): void;
    private now;
    private onFonts;
    private readStyle;
    /** The style key the canvas context holds now; a resize of the canvas resets the context. */
    private appliedFont;
    private readonly masks;
    private applyFont;
    /** A glyph's own advance in the board's font. */
    private advance;
    /** The advance a glyph takes in a line: with tabular digits, every digit as wide as the widest. */
    private glyphWidth;
    private alphabetWidths;
    private remeasure;
    private visibleGlyphCount;
    private onResize;
    /** A new font, size or room: settled text shows at once, loading words start over. */
    private restyled;
    /** What the board shows at rest: the text, or the part that fits and «…». */
    private settledGlyphs;
    /** Left edges of the settled glyphs plus the right edge of the last. */
    private settledEdges;
    /** The measured width when the glyph is the text's own at that place; its advance otherwise. */
    private textGlyphWidth;
    private reduceMotion;
    /** The final text with no motion: Reduce Motion, an unreadable plan, or a new font or size. */
    private showTextInstantly;
    private playPlan;
    private time;
    private startFrames;
    private stopFrames;
    private onFrame;
    private emitStart;
    private emitEnd;
    private finishInstantly;
    private interruptIfInFlight;
    /** The colour under the board: what a flap paints so the half it covers never shows through. */
    private surfaceColor;
    private render;
    /** Sizes the host to the content and the canvas to the content plus room for the flaps. */
    private resize;
    private fillRect;
    /** `w`: the cell's width now; centred boards and tabular digits centre the glyph in it. */
    private drawGlyph;
    /**
     * A glyph painted once in the board's font and colour, with room around its line for marks and
     * swashes that reach past it: fillText for every glyph of every frame was most of a drum's cost.
     */
    private glyphTile;
    private drawDrumCell;
    /** The drum's fade in one of MASK_LEVELS strengths, as the Android player keeps it. */
    private maskGradient;
    private drawFlipCell;
    /** One half of a flip cell, on the surface colour, optionally turned about the hinge. */
    private drawHalf;
    /** The glyph on its surface, a whole cell tall, as the atlas keeps it for this board's look. */
    private flipTile;
    private capturePresented;
}

export { SplitflapBoard, SplitflapOptions };
