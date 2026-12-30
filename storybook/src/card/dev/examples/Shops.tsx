import React from 'react'
import { Icon, Text } from '@fluentui/react'
import { Card, DatasetControl, Map, useMapRecord } from '@talxis/frontend'
import { DataTypes, MemoryDataProvider, type IColumn } from '@talxis/frontend/data'

const STATUSES = [
    { Value: 1, Label: 'Open', Color: '#107c10' },
    { Value: 2, Label: 'Opens in May', Color: '#8764b8' },
]

const COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Shop', dataType: DataTypes.SingleLineText, isPrimary: true },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, metadata: { OptionSet: STATUSES } },
    { name: 'address', displayName: 'Address', dataType: DataTypes.SingleLineText },
    { name: 'hours', displayName: 'Opening hours', dataType: DataTypes.SingleLineText },
    ...['lat', 'lng'].map((name): IColumn => ({ name, displayName: name, dataType: DataTypes.Decimal, isHidden: true })),
]

const SHOPS = [
    { id: 'square', name: 'Old Town', status: 1, address: 'Old Town Square', hours: '8:00 to 20:00', lat: 50.0875, lng: 14.4213 },
    { id: 'letna', name: 'Letná', status: 1, address: 'Letná Park', hours: '7:30 to 18:00', lat: 50.0968, lng: 14.4210 },
    { id: 'karlin', name: 'Karlín', status: 1, address: 'Karlín Square', hours: '7:00 to 19:00', lat: 50.0925, lng: 14.4510 },
    { id: 'vinohrady', name: 'Vinohrady', status: 2, address: 'Peace Square', hours: '8:00 to 18:00', lat: 50.0753, lng: 14.4376 },
]

const loadShops = async () => ({
    provider: new MemoryDataProvider({
        dataSource: SHOPS,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'name', LogicalName: 'shop' },
        columns: COLUMNS,
    }),
})

const loadPins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })

const ShopPin = (props: React.ComponentProps<typeof Map.Ui.Point>) => {
    const value = Number(useMapRecord().getValue('status'))
    return <Map.Ui.Point {...props} colors={{ background: STATUSES.find(status => status.Value === value)?.Color }} />
}

const ShopPopup = () => <>
    <Map.Popup.Header statusColumnName='status' />
    <Map.Ui.Popup.Body>
        <Map.Popup.FieldList>
            <Map.Popup.Field columnName='address' iconName='POI' />
            <Map.Popup.Field columnName='hours' iconName='Clock' />
        </Map.Popup.FieldList>
    </Map.Ui.Popup.Body>
</>

const MAP_COMPONENTS: React.ComponentProps<typeof Map.Leaflet.Root>['components'] = {
    point: { onRender: props => <ShopPin {...props} />, popup: { onRender: () => <ShopPopup /> } },
}

const GridExample = () => <Card.Root>
    <Card.Header>
        <Card.Header.Start><Icon iconName='Shop' /><Card.Title>Our coffee shops</Card.Title></Card.Header.Start>
        <Card.Header.End><Text variant='small'>Prague</Text></Card.Header.End>
    </Card.Header>
    <DatasetControl.Root onLoad={loadShops}>
        <DatasetControl.Notifications />
        <DatasetControl.Body>
            <Map.Leaflet.Root onLoad={loadPins} height='320px' components={MAP_COMPONENTS}>
                <Map.Overlay position='bottomLeft'>
                    <Map.Legend>
                        {STATUSES.map(status => <Map.Legend.Item key={status.Value} color={status.Color} text={status.Label} />)}
                    </Map.Legend>
                </Map.Overlay>
            </Map.Leaflet.Root>
        </DatasetControl.Body>
    </DatasetControl.Root>
    <Card.Footer><Text variant='small'>Three shops, and a fourth one on its way</Text></Card.Footer>
</Card.Root>
