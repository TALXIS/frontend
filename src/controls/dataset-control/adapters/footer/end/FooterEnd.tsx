import { IFooterEndComponents } from "../../../ui/footer/end";
import { RegionContext } from "@ui/layout/responsive-row/context";
import { DatasetControlUi } from "../../../ui";

/** Props for `DatasetControl.Footer.End`. */
export interface IFooterEndProps {
    /** The parts drawn against the right. */
    children?: React.ReactNode;
    /** Added to the region's box. */
    className?: string;
    /** Replacements for the region's slots. */
    components?: Partial<IFooterEndComponents>;
}

/** The footer's right region, such as for the paging. */
export const FooterEnd = (props: IFooterEndProps) => <RegionContext.Provider value="end">
    <DatasetControlUi.Footer.End {...props} />
</RegionContext.Provider>;
