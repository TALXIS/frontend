import { MapUi } from "../../ui";
import type { ILegendProps } from "../../ui/legend";
import { LegendItem } from "./item";

const LegendRoot = (props: ILegendProps) => <MapUi.Legend {...props} />;

/** Says what the pins' colours mean; `Map.Overlay` puts it in a corner. */
export const Legend = Object.assign(LegendRoot, {
    /** One colour and what it means. */
    Item: LegendItem,
});
