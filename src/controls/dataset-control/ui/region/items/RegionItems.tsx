import { toRegionItems } from "./toRegionItems";

/** Wraps each child in a `FitRow.Item`, so the row can hide them one by one. */
export const RegionItems = (props: { children?: React.ReactNode }) => <>{toRegionItems(props.children)}</>;
