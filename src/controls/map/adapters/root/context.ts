import React from "react";
import { IDataProviderEventListeners, IRecord } from "@talxis/client-libraries";
import { useContextWithNullCheck, useEventEmitter, useRerender } from "@core";
import type { IMap } from "../../runtime/MapRuntime";
import type { IMapModuleMap, IPoint } from "../../interfaces";

export const MapContext = React.createContext<IMap | null>(null);

MapContext.displayName = "MapContext";

export const MapPointContext = React.createContext<IPoint | null>(null);

MapPointContext.displayName = "MapPointContext";

/** The `Map` the component is inside of; throws outside one. */
export const useMap = (): IMap => useContextWithNullCheck(MapContext);

/** One of the map's modules by name, inside anything the map draws; throws if it was not given. */
export const useMapModule = <TName extends keyof IMapModuleMap>(name: TName): IMapModuleMap[TName] => useMap().modules.get(name);

/** The point being drawn; throws outside one. */
export const useMapPoint = (): IPoint => useContextWithNullCheck(MapPointContext);

/** The record of the point being drawn; throws outside a point, and for one without a record. */
export const useMapRecord = (): IRecord => {
    const point = useMapPoint();
    const record = point.getRecord();
    if (!record) {
        throw new Error(`The map's point "${point.id}" has no record: read it with useMapPoint().`);
    }
    return record;
};

/** The provider's records that have a position; rerenders when the provider loads new data. */
export const useMapRecords = (): IRecord[] => {
    const map = useMap();
    const provider = map.provider;
    const { rerender } = useRerender();
    useEventEmitter<IDataProviderEventListeners>(provider, 'onNewDataLoaded', rerender);
    return provider.getRecords().filter(record => map.getPoint(record));
};
