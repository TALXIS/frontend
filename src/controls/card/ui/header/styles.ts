import { ITheme, mergeStyleSets } from "@fluentui/react";

export const getCardHeaderStyles = (theme: ITheme, isBodyScrolled: boolean) => mergeStyleSets({
    cardHeader: {
        //centres a header lower than its minimum, such as a title alone
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 1fr)',
        alignContent: 'center',
        padding: '8px 16px',
        //as tall as a header button, whatever the header holds
        boxSizing: 'content-box',
        minHeight: 32,
        //a border would make the header higher
        boxShadow: isBodyScrolled ? `inset 0 -1px 0 ${theme.semanticColors.bodyDivider}` : undefined,
    },
});
