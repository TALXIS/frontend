import { createContext, RefObject, useContext, useMemo } from "react";

/** Which side of the row a part is in. */
export type IFitRowRegion = 'start' | 'end';

/** What a part inside a fit row can read and ask of it. */
export interface IFitRow {
    /** The side the part is in; `undefined` outside both. */
    region?: IFitRowRegion;
    /** Hides everything in the row except the part calling it. */
    showOnly: () => void;
    /** Shows everything `showOnly` hid. */
    showAll: () => void;
}

export const SetIsolatedItemContext = createContext<((element?: Element) => void) | undefined>(undefined);

export const IsolatedItemContext = createContext<Element | undefined>(undefined);

export const ItemContext = createContext<RefObject<HTMLDivElement> | undefined>(undefined);

export const RegionContext = createContext<IFitRowRegion | undefined>(undefined);

/** The fit row the component is inside of, or `undefined` outside one. */
export const useOptionalFitRow = (): IFitRow | undefined => {
    const setIsolated = useContext(SetIsolatedItemContext);
    const itemRef = useContext(ItemContext);
    const region = useContext(RegionContext);
    return useMemo(() => setIsolated && {
        region,
        showOnly: () => setIsolated(itemRef?.current ?? undefined),
        showAll: () => setIsolated(undefined),
    }, [setIsolated, itemRef, region]);
};
