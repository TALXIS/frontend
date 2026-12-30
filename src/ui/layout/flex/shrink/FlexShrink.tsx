import { forwardRef, useMemo } from "react";
import { getClassNames } from "@core";
import { FlexComponents } from "../components";
import { FLEX_SHRINK_CLASS } from "../constants";
import type { IFlexProps } from "../interfaces";
import { getFlexShrinkStyles, mergeFlexClassNames } from "../styles";

/** Props for `Flex.Shrink`. */
export interface IFlexShrinkProps extends IFlexProps {
    /** It never gets narrower than this, unless its parent is; `0` when left out. */
    minWidth?: number | string;
}

/** One part as wide as its content, which gives way before the parts beside it wrap or run over. */
export const FlexShrink = forwardRef<HTMLDivElement, IFlexShrinkProps>((props, ref) => {
    const { minWidth, className, components: componentsProp, ...divProps } = props;
    const components = { ...FlexComponents, ...componentsProp };
    const shrinkClassName = useMemo(() => mergeFlexClassNames('flexShrink', getFlexShrinkStyles(minWidth), className), [minWidth, className]);

    return components.onRender({ ...divProps, ref, className: getClassNames([shrinkClassName, FLEX_SHRINK_CLASS]) });
});
FlexShrink.displayName = 'Flex.Shrink';
