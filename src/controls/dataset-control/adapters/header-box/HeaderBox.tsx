import { useDatasetControl } from "../root/context";
import { DatasetControlUi } from "../../ui";
import type { IHeaderBoxComponents } from "../../ui/header-box";

/** Props for `DatasetControl.HeaderBox`. */
export interface IHeaderBoxProps {
    /** What the header holds, laid out by itself, such as in a `FitRow`. */
    children?: React.ReactNode;
    /** Added to the header's box. */
    className?: string;
    /** Replacements for the header's slots. */
    components?: Partial<IHeaderBoxComponents>;
}

/** The space above the records with no layout of its own, for a header other than `DatasetControl.Header`. */
export const HeaderBox = (props: IHeaderBoxProps) => {
    const runtime = useDatasetControl();
    return <DatasetControlUi.HeaderBox isPadded={runtime.getHeight() === '100%'} {...props} />;
};
