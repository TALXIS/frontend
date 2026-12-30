import { forwardRef } from "react";
import { FlexBox, IFlexBoxBaseProps } from "../box";

/** Props for `Flex.Row`. */
export interface IFlexRowProps extends IFlexBoxBaseProps {
    /** Continues on the next line when the children no longer fit; only a child with a `minWidth` or a width of its own wraps. */
    wrap?: boolean;
    /** Takes all the space it is given, in equal parts with others that fill; as big as its content when left out. */
    fill?: boolean;
}

/** Puts its children side by side. */
export const FlexRow = forwardRef<HTMLDivElement, IFlexRowProps>((props, ref) => <FlexBox {...props} ref={ref} direction='row' />);
FlexRow.displayName = 'Flex.Row';
