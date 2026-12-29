import { ITheme, mergeStyleSets } from "@fluentui/react";

const MIN_TITLE_WIDTH = 80;

export const getCardTitleStyles = (theme: ITheme, nowrap: boolean, isInResponsiveRow: boolean) => mergeStyleSets({
    cardTitle: {
        fontSize: theme.fonts.medium.fontSize,
        fontFamily: theme.fonts.medium.fontFamily,
        fontWeight: 600,
        lineHeight: '20px',
        color: theme.semanticColors.bodyText,
        minWidth: 0,
        overflowWrap: 'anywhere',
        ...(nowrap ? { whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' } : {}),
        //shares the free space with a ribbon, up to its text and down to the minimum
        ...(isInResponsiveRow ? { flex: '1 1 0', minWidth: MIN_TITLE_WIDTH, maxWidth: 'max-content' } : {}),
    },
});
