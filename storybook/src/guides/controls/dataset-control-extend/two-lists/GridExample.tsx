import React from 'react'
import { createRowSelectionModule, DatasetControl, Flex, Grid } from '@talxis/frontend'
import { loadCustomers } from './data'
import { Orders } from './Orders'

const gridModules = [createRowSelectionModule({ mode: 'single' })]

const GridExample = () => <DatasetControl.Root onLoad={loadCustomers}>
    <DatasetControl.Body>
        <Flex.Row wrap gap={24}>
            <Flex.Fill grow={2} minWidth={300}>
                <Grid.ClientSide modules={gridModules} />
            </Flex.Fill>
            <Flex.Fill grow={4} minWidth={480}>
                <Orders />
            </Flex.Fill>
        </Flex.Row>
    </DatasetControl.Body>
</DatasetControl.Root>
