import * as react from 'react';
import { HTMLAttributes, CSSProperties, ReactNode } from 'react';
import { SplitflapOptions, TurnTextOptions } from './index.cjs';
export { a as SplitflapCellWidth, b as SplitflapSteadyCellWidth, c as SplitflapTransitionEndEvent, e as SplitflapTransitionStartEvent } from './turn-CREUspht.cjs';
import './loading-O8rJF8xz.cjs';

type SpanAttributes = Omit<HTMLAttributes<HTMLSpanElement>, 'children' | 'onTransitionStart' | 'onTransitionEnd'>;
type SplitflapProps = SplitflapOptions & Omit<SpanAttributes, 'style'> & {
    /** Styled like text: font, colour and letter spacing come from here or the CSS around it. */
    style?: CSSProperties;
};
/**
 * Split-flap text: every changed letter rolls, flips or flickers into place. Renders a `<span>`
 * holding the text, so server rendering, search and screen readers see plain text, and draws
 * the board over it once mounted.
 */
declare function Splitflap(props: SplitflapProps): react.JSX.Element;
type SplitflapTextProps = TurnTextOptions & SpanAttributes & {
    /** The words; a change of them turns. */
    text: string;
    /** What to render for them, when plain text is not enough: a link, an underline. */
    children?: ReactNode;
};
/**
 * Plain text that turns when it changes: the `<span>` holds real text all the time, and a board
 * exists over it only while the letters move. For pages with many words, any of which may change.
 * The new text takes its room at once, so its neighbours never move.
 */
declare function SplitflapText({ children, ...props }: SplitflapTextProps): react.JSX.Element;

export { Splitflap, SplitflapText };
export type { SplitflapProps, SplitflapTextProps };
