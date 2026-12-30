import React from 'react'
import { createEditingModule, createSortingModule, DatasetControl, Flex, Grid } from '@talxis/frontend'
import { OrdersProvider } from './OrdersProvider'
import { RequestLog } from './RequestLog'

const gridModules = [createSortingModule(), createEditingModule({ enableAutoSave: true })]

const GridExample = () => <Flex.Row wrap gap={16}>
    <Flex.Fill grow={3} minWidth={480}>
        <DatasetControl.Root onLoad={async () => ({ provider: new OrdersProvider() })}>
            <DatasetControl.Header>
                <DatasetControl.Header.End><DatasetControl.QuickFind /></DatasetControl.Header.End>
            </DatasetControl.Header>
            <DatasetControl.Notifications />
            <DatasetControl.Body>
                <Grid.ClientSide enableOptionSetColors modules={gridModules} />
            </DatasetControl.Body>
            <DatasetControl.Footer>
                <DatasetControl.Footer.End><DatasetControl.Pagination /></DatasetControl.Footer.End>
            </DatasetControl.Footer>
        </DatasetControl.Root>
    </Flex.Fill>
    <Flex.Fill grow={2} minWidth={320}>
        <RequestLog />
    </Flex.Fill>
</Flex.Row>
