import { ITheme, mergeStyleSets } from "@fluentui/react";

export const getFooterBoxStyles = (theme: ITheme) => mergeStyleSets({
    datasetControlFooter: {
        padding: 6,
        flexShrink: 0,
        borderTop: `1px solid ${theme.semanticColors.bodyDivider}`,
    },
});
