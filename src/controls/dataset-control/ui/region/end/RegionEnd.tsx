import { FitRow, IFitRowGroupProps } from "@ui";
import { toRegionItems } from "../items";

/** Props for `Header.End` and `Footer.End`. */
export interface IRegionEndProps extends Omit<IFitRowGroupProps, 'region' | 'children'> {
    /** The parts drawn against the right. */
    children?: React.ReactNode;
}

/** The right region; it draws no box of its own. */
export const RegionEnd = (props: IRegionEndProps) => <FitRow.Group {...props} region='end'>{toRegionItems(props.children)}</FitRow.Group>;
