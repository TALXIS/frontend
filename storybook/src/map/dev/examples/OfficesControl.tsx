import React from 'react'
import { DatasetControl } from '@talxis/frontend'
import { loadOffices } from './offices'

/** What each map is drawn in: a DatasetControl with a ribbon, a search and the offices. */
export const OfficesControl = (props: { onLoad?: typeof loadOffices; height?: string; children: React.ReactNode }) => <DatasetControl.Root onLoad={props.onLoad ?? loadOffices} height={props.height}>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <DatasetControl.Ribbon />
        </DatasetControl.Header.Start>
        <DatasetControl.Header.End>
            <DatasetControl.QuickFind />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Notifications />
    <DatasetControl.Body>{props.children}</DatasetControl.Body>
</DatasetControl.Root>
