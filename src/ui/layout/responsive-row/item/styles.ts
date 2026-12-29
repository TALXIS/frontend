import { mergeStyleSets } from "@fluentui/react";
import { HIDDEN_LAYER_HOSTS } from "../../layerHosts";

export const getResponsiveRowItemStyles = () => mergeStyleSets({
    //draws no box of its own, so what it holds lays out as if it were not there
    responsiveRowItem: {
        ...HIDDEN_LAYER_HOSTS,
        display: 'contents',
    },
    hidden: {
        display: 'none',
    },
});
