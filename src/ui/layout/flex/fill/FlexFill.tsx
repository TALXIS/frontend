import { forwardRef, useMemo } from "react";
import { getClassNames } from "@core";
import { FlexComponents } from "../components";
import { FLEX_FILL_CLASS } from "../constants";
import type { FlexOverflow, IFlexProps } from "../interfaces";
import { getFlexFillStyles, mergeFlexClassNames } from "../styles";

/** Props for `Flex.Fill`. */
export interface IFlexFillProps extends IFlexProps {
    /** Its share beside others that fill: `2` takes twice as much as `1`, the default. */
    grow?: number;
    /** It never gets narrower than this, unless its parent is; `0` when left out. */
    minWidth?: number | string;
    /** It never gets lower than this; `0` when left out. */
    minHeight?: number | string;
    /** The space around the content, inside the box. */
    padding?: number | string;
    /** Scrolls or cuts off what does not fit; left out, it runs over the edge. */
    overflow?: FlexOverflow;
}

/** A plain box in a `Flex.Row` or `Flex.Column` that takes the space the others leave. */
export const FlexFill = forwardRef<HTMLDivElement, IFlexFillProps>((props, ref) => {
    const { grow, minWidth, minHeight, padding, overflow, className, components: componentsProp, ...divProps } = props;
    const components = { ...FlexComponents, ...componentsProp };
    const fillClassName = useMemo(
        () => mergeFlexClassNames('flexFill', getFlexFillStyles({ grow, minWidth, minHeight, padding, overflow }), className),
        [grow, minWidth, minHeight, padding, overflow, className],
    );
    const isContentFill = !overflow && minHeight === undefined;

    return components.onRender({ ...divProps, ref, className: getClassNames([fillClassName, isContentFill ? FLEX_FILL_CLASS : undefined]) });
});
FlexFill.displayName = 'Flex.Fill';
