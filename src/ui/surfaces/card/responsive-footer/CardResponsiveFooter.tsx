import { useMemo } from "react";
import { getClassNames } from "@core";
import { useTheme } from "@theme";
import { ResponsiveRow, IResponsiveRowProps } from "../../../layout";
import { getCardResponsiveFooterStyles } from "./styles";

/** Props for `Card.ResponsiveFooter`. */
export interface ICardResponsiveFooterProps extends Omit<IResponsiveRowProps, 'children'> {
    /** A `Card.ResponsiveFooter.Start` and a `Card.ResponsiveFooter.End`. */
    children?: React.ReactNode;
}

const CardResponsiveFooterRoot = (props: ICardResponsiveFooterProps) => {
    const theme = useTheme();
    const styles = useMemo(() => getCardResponsiveFooterStyles(theme), [theme]);
    return <ResponsiveRow.Root {...props} className={getClassNames([styles.cardResponsiveFooter, props.className])} />;
};

/** A card footer fitted to its width: its parts shrink, then turn compact, then wrap. */
export const CardResponsiveFooter = Object.assign(CardResponsiveFooterRoot, {
    /** The parts drawn against the left, such as a status or a hint. */
    Start: ResponsiveRow.Start,
    /** The parts drawn against the right, such as a ribbon or buttons. */
    End: ResponsiveRow.End,
});
