import React from 'react'
import { Icon, Text } from '@fluentui/react'
import { Card, Flex, useCompact, useTheme } from '@talxis/frontend'
import { IconSquare } from '../icon-square'
import { getTileStyles } from './styles'

export interface ITileProps {
    title: string
    label: string
    iconName: string
    /** The guide its footer opens. */
    href: string
    /** As tall as its content when left out. */
    height?: string
    children?: React.ReactNode
}

const OpenTheGuide = (props: { className: string }) => {
    const isCompact = useCompact()
    return <Flex.Row align='center' gap={6} className={props.className}>{!isCompact && 'Open the guide'}<Icon iconName='ChevronRight' /></Flex.Row>
}

/** A card with something working in it, above a link to its guide. */
export const Tile = (props: ITileProps) => {
    const theme = useTheme()
    const styles = React.useMemo(() => getTileStyles(theme), [theme])
    return <Card.Root height={props.height}>
        <Card.Body>{props.children}</Card.Body>
        <Card.Footer className={styles.footer} components={{ onRender: footerProps => <a {...(footerProps as React.HTMLAttributes<HTMLElement>)} href={props.href} target='_top' /> }}>
            <Card.Footer.Start>
                <IconSquare iconName={props.iconName} />
                <Flex.Shrink minWidth={180}>
                    <Flex.Column>
                        <Text className={styles.title}>{props.title}</Text>
                        <Text>{props.label}</Text>
                    </Flex.Column>
                </Flex.Shrink>
            </Card.Footer.Start>
            <Card.Footer.End>
                <OpenTheGuide className={styles.action} />
            </Card.Footer.End>
        </Card.Footer>
    </Card.Root>
}
