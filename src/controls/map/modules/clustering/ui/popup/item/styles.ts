import { ITheme, mergeStyleSets } from "@fluentui/react";

export const getPopupItemStyles = (theme: ITheme) => {
    return mergeStyleSets({
        item: {
            selectors: {
                '& + &': {
                    borderTop: `1px solid ${theme.semanticColors.bodyDivider}`,
                },
            },
        },
    });
};
