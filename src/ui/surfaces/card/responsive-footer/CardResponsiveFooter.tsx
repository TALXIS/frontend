import { useMemo } from "react";
import { getClassNames } from "@core";
import { useTheme } from "@theme";
import { FitRow, IFitRowProps } from "../../../layout";
import { getCardResponsiveFooterStyles } from "./styles";

/** Props for `Card.ResponsiveFooter`. */
export interface ICardResponsiveFooterProps extends Omit<IFitRowProps, 'children'> {
    /** A `Card.ResponsiveFooter.Start` and a `Card.ResponsiveFooter.End`. */
    children?: React.ReactNode;
}

const CardResponsiveFooterRoot = (props: ICardResponsiveFooterProps) => {
    const theme = useTheme();
    const styles = useMemo(() => getCardResponsiveFooterStyles(theme), [theme]);
    return <FitRow.Root {...props} className={getClassNames([styles.cardResponsiveFooter, props.className])} />;
};

/** A card footer fitted to its width: its parts shrink, then turn compact, then wrap. */
export const CardResponsiveFooter = Object.assign(CardResponsiveFooterRoot, {
    /** The parts drawn against the left, such as a status or a hint. */
    Start: FitRow.Start,
    /** The parts drawn against the right, such as a ribbon or buttons. */
    End: FitRow.End,
});
