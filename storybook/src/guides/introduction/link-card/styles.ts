import { ITheme, mergeStyleSets } from '@fluentui/react'

export const getLinkCardStyles = (theme: ITheme) => mergeStyleSets({
    card: {
        flexGrow: 1,
        textDecoration: 'none',
        transition: 'box-shadow 150ms ease, transform 150ms ease',
        ':hover': { boxShadow: theme.effects.elevation16, transform: 'translateY(-2px)' },
        ':focus-visible': { outline: `2px solid ${theme.palette.themePrimary}`, outlineOffset: 2 },
    },
    action: {
        fontWeight: 600,
        color: theme.palette.themePrimary,
    },
})
