import { mergeStyleSets } from "@fluentui/react";

/** For a bar in the row that folds its commands, down to its overflow button, before anything wraps. */
export const FOLDING_BAR_STYLE = {
    flex: '1 1 44px',
    minWidth: 44,
};

export const getFitRowStyles = () => mergeStyleSets({
    fitRow: {
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: 8,
    },
});
