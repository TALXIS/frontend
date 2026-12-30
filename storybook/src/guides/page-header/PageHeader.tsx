import React from 'react'
import { Text } from '@fluentui/react'
import { Flex, useTheme } from '@talxis/frontend'
import { getPageHeaderStyles } from './styles'

export interface IPageHeaderProps {
    title: string
    lead: React.ReactNode
    /** Drawn under the lead, such as the import or a picker. */
    children?: React.ReactNode
}

/** The heading every Storybook page opens with. */
export const PageHeader = (props: IPageHeaderProps) => {
    const theme = useTheme()
    const styles = React.useMemo(() => getPageHeaderStyles(theme), [theme])
    return <Flex.Column gap={16} align='start' className={styles.root} components={{ onRender: boxProps => <header {...boxProps} /> }}>
        <h1 className={styles.title}>{props.title}</h1>
        <Text className={styles.lead}>{props.lead}</Text>
        {props.children && <Flex.Row wrap align='end' gap={12} className={styles.extra}>{props.children}</Flex.Row>}
    </Flex.Column>
}
