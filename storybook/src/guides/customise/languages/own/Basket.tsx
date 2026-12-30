import React from 'react'
import { Card, Flex, useLabels, usePcfContext } from '@talxis/frontend'
import { DefaultButton, Icon, PrimaryButton, Text } from '@fluentui/react'
import { BASKET_LABELS } from './labels'

const PRICE = 3.5

export const Basket = () => {
    const [count, setCount] = React.useState(1)
    const labels = useLabels(BASKET_LABELS)
    const { formatting } = usePcfContext()
    const total = formatting.formatCurrency(count * PRICE, 2, '€')

    return <Card.Root>
        <Card.Header>
            <Card.Header.Start><Card.Title>{labels.get('basket.title')}</Card.Title></Card.Header.Start>
        </Card.Header>
        <Card.Body>
            <Flex.Column gap={16}>
                <Flex.Row gap={16} align='center'>
                    <Text variant='xxLarge'>{labels.get('basket.count', { count })}</Text>
                    <span>{Array.from({ length: count }, (_, index) => <Icon key={index} iconName='CoffeeScript' style={{ fontSize: 24, marginRight: 4 }} />)}</span>
                </Flex.Row>
                <Text>{labels.get('basket.total', { total })}</Text>
                <Flex.Row wrap gap={8}>
                    <PrimaryButton id='add' text={labels.get('basket.add')} iconProps={{ iconName: 'Add' }} onClick={() => setCount(count + 1)} />
                    <DefaultButton text={labels.get('basket.remove')} iconProps={{ iconName: 'Remove' }} disabled={count === 1} onClick={() => setCount(count - 1)} />
                </Flex.Row>
            </Flex.Column>
        </Card.Body>
    </Card.Root>
}
