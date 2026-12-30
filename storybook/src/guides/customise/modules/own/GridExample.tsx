import React from 'react'
import { createEditingModule, DatasetControl, Flex, Grid, IDatasetControlStore } from '@talxis/frontend'
import { createFinishedRowsModule, IFinishedRowsParameters } from './finishedRows'
import { isPaid, loadInvoices } from './invoices'
import { isClosed, loadTickets } from './tickets'

const List = (props: { onLoad: () => Promise<IDatasetControlStore>; finished: IFinishedRowsParameters }) => <Flex.Fill minWidth={420}>
    <DatasetControl.Root onLoad={props.onLoad} height='270px'>
        <DatasetControl.Body>
            <Grid.ClientSide enableOptionSetColors modules={[createEditingModule(), createFinishedRowsModule(props.finished)]} />
        </DatasetControl.Body>
    </DatasetControl.Root>
</Flex.Fill>

const GridExample = () => <Flex.Row wrap gap={24}>
    <List onLoad={loadTickets} finished={{ isFinished: isClosed, editableColumns: ['status'] }} />
    <List onLoad={loadInvoices} finished={{ isFinished: isPaid }} />
</Flex.Row>
