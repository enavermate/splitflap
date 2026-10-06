import * as react from 'react';
import { HTMLAttributes, CSSProperties } from 'react';
import { S as SplitflapOptions } from './options-CJ_y4hYn.cjs';
export { a as SplitflapCellWidth, b as SplitflapSteadyCellWidth, c as SplitflapTransitionEndEvent, e as SplitflapTransitionStartEvent } from './options-CJ_y4hYn.cjs';
import './loading-CWmzHYLW.cjs';

type SplitflapProps = SplitflapOptions & Omit<HTMLAttributes<HTMLSpanElement>, 'children' | 'style'> & {
    /** Styled like text: font, colour and letter spacing come from here or the CSS around it. */
    style?: CSSProperties;
};
/**
 * Split-flap text: every changed letter rolls, flips or flickers into place. Renders a `<span>`
 * holding the text, so server rendering, search and screen readers see plain text, and draws
 * the board over it once mounted.
 */
declare function Splitflap(props: SplitflapProps): react.JSX.Element;

export { Splitflap, type SplitflapProps };
