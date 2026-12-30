import { mergeStyleSets } from "@fluentui/react";

export const getFitRowStyles = () => mergeStyleSets({
    fitRow: {
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: 8,
    },
});
