import { useMemo } from "react";
import { getClassNames } from "@core";
import { useTheme } from "@theme";
import { ResponsiveRow, IResponsiveRowProps } from "@ui";
import { getFooterStyles } from "./styles";

/** Props for the footer, as plain UI. */
export interface IFooterProps extends IResponsiveRowProps { }

const FooterRoot = (props: IFooterProps) => {
    const theme = useTheme();
    const styles = useMemo(() => getFooterStyles(theme), [theme]);
    return <ResponsiveRow.Root {...props} className={getClassNames([styles.datasetControlFooter, props.className])} />;
};

/** The row below the records, holding the paging and the record count. */
export const Footer = Object.assign(FooterRoot, {
    /** The footer's left region. */
    Start: ResponsiveRow.Start,
    /** The footer's right region. */
    End: ResponsiveRow.End,
});
