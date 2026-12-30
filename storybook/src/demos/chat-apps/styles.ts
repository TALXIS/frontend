import { ITheme, mergeStyleSets } from '@fluentui/react'

export const getChatAppsStyles = (theme: ITheme) => mergeStyleSets({
    request: {
        maxWidth: 560,
        padding: '10px 16px',
        borderRadius: '14px 14px 2px 14px',
        color: theme.palette.neutralPrimary,
        background: theme.palette.themeLighter,
    },
})
