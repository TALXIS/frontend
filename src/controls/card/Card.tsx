import { CardUi } from "./ui";
import type { ICardProps as ICardUiProps } from "./ui/container";

/** Props for `Card.Root`. */
export interface ICardProps extends ICardUiProps {
    /** A `Card.Header`, a `Card.Body` and a `Card.Footer`, in any combination. */
    children?: React.ReactNode;
}

/** A card with the look of a form section, composed of a header, a body and a footer. */
export const CardRoot = (props: ICardProps) => <CardUi.Container {...props} />;
