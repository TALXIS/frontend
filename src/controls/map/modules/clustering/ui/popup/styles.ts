import { mergeStyleSets } from "@fluentui/react";

export const getPopupStyles = () => {
    return mergeStyleSets({
        popup: {
            minWidth: 240,
            maxWidth: 320,
        },
    });
};
