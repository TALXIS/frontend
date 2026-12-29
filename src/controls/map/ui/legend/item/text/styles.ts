import { ITheme, mergeStyleSets } from "@fluentui/react";

export const getLegendTextStyles = (theme: ITheme) => {
    return mergeStyleSets({
        text: {
            ...theme.fonts.medium,
            minWidth: 0,
        },
    });
};
