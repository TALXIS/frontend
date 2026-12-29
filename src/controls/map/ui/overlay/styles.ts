import { mergeStyleSets } from "@fluentui/react";

const EDGE_GAP = 10;
//map licences require the attribution to stay visible
const ATTRIBUTION_GAP = 32;

export const getOverlayStyles = () => {
    return mergeStyleSets({
        overlay: {
            position: 'absolute',
            boxSizing: 'border-box',
            //a flex box, so that a tall legend scrolls inside it
            display: 'flex',
            flexDirection: 'column',
            maxWidth: `calc(100% - ${2 * EDGE_GAP}px)`,
            maxHeight: `calc(100% - ${EDGE_GAP + ATTRIBUTION_GAP}px)`,
        },
        topLeft: {
            top: EDGE_GAP,
            left: EDGE_GAP,
        },
        topRight: {
            top: EDGE_GAP,
            right: EDGE_GAP,
        },
        bottomLeft: {
            bottom: ATTRIBUTION_GAP,
            left: EDGE_GAP,
        },
        bottomRight: {
            bottom: ATTRIBUTION_GAP,
            right: EDGE_GAP,
        },
    });
};
