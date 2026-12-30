import { IRegion, useOptionalRegion } from "@ui";

/** Which side of the header or footer a part is in. */
export type IDatasetControlRegion = IRegion;

/** The side of the header or footer the part is in; `undefined` outside both regions. */
export const useDatasetControlRegion = (): IDatasetControlRegion | undefined => useOptionalRegion();
