import { ITheme, mergeStyleSets } from "@fluentui/react";

export const getLegendStyles = (theme: ITheme) => {
    return mergeStyleSets({
        legend: {
            display: 'flex',
            flexDirection: 'column',
            gap: 4,
            minHeight: 0,
            overflowY: 'auto',
            padding: '8px 12px',
            borderRadius: theme.effects.roundedCorner4,
            color: theme.semanticColors.bodyText,
            background: theme.semanticColors.bodyBackground,
            boxShadow: theme.effects.elevation8,
        },
    });
};
