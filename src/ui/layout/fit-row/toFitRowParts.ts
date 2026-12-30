import { FIT_ROW_PARTS } from "./parts";
import { toFitRowItems } from "./toFitRowItems";

/** Puts each child that `FitRow.Root` does not take in a `FitRow.Item`. */
export const toFitRowParts = (children: React.ReactNode) => toFitRowItems(children, Object.values(FIT_ROW_PARTS));
