import { ITheme, mergeStyleSets } from '@fluentui/react'

export const getFormBuilderPageStyles = (theme: ITheme) => mergeStyleSets({
    bar: {
        minHeight: 40,
        marginTop: 8,
    },
    hint: {
        ...theme.fonts.medium,
        color: theme.semanticColors.bodyText,
    },
    content: {
        marginTop: 16,
    },
    //the grid and the editors take the height they are given
    fixedHeight: {
        height: 600,
    },
})
