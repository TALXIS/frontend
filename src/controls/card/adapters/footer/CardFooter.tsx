import { FitRow } from "@ui";
import { toFitRowItems } from "@ui/layout/fit-row/toFitRowItems";
import { CardUi } from "../../ui";
import type { ICardFooterProps as ICardFooterUiProps } from "../../ui/footer";

/** Props for `Card.Footer`. */
export interface ICardFooterProps extends ICardFooterUiProps {
    /** A `Card.Footer.Start` and a `Card.Footer.End`. */
    children?: React.ReactNode;
}

const CardFooterRoot = (props: ICardFooterProps) => <CardUi.Footer {...props}>
    <FitRow.Root>{toFitRowItems(props.children)}</FitRow.Root>
</CardUi.Footer>;

/** The row at the bottom of the card, its start and end apart. */
export const CardFooter = Object.assign(CardFooterRoot, {
    /** The start, such as a status or a hint. */
    Start: FitRow.Start,
    /** The end, such as its buttons. */
    End: FitRow.End,
});
