import { mergeStyleSets } from "@fluentui/react";

export const getContainerStyles = () => {
    return mergeStyleSets({
        container: {
            display: 'flex',
            pointerEvents: 'auto',
        },
    });
};
