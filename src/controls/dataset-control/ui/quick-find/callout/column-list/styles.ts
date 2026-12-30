import { mergeStyleSets } from "@fluentui/react";

export const getColumnListStyles = () => mergeStyleSets({
    description: {
        marginBottom: 4,
        selectors: {
            strong: {
                fontWeight: 600,
            },
        },
    },
    column: {
        fontWeight: 600,
    },
});
