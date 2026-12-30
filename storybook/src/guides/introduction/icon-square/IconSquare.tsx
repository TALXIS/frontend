import React from 'react'
import { Icon } from '@fluentui/react'
import { Flex, useTheme } from '@talxis/frontend'
import { getIconSquareStyles } from './styles'

export interface IIconSquareProps {
    iconName: string
    /** Draws it on the theme's own colour. */
    isFilled?: boolean
}

/** An icon on a small tinted square. */
export const IconSquare = (props: IIconSquareProps) => {
    const { iconName, isFilled = false } = props
    const theme = useTheme()
    const styles = React.useMemo(() => getIconSquareStyles(theme, isFilled), [theme, isFilled])
    return <Flex.Row align='center' justify='center' className={styles.iconSquare}><Icon iconName={iconName} /></Flex.Row>
}
