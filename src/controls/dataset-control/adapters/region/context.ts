import { useContext } from "react";
import type { IResponsiveRowRegion } from "@ui";
import { RegionContext } from "@ui/layout/responsive-row/context";

/** Which side of the header or footer a part is in. */
export type IDatasetControlRegion = IResponsiveRowRegion;

/** The side of the header or footer the part is in; `undefined` outside both regions. */
export const useDatasetControlRegion = (): IDatasetControlRegion | undefined => useContext(RegionContext);
