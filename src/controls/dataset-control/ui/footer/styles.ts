import { ITheme, mergeStyleSets } from "@fluentui/react";
import { HEADER_PART_HEIGHT } from "../layout";

export const getFooterStyles = (theme: ITheme) => mergeStyleSets({
    datasetControlFooter: {
        minHeight: HEADER_PART_HEIGHT,
        padding: 6,
        flexShrink: 0,
        borderTop: `1px solid ${theme.semanticColors.bodyDivider}`,
    },
});
