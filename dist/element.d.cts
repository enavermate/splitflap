import { AlphabetOption, LoadingLength } from './index.cjs';

declare const Base: typeof HTMLElement;
type SplitflapTransitionEndDetail = {
    text: string;
    interrupted: boolean;
};
/**
 * `<split-flap text="GATE A3" transition="flip"></split-flap>`. Without a `text` attribute the
 * element's own text is the board's. Styled with CSS like text: font, colour, letter spacing.
 * Fires `splitflap-transition-start` and `splitflap-transition-end` (`detail.interrupted`).
 */
declare class SplitflapElement extends Base {
    static observedAttributes: string[];
    private board;
    private ownText;
    private alphabetValue;
    private loadingLengthValue;
    private loadingWordsValue;
    private scheduled;
    get text(): string;
    set text(value: string);
    /** As a property too, for `{ letters }` without encoding. */
    get alphabet(): AlphabetOption | undefined;
    set alphabet(value: AlphabetOption | undefined);
    get loadingLength(): LoadingLength | undefined;
    set loadingLength(value: LoadingLength | undefined);
    /** As a property too, for words with commas in them. */
    get loadingWords(): readonly string[] | undefined;
    set loadingWords(value: readonly string[] | undefined);
    get loading(): boolean;
    set loading(value: boolean);
    connectedCallback(): void;
    private mount;
    disconnectedCallback(): void;
    attributeChangedCallback(): void;
    /** Re-reads the CSS after a change the board cannot observe (a class toggled, a font loaded). */
    refresh(): void;
    private schedule;
    private options;
}
declare global {
    interface HTMLElementTagNameMap {
        'split-flap': SplitflapElement;
    }
}

export { SplitflapElement };
export type { SplitflapTransitionEndDetail };
