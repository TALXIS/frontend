import { ITheme, mergeStyleSets } from '@fluentui/react'

export const getTileStyles = (theme: ITheme) => mergeStyleSets({
    footer: {
        textDecoration: 'none',
        color: 'inherit',
        ':hover': { background: theme.palette.neutralLighterAlt },
        ':focus-visible': { outline: `2px solid ${theme.palette.themePrimary}`, outlineOffset: -2 },
    },
    title: {
        ...theme.fonts.mediumPlus,
        fontWeight: 600,
    },
    action: {
        fontWeight: 600,
        whiteSpace: 'nowrap',
        color: theme.palette.themePrimary,
    },
})
