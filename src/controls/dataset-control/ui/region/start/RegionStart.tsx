import { FitRow, IFitRowGroupProps } from "@ui";
import { toRegionItems } from "../items";

/** Props for `Header.Start` and `Footer.Start`. */
export interface IRegionStartProps extends Omit<IFitRowGroupProps, 'region' | 'children'> {
    /** The parts drawn against the left. */
    children?: React.ReactNode;
}

/** The left region; it draws no box of its own. */
export const RegionStart = (props: IRegionStartProps) => <FitRow.Group {...props} region='start'>{toRegionItems(props.children)}</FitRow.Group>;
