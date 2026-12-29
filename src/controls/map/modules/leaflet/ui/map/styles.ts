import { mergeStyleSets } from "@fluentui/react";

export const getLeafletMapStyles = () => {
    return mergeStyleSets({
        map: {
            width: '100%',
            height: '100%',
            flex: 1,
            //keeps the library's layers under the overlays
            isolation: 'isolate',
        },
    });
};
