import { FitRow } from "@ui";
import { HeaderBox, IHeaderBoxProps } from "../header-box";
import { RegionEnd, RegionItems, RegionRow, RegionStart } from "../region";
import { HeaderButton } from "./button";

/** Props for the header, as plain UI. */
export interface IHeaderProps extends IHeaderBoxProps {
    /** A `Header.Start` and a `Header.End`. */
    children?: React.ReactNode;
}

const HeaderRoot = (props: IHeaderProps) => <HeaderBox {...props}>
    <RegionRow>{props.children}</RegionRow>
</HeaderBox>;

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
