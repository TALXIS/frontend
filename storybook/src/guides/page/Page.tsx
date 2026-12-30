import React from 'react'
import { Flex, useTheme } from '@talxis/frontend'
import { getPageStyles, PageWidth } from './styles'

export interface IPageProps {
    /** `wide` when left out; `full` takes the whole window. */
    width?: PageWidth
    /** The space between its sections. */
    gap?: number
    children?: React.ReactNode
}

/** The box every Storybook page is laid out in. */
export const Page = (props: IPageProps) => {
    const { width = 'wide', gap = 40 } = props
    const theme = useTheme()
    const styles = React.useMemo(() => getPageStyles(theme, width), [theme, width])
    return <Flex.Root height='auto' gap={gap} className={styles.page}>{props.children}</Flex.Root>
}
