import { mergeStyleSets } from "@fluentui/react";
import { FOLDING_BAR_STYLE } from "@ui/layout/fit-row/styles";

export const getRibbonStyles = () => mergeStyleSets({
    fitRowRibbon: FOLDING_BAR_STYLE,
});
