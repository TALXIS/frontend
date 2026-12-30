import { useMemo } from "react";
import { getClassNames } from "@core";
import { FitRow, IFitRowProps } from "@ui";
import { RegionEnd, RegionItems, RegionStart, toRegionItems } from "../region";
import { HeaderButton } from "./button";
import { getHeaderStyles } from "./styles";

/** Props for the header, as plain UI. */
export interface IHeaderProps extends IFitRowProps {
    /** A `Header.Start` and a `Header.End`. */
    children?: React.ReactNode;
    /** Insets the row from the edges, for a control that fills its parent. */
    isPadded?: boolean;
}

const HeaderRoot = (props: IHeaderProps) => {
    const { isPadded, className, children, ...rowProps } = props;
    const styles = useMemo(() => getHeaderStyles(!!isPadded), [isPadded]);

    return <FitRow.Root {...rowProps} className={getClassNames([styles.datasetControlHeader, className])}>{toRegionItems(children)}</FitRow.Root>;
};

/** The row above the records, holding the view switcher, ribbon, quick find and other commands. */
export const Header = Object.assign(HeaderRoot, {
    /** The header's left region. */
    Start: RegionStart,
    /** The header's right region. */
    End: RegionEnd,
    /** A button in the header, with the `CommandButton` its slot draws. */
    Button: HeaderButton,
    /** The box around one child of a region, hidden while another part has the header. */
    Item: FitRow.Item,
    /** Wraps each child in an `Item`. */
    Items: RegionItems,
});
