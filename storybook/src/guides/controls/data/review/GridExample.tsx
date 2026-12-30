import React from 'react'
import { createEditingModule, DatasetControl, Flex, Grid } from '@talxis/frontend'
import { loadPrices } from './prices'
import { ChangeReview } from './ChangeReview'

const gridModules = [createEditingModule()]

const GridExample = () => <DatasetControl.Root onLoad={loadPrices}>
    <DatasetControl.Body>
        <Flex.Row wrap gap={16}>
            <Flex.Fill grow={3} minWidth={460}>
                <Grid.ClientSide modules={gridModules} />
            </Flex.Fill>
            <Flex.Fill grow={2} minWidth={300}>
                <ChangeReview />
            </Flex.Fill>
        </Flex.Row>
    </DatasetControl.Body>
</DatasetControl.Root>
