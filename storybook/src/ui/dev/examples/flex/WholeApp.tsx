import React from 'react'
import { DefaultButton, Text } from '@fluentui/react'
import { App, DatasetControl, Flex, Grid } from '@talxis/frontend'
import { MemoryDataProvider } from '@talxis/frontend/data'

const loadOrders = async () => ({
    provider: new MemoryDataProvider({
        dataSource: Array.from({ length: 40 }, (_, index) => ({ id: `${index}`, name: `Order ${index + 1}` })),
        metadata: { PrimaryIdAttribute: 'id' },
        columns: [{ name: 'name', displayName: 'Order', dataType: 'SingleLine.Text', visualSizeFactor: 200 }],
    }),
})

//without the height, the app covers the whole window
const GridExample = () => <App height='420px'>
    <Flex.Row padding='12px 16px' justify='space-between' align='center'>
        <Text variant='large'>Orders</Text>
        <DefaultButton text='New order' />
    </Flex.Row>
    <Flex.Row fill>
        <Flex.Column padding={16} gap={8}>
            <Text>Open</Text>
            <Text>Closed</Text>
        </Flex.Column>
        <Flex.Fill>
            <DatasetControl.Root height='100%' onLoad={loadOrders}>
                <DatasetControl.Body><Grid.ClientSide /></DatasetControl.Body>
            </DatasetControl.Root>
        </Flex.Fill>
    </Flex.Row>
</App>
