import React from 'react'
import { Text } from '@fluentui/react'
import { Card, DatasetControl, Flex, Grid, Map, type IGrid } from '@talxis/frontend'
import { DataTypes, MemoryDataProvider, type IColumn, type IRecord } from '@talxis/frontend/data'

const COLUMNS: IColumn[] = [
    { name: 'city', displayName: 'City', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 110 },
    { name: 'nights', displayName: 'Nights', dataType: DataTypes.WholeNone, visualSizeFactor: 80 },
    { name: 'plan', displayName: 'Plan', dataType: DataTypes.SingleLineText, isHidden: true },
    ...['lat', 'lng'].map((name): IColumn => ({ name, displayName: name, dataType: DataTypes.Decimal, isHidden: true })),
]

const STOPS = [
    { id: 'vienna', city: 'Vienna', nights: 2, plan: 'Coffee houses and the big wheel', lat: 48.2082, lng: 16.3738 },
    { id: 'ljubljana', city: 'Ljubljana', nights: 1, plan: 'The castle, then dinner by the river', lat: 46.0569, lng: 14.5058 },
    { id: 'venice', city: 'Venice', nights: 2, plan: 'Get lost, on purpose', lat: 45.4408, lng: 12.3155 },
    { id: 'florence', city: 'Florence', nights: 3, plan: 'Two museums and a lot of ice cream', lat: 43.7696, lng: 11.2558 },
    { id: 'rome', city: 'Rome', nights: 4, plan: 'The Colosseum before breakfast', lat: 41.9028, lng: 12.4964 },
]

const loadStops = async () => ({
    provider: new MemoryDataProvider({
        dataSource: STOPS,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'city', LogicalName: 'stop' },
        columns: COLUMNS,
    }),
})

const loadPins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })

const GridExample = () => {
    const [stop, setStop] = React.useState<IRecord>()

    const onGridSetup = (grid: IGrid) => {
        grid.rows.events.addEventListener('onRowClicked', record => {
            setStop(record)
            const map = grid.datasetControl.controls.find('map')
            const point = map?.getPoint(record)
            if (point) {
                map?.viewport.setView({ center: point, zoom: 11 })
            }
        })
    }

    return <Card.Root>
        <Card.Header>
            <Card.Header.Start><Card.Title>Down to Rome by train</Card.Title></Card.Header.Start>
            <Card.Header.End><Text variant='small'>12 nights</Text></Card.Header.End>
        </Card.Header>
        <Card.Body>
            <DatasetControl.Root onLoad={loadStops}>
                <DatasetControl.Notifications />
                <DatasetControl.Body>
                    <Flex.Row wrap gap={16}>
                        <Flex.Column fill minWidth={220}><Grid.ClientSide onSetup={onGridSetup} /></Flex.Column>
                        <Flex.Column fill minWidth={220}><Map.Leaflet.Root onLoad={loadPins} height='280px' /></Flex.Column>
                    </Flex.Row>
                </DatasetControl.Body>
            </DatasetControl.Root>
        </Card.Body>
        <Card.Footer>
            <Text>{stop ? `${stop.getFormattedValue('city')}: ${stop.getFormattedValue('plan')}` : 'Click a city to see the plan.'}</Text>
        </Card.Footer>
    </Card.Root>
}
