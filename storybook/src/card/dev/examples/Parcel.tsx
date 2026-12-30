import React from 'react'
import { Icon, mergeStyleSets, Text } from '@fluentui/react'
import { Card, Field, Flex, Ribbon, useTheme, type IRibbonCommand, type ITheme } from '@talxis/frontend'

const STOPS = [
    { title: 'Packed', detail: 'Warehouse Olomouc, Monday 8:12' },
    { title: 'Picked up by the courier', detail: 'Monday 14:40' },
    { title: 'Sorted', detail: 'Depot Prague, tonight' },
    { title: 'Delivered', detail: 'Expected tomorrow before noon' },
]

const getStyles = (theme: ITheme) => mergeStyleSets({
    dot: { width: 24, height: 24, borderRadius: 12, border: `2px solid ${theme.palette.neutralTertiaryAlt}`, boxSizing: 'border-box' },
    done: { borderColor: theme.palette.themePrimary, backgroundColor: theme.palette.themePrimary, color: theme.palette.white },
    line: { width: 2, minHeight: 16, backgroundColor: theme.palette.neutralTertiaryAlt },
})

const GridExample = () => {
    const [reached, setReached] = React.useState(2)
    const theme = useTheme()
    const styles = React.useMemo(() => getStyles(theme), [theme])

    const loadCommands = (): IRibbonCommand[] => [
        { id: 'next', label: 'Next stop', icon: { name: 'Forward' }, onExecute: () => setReached(current => Math.min(STOPS.length, current + 1)) },
        { id: 'restart', label: 'Start again', icon: { name: 'Refresh' }, onExecute: () => setReached(1) },
    ]

    return <Card.Root>
        <Card.Header>
            <Card.Header.Start><Icon iconName='DeliveryTruck' /><Card.Title>Parcel PX-48213</Card.Title></Card.Header.Start>
            <Card.Header.End><Flex.Fill minWidth={44}><Ribbon.Root onLoad={loadCommands} /></Flex.Fill></Card.Header.End>
        </Card.Header>
        <Card.Body>
            {STOPS.map((stop, index) => <Flex.Row key={stop.title} gap={12}>
                <Flex.Column align='center'>
                    <Flex.Row align='center' justify='center' className={index < reached ? `${styles.dot} ${styles.done}` : styles.dot}>{index < reached && <Icon iconName='CheckMark' />}</Flex.Row>
                    {index < STOPS.length - 1 && <Flex.Fill className={styles.line} />}
                </Flex.Column>
                <Flex.Column fill padding='0 0 16px'>
                    <Text>{stop.title}</Text>
                    <Text variant='small'>{stop.detail}</Text>
                </Flex.Column>
            </Flex.Row>)}
        </Card.Body>
        <Card.Footer>
            <Card.Footer.Start><Text variant='small'>2 boxes, 14 kg</Text></Card.Footer.Start>
            <Card.Footer.End><Field.OptionSet label={reached === STOPS.length ? 'Delivered' : 'On its way'} color={reached === STOPS.length ? '#107c10' : '#0078d4'} /></Card.Footer.End>
        </Card.Footer>
    </Card.Root>
}
