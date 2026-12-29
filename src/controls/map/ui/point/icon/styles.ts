import { ITheme, mergeStyleSets } from "@fluentui/react";
import { MAP_UI_POINT_WIDTH } from "../styles";

export const getPointIconStyles = (theme: ITheme) => {
    const outline = theme.palette.themePrimary;
    return mergeStyleSets({
        icon: {
            position: 'absolute',
            left: 0,
            bottom: 0,
            width: MAP_UI_POINT_WIDTH,
            height: MAP_UI_POINT_WIDTH,
            fontSize: MAP_UI_POINT_WIDTH,
            lineHeight: MAP_UI_POINT_WIDTH,
            textAlign: 'center',
            color: theme.semanticColors.bodyBackground,
            textShadow: `1px 1px ${outline}, -1px 1px ${outline}, 1px -1px ${outline}, -1px -1px ${outline}`,
        },
    });
};
