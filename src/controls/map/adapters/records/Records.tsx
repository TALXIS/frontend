import { ReactNode } from "react";
import type { IRecord } from "@talxis/client-libraries";
import { MapRecordContext, useMapRecords } from "../root/context";

/** Props for `Map.Records`. */
export interface IRecordsProps {
    /** Draws one record; what it returns can also read it with `useMapRecord()`. */
    children: (record: IRecord) => ReactNode;
}

/** Calls its child for each record with a position. */
export const Records = (props: IRecordsProps) => {
    return <>{useMapRecords().map(record => <MapRecordContext.Provider key={record.getRecordId()} value={record}>
        {props.children(record)}
    </MapRecordContext.Provider>)}</>;
};
