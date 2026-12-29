import { IResponsiveRow, useOptionalResponsiveRow } from "@ui";

/** What a part inside `DatasetControl.Header` can ask of the header. */
export interface IDatasetControlHeader extends Pick<IResponsiveRow, 'showOnly' | 'showAll'> { }

/** The header the component is inside of, or `undefined` outside one. */
export const useDatasetControlHeader = (): IDatasetControlHeader | undefined => useOptionalResponsiveRow();
