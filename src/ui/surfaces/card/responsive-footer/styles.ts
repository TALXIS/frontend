import { ITheme, mergeStyleSets } from "@fluentui/react";
import { getCardFooterBox } from "../footer/styles";

export const getCardResponsiveFooterStyles = (theme: ITheme) => mergeStyleSets({
    cardResponsiveFooter: getCardFooterBox(theme),
});
