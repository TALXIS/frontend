import { mergeStyleSets } from "@fluentui/react";
import { FILLED_HEADER_INSET } from "../layout";

export const getHeaderBoxStyles = (isPadded: boolean) => mergeStyleSets({
    datasetControlHeader: {
        marginBottom: 15,
        padding: isPadded ? `${FILLED_HEADER_INSET}px ${FILLED_HEADER_INSET}px 0` : undefined,
        //only the body gives way when the records need more height than the container has
        flexShrink: 0,
    },
});
