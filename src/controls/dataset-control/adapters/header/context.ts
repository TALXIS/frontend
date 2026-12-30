import { IFitRow, useOptionalFitRow } from "@ui";

/** What a part inside `DatasetControl.Header` can ask of the header. */
export interface IDatasetControlHeader extends IFitRow { }

/** The header the component is inside of, or `undefined` outside one. */
export const useDatasetControlHeader = (): IDatasetControlHeader | undefined => useOptionalFitRow();
