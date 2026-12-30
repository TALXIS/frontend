import React from 'react'
import { Text } from '@fluentui/react'
import { Flex, useTheme } from '@talxis/frontend'
import { getPageSectionStyles } from './styles'

export interface IPageSectionProps {
    title: string
    lead?: React.ReactNode
    /** What a link to the section names. */
    id?: string
    children?: React.ReactNode
}

/** One part of a page, under its heading. */
export const PageSection = (props: IPageSectionProps) => {
    const theme = useTheme()
    const styles = React.useMemo(() => getPageSectionStyles(theme), [theme])
    return <Flex.Column id={props.id} gap={16} className={styles.section} components={{ onRender: boxProps => <section {...boxProps} aria-label={props.title} /> }}>
        <Flex.Column gap={4}>
            <h2 className={styles.title}>{props.title}</h2>
            {props.lead && <Text className={styles.lead}>{props.lead}</Text>}
        </Flex.Column>
        {props.children}
    </Flex.Column>
}
