import { mergeStyleSets } from "@fluentui/react";
import { FOLDING_BAR_STYLE } from "@ui/layout/responsive-row/styles";

export const getRibbonStyles = () => mergeStyleSets({
    datasetControlRibbon: FOLDING_BAR_STYLE,
});
