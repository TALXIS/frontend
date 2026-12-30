import { ITheme, mergeStyleSets } from "@fluentui/react";

export const getCardFooterStyles = (theme: ITheme) => mergeStyleSets({
    cardFooter: {
        padding: '12px 16px',
        borderTop: `1px solid ${theme.semanticColors.bodyDivider}`,
    },
});
