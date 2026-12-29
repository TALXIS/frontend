import { useMemo } from "react";
import { getClassNames } from "@core";
import { ResponsiveRow, IResponsiveRowProps } from "@ui";
import { HeaderButton } from "./button";
import { getHeaderStyles } from "./styles";

/** Props for the header, as plain UI. */
export interface IHeaderProps extends IResponsiveRowProps {
    /** Insets the row from the edges, for a control that fills its parent. */
    isPadded?: boolean;
}

const HeaderRoot = (props: IHeaderProps) => {
    const { isPadded, className, ...rowProps } = props;
    const styles = useMemo(() => getHeaderStyles(!!isPadded), [isPadded]);

    return <ResponsiveRow.Root {...rowProps} className={getClassNames([styles.datasetControlHeader, className])} />;
};

/** The row above the records, holding the view switcher, ribbon, quick find and other commands. */
export const Header = Object.assign(HeaderRoot, {
    /** The header's left region. */
    Start: ResponsiveRow.Start,
    /** The header's right region. */
    End: ResponsiveRow.End,
    /** A button in the header, with the `CommandButton` its slot draws. */
    Button: HeaderButton,
    /** The box around one child of a region, hidden while another part has the header. */
    Item: ResponsiveRow.Item,
    /** Wraps each child in an `Item`. */
    Items: ResponsiveRow.Items,
});
