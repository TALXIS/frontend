import { DatasetControlUi } from "../../../ui";
import { IRegionStartComponents } from "../../../ui/region";

/** Props for `DatasetControl.Header.Start`. */
export interface IHeaderStartProps {
    /** The parts drawn against the left. */
    children?: React.ReactNode;
    /** Added to the region's box. */
    className?: string;
    /** Replacements for the region's slots. */
    components?: Partial<IRegionStartComponents>;
}

/** The header's left region, such as for the view switcher. */
export const HeaderStart = (props: IHeaderStartProps) => <DatasetControlUi.Header.Start {...props} />;
