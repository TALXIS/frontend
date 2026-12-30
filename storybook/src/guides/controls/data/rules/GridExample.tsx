import React from 'react'
import { createEditingModule, createRowSelectionModule, DatasetControl, Flex, Grid } from '@talxis/frontend'
import { loadQuotes } from './quotes'
import { QuoteCard } from './QuoteCard'

const gridModules = [createEditingModule(), createRowSelectionModule({ mode: 'single' })]

const GridExample = () => <DatasetControl.Root onLoad={loadQuotes}>
    <DatasetControl.Body>
        <Flex.Row wrap gap={24}>
            <Flex.Fill grow={4} minWidth={520}>
                <Grid.ClientSide modules={gridModules} />
            </Flex.Fill>
            <Flex.Fill minWidth={240}>
                <QuoteCard />
            </Flex.Fill>
        </Flex.Row>
    </DatasetControl.Body>
</DatasetControl.Root>
