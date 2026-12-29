import { MapUi } from "../../../ui";
import type { ILegendItemProps } from "../../../ui/legend/item";

/** One row of the legend: a colour and what it means. */
export const LegendItem = (props: ILegendItemProps) => <MapUi.Legend.Item {...props} />;
