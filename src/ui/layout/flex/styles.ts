import { IRawStyle, mergeStyles } from "@fluentui/react";
import { FLEX_FILL_BOX_CLASS, FLEX_FILL_CLASS, FLEX_KEEP_HEIGHT_CLASS, FLEX_KEEP_WIDTH_CLASS, FLEX_OWN_WIDTH_CLASS, FLEX_SHRINK_CLASS } from "./constants";
import type { FlexAlign, FlexJustify, FlexOverflow } from "./interfaces";

type Length = number | string;

const POSITIONS = {
    start: 'flex-start',
    center: 'center',
    end: 'flex-end',
    stretch: 'stretch',
    baseline: 'baseline',
    'space-between': 'space-between',
};

const HIDDEN_BOXES: IRawStyle = {
    //the box's own `display` beats the browser's rule for `hidden`
    '&[hidden]': {
        display: 'none',
    },
    //a Fluent layer leaves an empty span where it renders, which a gap would make room for
    '& > .ms-layer': {
        display: 'none',
    },
};

//a minimum wider than the parent, such as on a phone, gives way to it
const getMinWidth = (minWidth: Length): string => `min(${typeof minWidth === 'number' ? `${minWidth}px` : minWidth}, 100%)`;

/** What {@link getFlexStyles} lays a box out by. */
export interface IFlexStylesParameters {
    direction: 'row' | 'column';
    gap?: Length;
    padding?: Length;
    align?: FlexAlign;
    justify?: FlexJustify;
    wrap?: boolean;
    fill?: boolean;
    width?: string;
    height?: string;
    minWidth?: Length;
    minHeight?: Length;
    overflow?: FlexOverflow;
}

const getSizeStyles = ({ fill, width, height, minWidth, minHeight }: IFlexStylesParameters): IRawStyle => fill ? {
    width,
    //the percentage follows the content in a parent without a height, where 0 would collapse
    flex: '1 1 0%',
    //for a parent that is no flex box
    height: '100%',
    minWidth: minWidth === undefined ? 0 : getMinWidth(minWidth),
    minHeight: minHeight ?? 0,
} : {
    width,
    height,
    //lets a box with a percentage width or height shrink beside others
    minWidth: minWidth === undefined ? (width && width !== 'auto' ? 0 : undefined) : getMinWidth(minWidth),
    minHeight: minHeight ?? (height && height !== 'auto' ? 0 : undefined),
};

/** The CSS of a `Flex.Root`, `Flex.Row` or `Flex.Column`, for a box another library draws. */
export const getFlexStyles = (parameters: IFlexStylesParameters): IRawStyle => {
    const { direction, gap, padding, align, justify, wrap, overflow } = parameters;
    return {
        ...HIDDEN_BOXES,
        display: 'flex',
        flexDirection: direction,
        flexWrap: wrap ? 'wrap' : undefined,
        gap,
        padding,
        alignItems: align && POSITIONS[align],
        justifyContent: justify && POSITIONS[justify],
        overflow,
        boxSizing: 'border-box',
        ...getSizeStyles(parameters),
        ...(direction === 'column' ? {
            [`& > .${FLEX_KEEP_HEIGHT_CLASS}`]: {
                flexShrink: 0,
            },
            //its own growth is for the width of a row
            [`& > .${FLEX_SHRINK_CLASS}`]: {
                flex: '0 1 auto',
            },
        } : {
            //in a row without a height, the percentage would keep it from stretching
            [`& > .${FLEX_FILL_BOX_CLASS}`]: {
                height: 'auto',
            },
            [`& > .${FLEX_OWN_WIDTH_CLASS}`]: {
                flex: '0 1 auto',
            },
            [`& > .${FLEX_KEEP_WIDTH_CLASS}`]: {
                flexShrink: 0,
            },
        }),
        //otherwise its content would run over the parts after it
        ...(direction === 'column' && overflow === 'auto' ? {
            [`& > .${FLEX_FILL_CLASS}`]: {
                minHeight: 'min-content',
            },
        } : {}),
    };
};

/** What {@link getFlexFillStyles} lays a box out by. */
export interface IFlexFillStylesParameters {
    grow?: number;
    padding?: Length;
    minWidth?: Length;
    minHeight?: Length;
    overflow?: FlexOverflow;
}

/** The CSS of a `Flex.Fill`, for a box another library draws. */
export const getFlexFillStyles = ({ grow = 1, padding, minWidth = 0, minHeight = 0, overflow }: IFlexFillStylesParameters = {}): IRawStyle => ({
    //the percentage follows the content in a parent without a height, where 0 would collapse
    flex: `${grow} 1 0%`,
    minWidth: minWidth === 0 ? 0 : getMinWidth(minWidth),
    minHeight,
    padding,
    overflow,
    boxSizing: 'border-box',
});

export const getFlexShrinkStyles = (minWidth: Length = 0): IRawStyle => ({
    ...HIDDEN_BOXES,
    display: 'flex',
    alignItems: 'center',
    boxSizing: 'border-box',
    //the high grow factor hands it the free space ahead of a part that fills
    flex: '1000 1 0',
    maxWidth: 'max-content',
    minWidth: minWidth === 0 ? 0 : getMinWidth(minWidth),
    '& > *': {
        minWidth: 0,
    },
});

/** One class of a block's own CSS and the classes it was given, which win over it. */
export const mergeFlexClassNames = (name: string, styles: IRawStyle, className?: string): string => mergeStyles({ displayName: name }, styles, className);
