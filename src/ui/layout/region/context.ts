import { createContext, useContext } from "react";

/** A side of a header, footer or row. */
export type IRegion = 'start' | 'end';

export const RegionContext = createContext<IRegion | undefined>(undefined);

/** The side the component is in, or `undefined` outside both. */
export const useOptionalRegion = (): IRegion | undefined => useContext(RegionContext);
