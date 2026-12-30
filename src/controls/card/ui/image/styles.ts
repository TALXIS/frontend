import { ITheme, mergeStyleSets } from "@fluentui/react";

export const getCardImageStyles = (theme: ITheme, height?: string, fit?: 'cover' | 'contain') => mergeStyleSets({
    cardImage: {
        display: 'block',
        width: '100%',
        height: height ?? 'auto',
        //directly in a card with a height, the card's column would squash it
        flexShrink: 0,
        objectFit: fit,
        backgroundColor: theme.palette.neutralLighter,
    },
});
