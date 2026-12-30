import { DatasetControlUi } from "../../ui";
import type { IFooterBoxComponents } from "../../ui/footer-box";

/** Props for `DatasetControl.FooterBox`. */
export interface IFooterBoxProps {
    /** What the footer holds, laid out by itself, such as in a `FitRow`. */
    children?: React.ReactNode;
    /** Added to the footer's box. */
    className?: string;
    /** Replacements for the footer's slots. */
    components?: Partial<IFooterBoxComponents>;
}

/** The space below the records with no layout of its own, for a footer other than `DatasetControl.Footer`. */
export const FooterBox = (props: IFooterBoxProps) => <DatasetControlUi.FooterBox {...props} />;
