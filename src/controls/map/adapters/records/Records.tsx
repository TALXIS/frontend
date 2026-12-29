import { ReactNode } from "react";
import type { IDataProviderEventListeners, IRecord } from "@talxis/client-libraries";
import { useEventEmitter, useRerender } from "@core";
import { MapRecordContext, useMap } from "../root/context";

//onRecordLoaded also follows a save and setRawData
const RECORD_EVENTS: (keyof IDataProviderEventListeners)[] = ['onRecordColumnValueChanged', 'onRecordLoaded'];

/** Props for `Map.Records`. */
export interface IRecordsProps {
    /** Draws one record; what it returns can also read it with `useMapRecord()`. */
    children: (record: IRecord) => ReactNode;
}

/** Calls its child for each record with a position, and again whenever that record changes. */
export const Records = (props: IRecordsProps) => {
    const provider = useMap().provider;
    const { rerender } = useRerender();
    useEventEmitter<IDataProviderEventListeners>(provider, 'onNewDataLoaded', rerender);
    return <>{provider.getRecords().map(record => <MapRecord key={record.getRecordId()} record={record}>{props.children}</MapRecord>)}</>;
};

const MapRecord = (props: { record: IRecord; children: IRecordsProps['children'] }) => {
    const map = useMap();
    const { rerender } = useRerender();
    const onRecordChanged = (record: IRecord) => {
        if (record === props.record) {
            rerender();
        }
    };
    useEventEmitter<IDataProviderEventListeners>(map.provider, RECORD_EVENTS, onRecordChanged as IDataProviderEventListeners[keyof IDataProviderEventListeners]);
    if (!map.getPoint(props.record)) {
        return null;
    }
    return <MapRecordContext.Provider value={props.record}>{props.children(props.record)}</MapRecordContext.Provider>;
};
