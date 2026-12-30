import { FitRowEnd } from "./end";
import { FitRowGroup } from "./group";
import { FitRowItem } from "./item";
import { FitRowStart } from "./start";

/** What `FitRow.Root` takes as its children. */
export const FIT_ROW_PARTS = { 'FitRow.Item': FitRowItem, 'FitRow.Group': FitRowGroup, 'FitRow.Start': FitRowStart, 'FitRow.End': FitRowEnd };
