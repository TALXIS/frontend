import { mergeStyleSets } from "@fluentui/react";

export const getCardBodyStyles = () => mergeStyleSets({
    //an empty style still puts its name on the element
    cardBody: {},
});
