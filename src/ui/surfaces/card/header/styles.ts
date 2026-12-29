import { mergeStyleSets } from "@fluentui/react";

/** The padding and height of every card header. */
export const CARD_HEADER_BOX = {
    padding: '8px 16px',
    //as tall as a header button, whatever the header holds
    boxSizing: 'content-box',
    minHeight: 32,
} as const;

export const getCardHeaderStyles = () => mergeStyleSets({
    cardHeader: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
        ...CARD_HEADER_BOX,
    },
});
