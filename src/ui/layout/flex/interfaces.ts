import type { IFlexComponents } from "./components";

/** What every `Flex` block takes: the props of a `div`, put on the one element it draws. */
export interface IFlexProps extends React.HTMLAttributes<HTMLDivElement> {
    /** Replacements for its slots. */
    components?: Partial<IFlexComponents>;
}

/** Where the children sit across the direction they are laid out in. */
export type FlexAlign = 'start' | 'center' | 'end' | 'stretch' | 'baseline';

/** Where the children sit along the direction they are laid out in. */
export type FlexJustify = 'start' | 'center' | 'end' | 'space-between';

/** What does not fit: `auto` scrolls, `hidden` is cut off. */
export type FlexOverflow = 'auto' | 'hidden';
