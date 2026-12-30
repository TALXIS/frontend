import { useMemo } from "react";
import { getClassNames } from "@core";
import { useTheme } from "@theme";
import { FitRow, IFitRowProps } from "@ui";
import { RegionEnd, RegionStart, toRegionItems } from "../region";
import { getFooterStyles } from "./styles";

/** Props for the footer, as plain UI. */
export interface IFooterProps extends IFitRowProps {
    /** A `Footer.Start` and a `Footer.End`. */
    children?: React.ReactNode;
}

const FooterRoot = (props: IFooterProps) => {
    const theme = useTheme();
    const styles = useMemo(() => getFooterStyles(theme), [theme]);
    return <FitRow.Root {...props} className={getClassNames([styles.datasetControlFooter, props.className])}>{toRegionItems(props.children)}</FitRow.Root>;
};

/** The row below the records, holding the paging and the record count. */
export const Footer = Object.assign(FooterRoot, {
    /** The footer's left region. */
    Start: RegionStart,
    /** The footer's right region. */
    End: RegionEnd,
});
