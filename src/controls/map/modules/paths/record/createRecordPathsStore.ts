import type { IMap } from "../../../runtime/MapRuntime";
import type { IPathsStore } from "../Paths";
import { IPathsFieldMapping, RecordPathsStore } from "./RecordPathsStore";

export interface IRecordPathsStoreParameters {
    /** The columns the paths are read from. */
    fieldMapping: IPathsFieldMapping;
}

/** Joins the provider's loaded records that share a value; pass it as the module's `createStore`. */
export const createRecordPathsStore = (parameters: IRecordPathsStoreParameters) =>
    (map: IMap): IPathsStore => new RecordPathsStore({ ...parameters, map });
