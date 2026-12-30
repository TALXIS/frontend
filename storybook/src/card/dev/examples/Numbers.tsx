import React from 'react'
import { mergeStyles, Text } from '@fluentui/react'
import { Card, Field, Flex } from '@talxis/frontend'

const NUMBERS = [
    { title: 'Revenue', value: '€48,200', change: '+12%', color: '#107c10', points: [12, 14, 13, 18, 17, 22, 21, 27] },
    { title: 'Orders', value: '316', change: '+4%', color: '#0078d4', points: [20, 18, 21, 19, 22, 21, 24, 23] },
    { title: 'Returns', value: '9', change: '+3', color: '#d13438', points: [6, 5, 7, 5, 6, 8, 7, 11] },
]

const CHART_CLASS = mergeStyles({ display: 'block', width: '100%', height: 56 })

const Chart = (props: { points: number[]; color: string }) => {
    const top = Math.max(...props.points)
    const line = props.points.map((point, index) => `${index * 100 / (props.points.length - 1)},${38 - point / top * 32}`).join(' ')
    return <svg viewBox='0 0 100 40' preserveAspectRatio='none' aria-hidden className={CHART_CLASS}>
        <polygon points={`0,40 ${line} 100,40`} fill={props.color} opacity={0.15} />
        <polyline points={line} fill='none' stroke={props.color} strokeWidth={2} vectorEffect='non-scaling-stroke' />
    </svg>
}

const GridExample = () => <Flex.Row wrap gap={12} padding={4}>
    {NUMBERS.map(number => <Flex.Column key={number.title} fill minWidth={150}>
        <Card.Root>
            <Card.Header>
                <Card.Header.Start><Card.Title>{number.title}</Card.Title></Card.Header.Start>
                <Card.Header.End><Field.OptionSet label={number.change} color={number.color} /></Card.Header.End>
            </Card.Header>
            <Card.Body>
                <Text variant='xxLarge' block>{number.value}</Text>
                <Text variant='small'>in the last 30 days</Text>
            </Card.Body>
            <Chart points={number.points} color={number.color} />
        </Card.Root>
    </Flex.Column>)}
</Flex.Row>
