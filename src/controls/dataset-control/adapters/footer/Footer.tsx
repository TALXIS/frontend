import { FitRow } from "@ui";
import { toFitRowParts } from "@ui/layout/fit-row/toFitRowParts";
import { DatasetControlUi } from "../../ui";
import type { IFooterComponents } from "../../ui/footer";

/** Props for `DatasetControl.Footer`. */
export interface IFooterProps {
    /** `Footer.Start` and `Footer.End`. */
    children?: React.ReactNode;
    /** Added to the footer's box. */
    className?: string;
    /** Replacements for the footer's slots. */
    components?: Partial<IFooterComponents>;
}

const FooterRoot = (props: IFooterProps) => <DatasetControlUi.Footer {...props}>
    <FitRow.Root>{toFitRowParts(props.children)}</FitRow.Root>
</DatasetControlUi.Footer>;

/** The row below the records, with `Start` and `End` regions for its parts. */
export const Footer = Object.assign(FooterRoot, {
    /** The footer's left region, such as for the record count. */
    Start: FitRow.Start,
    /** The footer's right region, such as for the paging. */
    End: FitRow.End,
});
