import { useContext } from "react";
import type { IFitRowRegion } from "@ui";
import { RegionContext } from "@ui/layout/fit-row/context";

/** Which side of the header or footer a part is in. */
export type IDatasetControlRegion = IFitRowRegion;

/** The side of the header or footer the part is in; `undefined` outside both regions. */
export const useDatasetControlRegion = (): IDatasetControlRegion | undefined => useContext(RegionContext);
