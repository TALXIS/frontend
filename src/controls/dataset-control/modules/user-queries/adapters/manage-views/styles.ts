import { mergeStyleSets } from "@fluentui/react";

export const getManageViewsStyles = () => mergeStyleSets({
    datasetControl: {
        minHeight: 240,
    },
    header: {
        padding: 15,
    },
});
