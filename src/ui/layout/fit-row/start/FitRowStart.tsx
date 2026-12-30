import { FitRowGroup, IFitRowGroupProps } from "../group";
import { toFitRowItems } from "../toFitRowItems";

/** Props for `FitRow.Start`. */
export interface IFitRowStartProps extends Omit<IFitRowGroupProps, 'region' | 'children'> {
    /** The parts drawn against the left, each put in a `FitRow.Item`. */
    children?: React.ReactNode;
}

/** The parts on the left of a `FitRow`, a `FitRow.Group` that takes anything. */
export const FitRowStart = (props: IFitRowStartProps) => <FitRowGroup {...props} region='start'>{toFitRowItems(props.children)}</FitRowGroup>;
