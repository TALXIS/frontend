import { forwardRef, useMemo } from "react";
import { getClassNames } from "@core";
import { FlexComponents } from "../components";
import { FLEX_FILL_BOX_CLASS, FLEX_FILL_CLASS, FLEX_KEEP_HEIGHT_CLASS, FLEX_KEEP_WIDTH_CLASS, FLEX_OWN_WIDTH_CLASS } from "../constants";
import type { FlexAlign, FlexJustify, FlexOverflow, IFlexProps } from "../interfaces";
import { getFlexStyles, mergeFlexClassNames } from "../styles";

/** What `Flex.Root`, `Flex.Row` and `Flex.Column` share. */
export interface IFlexBoxBaseProps extends IFlexProps {
    /** The space between the children. */
    gap?: number | string;
    /** The space around the children, inside the box. */
    padding?: number | string;
    /** Where the children sit across the direction; `stretch` when left out. */
    align?: FlexAlign;
    /** Where the children sit along the direction; `start` when left out. */
    justify?: FlexJustify;
    /** It never gets narrower than this, unless its parent is. */
    minWidth?: number | string;
    /** It never gets lower than this. */
    minHeight?: number | string;
    /** Scrolls or cuts off what does not fit; left out, it runs over the edge. */
    overflow?: FlexOverflow;
}

type IFlexBoxProps = IFlexBoxBaseProps & {
    direction: 'row' | 'column';
    wrap?: boolean;
    /** Wins over `height`. */
    fill?: boolean;
    width?: string;
    height?: string;
};

/** The box `Flex.Root`, `Flex.Row` and `Flex.Column` draw. */
export const FlexBox = forwardRef<HTMLDivElement, IFlexBoxProps>((props, ref) => {
    const { direction, gap, padding, align, justify, wrap, fill, width, height, minWidth, minHeight, overflow, className, components: componentsProp, ...divProps } = props;
    const components = { ...FlexComponents, ...componentsProp };
    const boxClassName = useMemo(
        () => mergeFlexClassNames(direction === 'row' ? 'flexRow' : 'flexColumn', getFlexStyles({ direction, gap, padding, align, justify, wrap, fill, width, height, minWidth, minHeight, overflow }), className),
        [direction, gap, padding, align, justify, wrap, fill, width, height, minWidth, minHeight, overflow, className],
    );
    const isContent = !height || height === 'auto';
    const isHeightKept = !fill && (isContent ? overflow !== 'auto' : !height.includes('%'));
    const isWidthKept = !!width && width !== 'auto' && !width.includes('%');
    const isContentFill = fill && !overflow && minHeight === undefined;

    return components.onRender({
        ...divProps,
        ref,
        className: getClassNames([boxClassName, isHeightKept ? FLEX_KEEP_HEIGHT_CLASS : undefined, width ? FLEX_OWN_WIDTH_CLASS : undefined, isWidthKept ? FLEX_KEEP_WIDTH_CLASS : undefined, fill ? FLEX_FILL_BOX_CLASS : undefined, isContentFill ? FLEX_FILL_CLASS : undefined]),
    });
});
FlexBox.displayName = 'FlexBox';
