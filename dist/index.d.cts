import { S as SplitflapOptions } from './turn-CREUspht.cjs';
export { a as SplitflapCellWidth, b as SplitflapSteadyCellWidth, c as SplitflapTransitionEndEvent, d as SplitflapTransitionOptions, e as SplitflapTransitionStartEvent, T as TurnTextOptions, t as turnText } from './turn-CREUspht.cjs';
export { DEFAULT_DURATION_MS, DEFAULT_STAGGER_MS, createBoard, planTransition, splitGlyphs, widthGlyphs } from './planner.cjs';
export { A as AlphabetOption, B as Board, a as BoardCell, C as CellPlan, D as Direction, E as Easing, b as LOADING_OWN_WORD_MS, c as LOADING_WORDS, d as LOADING_WORD_MS, L as LoadingLength, e as LoadingOptions, P as Plan, S as SplitflapScript, f as SplitflapTransition, g as StaggerOrder, T as TransitionInput, l as loadingPlan } from './loading-O8rJF8xz.cjs';

declare class SplitflapBoard {
    private readonly host;
    private readonly canvas;
    private readonly ctx;
    private readonly label;
    private readonly strut;
    private readonly resizeObserver;
    private readonly motionQuery;
    /** Matches while the screen keeps its pixel density. */
    private densityQuery;
    private options;
    private board;
    private plannedKey;
    private plannedContentKey;
    private style;
    private cellWidth;
    /** The letters drawn for `shown`: in the case the CSS asks for. Events and the label keep the text. */
    private drawn;
    private plannedDrawn;
    private textGlyphs;
    private measured;
    private measuredKey;
    private visible;
    /** Width the host's container allows, or Infinity while the whole text fits. */
    private available;
    private requestedWidth;
    private asked;
    private maxWidth;
    private observedHeight;
    /** The host has no computed style yet (it is outside the document): shown once it has one. */
    private waiting;
    private resizeFrame;
    private dpr;
    /** Transition of the last plan: the settled look of `flip` (tiles) outlives its plan. */
    private styleTransition;
    /** Where each cell settled last, so the next plan widens or narrows it from there. */
    private modelWidths;
    private playback;
    private inFlightText;
    /** Loading words start over in a new font or room: nothing began or ended for the app. */
    private restarting;
    /** What moves is a loading word of the app's own: it sends no events. */
    private inFlightSilent;
    /** The app's own loading words, while they show; `word` counts through them. */
    private words;
    private word;
    private wordTimer;
    private wordMs;
    private generation;
    private frame;
    private destroyed;
    /** No 2D canvas (jsdom, happy-dom): the host just shows the text, so tests of an app run. */
    private readonly plain;
    constructor(host: HTMLElement, options: SplitflapOptions);
    /** Applies new options: a new text plans a transition from what is on screen. */
    update(options: SplitflapOptions): void;
    /** The text, or the loading word in its place. */
    private get shown();
    private updateWords;
    /** Plans and plays what `shown` turned into, if anything changed. */
    private show;
    /** Re-reads the host's CSS: call after a class or font change the board cannot observe. */
    refresh(): void;
    destroy(): void;
    private now;
    private onFonts;
    /** The page was zoomed, or the window moved to another screen: the letters are drawn anew. */
    private onDensity;
    private watchDensity;
    /** Whether the style changed; null when there is none to read, as outside the document. */
    private readStyle;
    /** The style key the canvas context holds now; a resize of the canvas resets the context. */
    private appliedFont;
    private readonly masks;
    private applyFont;
    /** A glyph's own advance in the board's font, as the page sets it. */
    private advance;
    /** The advance of a glyph as the canvas paints it. */
    private paintedAdvance;
    /** A feature may widen any glyph, as `tabular-nums` does Inter's hyphen. */
    private pageAdvance;
    /** The advance a glyph takes in a line: with tabular digits, every digit as wide as the widest. */
    private glyphWidth;
    /** How much closer (negative) or further apart the font sets two glyphs than their advances say. */
    private kerning;
    /** `tiered` and `uniform`: cells with room to spare. */
    private get steady();
    private get onText();
    /**
     * The room a settled glyph is drawn in: its own width where cells are as tight as the text — a
     * kerned «T» reaches over the «o» after it.
     */
    private drawnWidth;
    private alphabetWidths;
    private letterCase;
    private remeasure;
    private visibleGlyphCount;
    private onResize;
    /** How much of the text the container has room for, once the host has asked for its width. */
    private readRoom;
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
    /** Each cell as wide as the glyph it opens on: the starting text, as if it had been settled. */
    private freshWidths;
    private time;
    private startFrames;
    private stopFrames;
    private onFrame;
    private emitStart;
    private emitEnd;
    private finishInstantly;
    /** Ends what plays; false when the app's handler destroyed the board or gave it a newer text. */
    private takeOver;
    private interruptIfInFlight;
    /** The colour under the board: what a flap paints so the half it covers never shows through. */
    private surfaceColor;
    private render;
    private requestWidth;
    /** Sizes the canvas to the content plus room for the flaps. */
    private resize;
    private fillRect;
    /** Centred boards and tabular digits centre a glyph in its cell. */
    private centres;
    /** From the left of a cell to where the canvas paints the glyph. */
    private inset;
    /** `w`: the cell's width now. */
    private drawGlyph;
    /**
     * A glyph painted once in the board's font and colour, with room around its line for marks and
     * swashes that reach past it: fillText for every glyph of every frame was most of a drum's cost.
     */
    private glyphTile;
    /** Paints a glyph on its tile of `width` by `height` device pixels. */
    private paintGlyph;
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
