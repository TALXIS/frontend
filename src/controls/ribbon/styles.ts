import { mergeStyleSets } from "@fluentui/react";
import { FOLDING_BAR_STYLE } from "@ui/layout/responsive-row/styles";

export const getRibbonStyles = () => mergeStyleSets({
    responsiveRowRibbon: FOLDING_BAR_STYLE,
});
