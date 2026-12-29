import { mergeStyleSets } from "@fluentui/react";
import { CARD_HEADER_BOX } from "../header/styles";

export const getCardResponsiveHeaderStyles = () => mergeStyleSets({
    cardResponsiveHeader: CARD_HEADER_BOX,
});
