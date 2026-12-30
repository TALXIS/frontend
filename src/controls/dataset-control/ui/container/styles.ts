import { mergeStyleSets } from "@fluentui/react";

export const getContainerStyles = () => mergeStyleSets({
    datasetControlContainer: {
        position: 'relative',
        minHeight: 0,
    },
});
