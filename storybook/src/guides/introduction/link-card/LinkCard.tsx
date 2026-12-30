import React from 'react'
import { Icon, Text } from '@fluentui/react'
import { Card, Flex, useTheme } from '@talxis/frontend'
import { IconSquare } from '../icon-square'
import { getLinkCardStyles } from './styles'

export interface ILinkCardProps {
    title: string
    text: string
    iconName: string
    href: string
    /** What a click does, such as `Open the app`. */
    action: string
    /** Draws the icon on the theme's own colour. */
    isIconFilled?: boolean
    /** Drawn under the text. */
    children?: React.ReactNode
}

/** A card that is one link as a whole. */
export const LinkCard = (props: ILinkCardProps) => {
    const theme = useTheme()
    const styles = React.useMemo(() => getLinkCardStyles(theme), [theme])
    return <Card.Root className={styles.card} components={{ onRender: cardProps => <a {...(cardProps as React.HTMLAttributes<HTMLElement>)} href={props.href} target='_top' /> }}>
        <Card.Header>
            <Card.Header.Start>
                <IconSquare iconName={props.iconName} isFilled={props.isIconFilled} />
                <Card.Title>{props.title}</Card.Title>
            </Card.Header.Start>
        </Card.Header>
        <Card.Body>
            <Flex.Column gap={8} align='start'>
                <Text>{props.text}</Text>
                {props.children}
            </Flex.Column>
        </Card.Body>
        <Card.Footer>
            <Card.Footer.Start>
                <Flex.Row align='center' gap={6} className={styles.action}>{props.action}<Icon iconName='ChevronRight' /></Flex.Row>
            </Card.Footer.Start>
        </Card.Footer>
    </Card.Root>
}
