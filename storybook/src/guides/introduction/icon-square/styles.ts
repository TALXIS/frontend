import { ITheme, mergeStyleSets } from '@fluentui/react'

export const getIconSquareStyles = (theme: ITheme, isFilled: boolean) => mergeStyleSets({
    iconSquare: {
        width: 32,
        height: 32,
        flexShrink: 0,
        borderRadius: 6,
        fontSize: 16,
        color: isFilled ? theme.palette.white : theme.palette.themePrimary,
        background: isFilled ? theme.palette.themePrimary : theme.palette.themeLighterAlt,
    },
})
