import { mergeStyleSets } from "@fluentui/react";
import { MAP_UI_POINT_HEIGHT, MAP_UI_POINT_WIDTH } from "../styles";

export const getPointImageStyles = () => {
    return mergeStyleSets({
        image: {
            selectors: {
                //outranks the width Leaflet's stylesheet gives an image in a marker
                '&&&': {
                    position: 'absolute',
                    left: 0,
                    bottom: 0,
                    width: MAP_UI_POINT_WIDTH,
                    height: MAP_UI_POINT_HEIGHT,
                    objectFit: 'contain',
                    objectPosition: 'bottom center',
                },
            },
        },
    });
};
