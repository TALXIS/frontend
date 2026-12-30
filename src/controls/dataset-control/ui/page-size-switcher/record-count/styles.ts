import { mergeStyleSets } from "@fluentui/react";
import { ITheme } from "@theme";
import { HEADER_PART_HEIGHT } from "../../layout";

export const getRecordCountStyles = (theme: ITheme) => mergeStyleSets({
    datasetControlRecordCount: {
        lineHeight: HEADER_PART_HEIGHT,
        paddingLeft: 8,
        paddingRight: 8,
        color: theme.semanticColors.bodyText,
        fontVariantNumeric: 'tabular-nums',
        whiteSpace: 'nowrap',
    },
});
