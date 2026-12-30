import { forwardRef } from "react";
import { FlexBox, IFlexBoxBaseProps } from "../box";

/** Props for `Flex.Column`. */
export interface IFlexColumnProps extends IFlexBoxBaseProps {
    /** Takes all the space it is given, in equal parts with others that fill; as big as its content when left out. */
    fill?: boolean;
}

/** Stacks its children. */
export const FlexColumn = forwardRef<HTMLDivElement, IFlexColumnProps>((props, ref) => <FlexBox {...props} ref={ref} direction='column' />);
FlexColumn.displayName = 'Flex.Column';
