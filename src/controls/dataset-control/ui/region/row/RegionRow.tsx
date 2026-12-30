import { useMemo } from "react";
import { FitRow } from "@ui";
import { toRegionItems } from "../items";
import { getRegionRowStyles } from "./styles";

export interface IRegionRowProps {
    /** The regions, or parts straight in the row. */
    children?: React.ReactNode;
}

/** The `FitRow` a header or footer keeps its regions in. */
export const RegionRow = (props: IRegionRowProps) => {
    const styles = useMemo(() => getRegionRowStyles(), []);
    return <FitRow.Root className={styles.regionRow}>{toRegionItems(props.children)}</FitRow.Root>;
};
