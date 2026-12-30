import { mergeStyleSets } from "@fluentui/react";

export const getRegionStartStyles = () => mergeStyleSets({
    //its parts share the row's lines, so they fold and wrap one by one beside the other region's
    regionStart: {
        display: 'contents',
    },
});
