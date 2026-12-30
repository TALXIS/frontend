import { FitRowGroup, IFitRowGroupProps } from "../group";
import { toFitRowItems } from "../toFitRowItems";

/** Props for `FitRow.End`. */
export interface IFitRowEndProps extends Omit<IFitRowGroupProps, 'region' | 'children'> {
    /** The parts drawn against the right, each put in a `FitRow.Item` unless it is one. */
    children?: React.ReactNode;
}

/** The parts on the right of a `FitRow`, a `FitRow.Group` that takes anything. */
export const FitRowEnd = (props: IFitRowEndProps) => <FitRowGroup {...props} region='end'>{toFitRowItems(props.children)}</FitRowGroup>;
