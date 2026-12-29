import { ITheme, mergeStyleSets } from "@fluentui/react";

/** The padding and top line of every card footer. */
export const getCardFooterBox = (theme: ITheme) => ({
    padding: '12px 16px',
    borderTop: `1px solid ${theme.semanticColors.bodyDivider}`,
});

export const getCardFooterStyles = (theme: ITheme) => mergeStyleSets({
    cardFooter: {
        display: 'flex',
        alignItems: 'center',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: 12,
        ...getCardFooterBox(theme),
    },
});
