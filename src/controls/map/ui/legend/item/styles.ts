import { mergeStyleSets } from "@fluentui/react";

export const getLegendItemStyles = () => {
    return mergeStyleSets({
        item: {
            display: 'flex',
            alignItems: 'center',
            gap: 8,
        },
    });
};
