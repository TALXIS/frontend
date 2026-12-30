import { FitRow } from "@ui";
import { CardUi } from "../../ui";
import type { ICardTitleProps } from "../../ui/title";

const MIN_WIDTH = 80;

/** The card's title, which gives way before the other parts of its row do. */
export const CardTitle = (props: ICardTitleProps) => <FitRow.Item minWidth={MIN_WIDTH}>
    <CardUi.Title {...props} />
</FitRow.Item>;
