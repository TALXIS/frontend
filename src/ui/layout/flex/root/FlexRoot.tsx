import { forwardRef } from "react";
import { FlexBox, IFlexBoxBaseProps } from "../box";

/** Props for `Flex.Root`. */
export interface IFlexRootProps extends IFlexBoxBaseProps {
    /** Stacks its children or puts them side by side; `column` when left out. */
    direction?: 'row' | 'column';
    /** Such as `300px` or `50%`; left out, it takes its parent's space. */
    width?: string;
    /** Such as `400px`, or `auto` for as tall as its content; left out, it takes its parent's space. */
    height?: string;
}

/** Starts a layout, as big as its parent or as high as it is told to be. */
export const FlexRoot = forwardRef<HTMLDivElement, IFlexRootProps>((props, ref) => {
    const { direction = 'column', ...boxProps } = props;
    return <FlexBox {...boxProps} ref={ref} direction={direction} fill={!props.height} />;
});
FlexRoot.displayName = 'Flex.Root';
