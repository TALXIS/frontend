import React from 'react'
import { Stack } from '@fluentui/react'
import { createEditingModule, DatasetControl, Grid, Map } from '@talxis/frontend'
import { loadVisits } from './visits'
import { VISIT_MARKER } from './VisitMarker'
import { DayProgress } from './DayProgress'

const HALF = { root: { flexBasis: 340 } }
const loadPins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })

const GridExample = () => <DatasetControl.Root onLoad={loadVisits}>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <DatasetControl.Ribbon />
        </DatasetControl.Header.Start>
        <DatasetControl.Header.End>
            <DatasetControl.QuickFind />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <DayProgress />
        <Stack horizontal wrap tokens={{ childrenGap: 12 }}>
            <Stack.Item grow styles={HALF}>
                <Grid.ClientSide enableOptionSetColors modules={[createEditingModule({ enableAutoSave: true })]} />
            </Stack.Item>
            <Stack.Item grow styles={HALF}>
                <Map.Leaflet.Root onLoad={loadPins} height='340px' components={{ marker: VISIT_MARKER }} />
            </Stack.Item>
        </Stack>
    </DatasetControl.Body>
</DatasetControl.Root>
