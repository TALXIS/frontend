import { FitRow } from "@ui";
import { toFitRowParts } from "@ui/layout/fit-row/toFitRowParts";
import { CardUi } from "../../ui";
import type { ICardHeaderProps as ICardHeaderUiProps } from "../../ui/header";

/** Props for `Card.Header`. */
export interface ICardHeaderProps extends ICardHeaderUiProps {
    /** A `Card.Header.Start` and a `Card.Header.End`. */
    children?: React.ReactNode;
}

const CardHeaderRoot = (props: ICardHeaderProps) => <CardUi.Header {...props}>
    <FitRow.Root>{toFitRowParts(props.children)}</FitRow.Root>
</CardUi.Header>;

/** The row at the top of the card, its start and end apart. */
export const CardHeader = Object.assign(CardHeaderRoot, {
    /** The start, holding the title. */
    Start: FitRow.Start,
    /** The end, such as its buttons. */
    End: FitRow.End,
});
