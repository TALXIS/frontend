import { useMemo } from "react";
import { getClassNames } from "@core";
import { ResponsiveRow, IResponsiveRowProps } from "../../../layout";
import { getCardResponsiveHeaderStyles } from "./styles";

/** Props for `Card.ResponsiveHeader`. */
export interface ICardResponsiveHeaderProps extends Omit<IResponsiveRowProps, 'children'> {
    /** A `Card.ResponsiveHeader.Start` and a `Card.ResponsiveHeader.End`. */
    children?: React.ReactNode;
}

const CardResponsiveHeaderRoot = (props: ICardResponsiveHeaderProps) => {
    const styles = useMemo(() => getCardResponsiveHeaderStyles(), []);
    return <ResponsiveRow.Root {...props} className={getClassNames([styles.cardResponsiveHeader, props.className])} />;
};

/** A card header fitted to its width: its parts shrink, then turn compact, then wrap. */
export const CardResponsiveHeader = Object.assign(CardResponsiveHeaderRoot, {
    /** The parts drawn against the left, such as the title. */
    Start: ResponsiveRow.Start,
    /** The parts drawn against the right, such as a ribbon or buttons. */
    End: ResponsiveRow.End,
});
