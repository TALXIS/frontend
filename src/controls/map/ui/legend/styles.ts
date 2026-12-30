import { ITheme, mergeStyleSets } from "@fluentui/react";

export const getLegendStyles = (theme: ITheme) => {
    return mergeStyleSets({
        legend: {
            borderRadius: theme.effects.roundedCorner4,
            color: theme.semanticColors.bodyText,
            background: theme.semanticColors.bodyBackground,
            boxShadow: theme.effects.elevation8,
        },
    });
};
