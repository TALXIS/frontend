import { useMemo } from "react";
import { getClassNames } from "@core";
import { FitRow, IFitRowProps } from "../../../layout";
import { getCardResponsiveHeaderStyles } from "./styles";

/** Props for `Card.ResponsiveHeader`. */
export interface ICardResponsiveHeaderProps extends Omit<IFitRowProps, 'children'> {
    /** A `Card.ResponsiveHeader.Start` and a `Card.ResponsiveHeader.End`. */
    children?: React.ReactNode;
}

const CardResponsiveHeaderRoot = (props: ICardResponsiveHeaderProps) => {
    const styles = useMemo(() => getCardResponsiveHeaderStyles(), []);
    return <FitRow.Root {...props} className={getClassNames([styles.cardResponsiveHeader, props.className])} />;
};

/** A card header fitted to its width: its parts shrink, then turn compact, then wrap. */
export const CardResponsiveHeader = Object.assign(CardResponsiveHeaderRoot, {
    /** The parts drawn against the left, such as the title. */
    Start: FitRow.Start,
    /** The parts drawn against the right, such as a ribbon or buttons. */
    End: FitRow.End,
});
