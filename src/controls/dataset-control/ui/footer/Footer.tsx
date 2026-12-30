import { FooterBox, IFooterBoxProps } from "../footer-box";
import { RegionEnd, RegionRow, RegionStart } from "../region";

/** Props for the footer, as plain UI. */
export interface IFooterProps extends IFooterBoxProps {
    /** A `Footer.Start` and a `Footer.End`. */
    children?: React.ReactNode;
}

const FooterRoot = (props: IFooterProps) => <FooterBox {...props}>
    <RegionRow>{props.children}</RegionRow>
</FooterBox>;

/** The row below the records, holding the paging and the record count. */
export const Footer = Object.assign(FooterRoot, {
    /** The footer's left region. */
    Start: RegionStart,
    /** The footer's right region. */
    End: RegionEnd,
});
