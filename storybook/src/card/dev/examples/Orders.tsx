import React from 'react'
import { Icon, PrimaryButton, Text } from '@fluentui/react'
import { Card, createRowSelectionModule, createSortingModule, DatasetControl, Grid } from '@talxis/frontend'
import { DataTypes, MemoryDataProvider, type IColumn } from '@talxis/frontend/data'

const COLUMNS: IColumn[] = [
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 180 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, visualSizeFactor: 120, metadata: { OptionSet: [
        { Value: 1, Label: 'New', Color: '#0078d4' },
        { Value: 2, Label: 'Packing', Color: '#ca5010' },
        { Value: 3, Label: 'Sent', Color: '#107c10' },
    ] } },
    { name: 'pieces', displayName: 'Pieces', dataType: DataTypes.WholeNone, visualSizeFactor: 90 },
]

const ORDERS = [
    { id: '1', customer: 'Café Lumen', status: 1, pieces: 12 },
    { id: '2', customer: 'Hotel Bellevue', status: 2, pieces: 48 },
    { id: '3', customer: 'Studio Nord', status: 1, pieces: 6 },
    { id: '4', customer: 'Riverside Library', status: 3, pieces: 30 },
    { id: '5', customer: 'Bistro Olive', status: 2, pieces: 16 },
    { id: '6', customer: 'Green Office', status: 3, pieces: 72 },
    { id: '7', customer: 'City Museum', status: 1, pieces: 24 },
    { id: '8', customer: 'Little Bakery', status: 3, pieces: 8 },
    { id: '9', customer: 'Harbour Gym', status: 2, pieces: 20 },
    { id: '10', customer: 'Theatre Aurora', status: 1, pieces: 140 },
]

const loadOrders = async () => ({
    provider: new MemoryDataProvider({
        dataSource: ORDERS,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'customer', LogicalName: 'order', QuickFindColumns: ['customer'] },
        columns: COLUMNS,
    }),
})

const GRID_MODULES = [createRowSelectionModule({ mode: 'multiple' }), createSortingModule()]

const GridExample = () => <Card.Root height='440px'>
    <Card.Header>
        <Card.Header.Start><Icon iconName='ShoppingCart' /><Card.Title>Chair orders</Card.Title></Card.Header.Start>
        <Card.Header.End><Text variant='small'>This week</Text></Card.Header.End>
    </Card.Header>
    <Card.Body>
        <DatasetControl.Root onLoad={loadOrders} height='100%'>
            <DatasetControl.Header>
                <DatasetControl.Header.Start><DatasetControl.Ribbon /></DatasetControl.Header.Start>
                <DatasetControl.Header.End><DatasetControl.QuickFind /></DatasetControl.Header.End>
            </DatasetControl.Header>
            <DatasetControl.Notifications />
            <DatasetControl.Body>
                <Grid.ClientSide enableOptionSetColors modules={GRID_MODULES} />
            </DatasetControl.Body>
        </DatasetControl.Root>
    </Card.Body>
    <Card.Footer>
        <Card.Footer.Start><Text variant='small'>The courier comes at 15:00</Text></Card.Footer.Start>
        <Card.Footer.End><PrimaryButton text='Print labels' iconProps={{ iconName: 'Print' }} /></Card.Footer.End>
    </Card.Footer>
</Card.Root>
