import { mergeStyleSets } from "@fluentui/react";

export const MAP_UI_MARKER_WIDTH = 32;
export const MAP_UI_MARKER_HEIGHT = 40;

export const getMarkerStyles = () => {
    return mergeStyleSets({
        container: {
            position: 'relative',
            width: MAP_UI_MARKER_WIDTH,
            height: MAP_UI_MARKER_HEIGHT,
            cursor: 'pointer',
            transformOrigin: 'bottom center',
            transition: 'transform 150ms cubic-bezier(0.33, 0, 0.67, 1)',
            selectors: {
                ':hover': {
                    transform: 'translateY(-2px) scale(1.08)',
                },
            },
        },
    });
};
