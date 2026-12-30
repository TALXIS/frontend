import React from 'react'
import { createEditingModule, DatasetControl, Flex, Grid, Map } from '@talxis/frontend'
import { loadVisits } from './visits'
import { VISIT_POINT } from './VisitPoint'
import { DayProgress } from './DayProgress'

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
        <Flex.Row wrap gap={12}>
            <Flex.Fill minWidth={340}>
                <Grid.ClientSide enableOptionSetColors modules={[createEditingModule({ enableAutoSave: true })]} />
            </Flex.Fill>
            <Flex.Fill minWidth={340}>
                <Map.Leaflet.Root onLoad={loadPins} height='340px' components={{ point: VISIT_POINT }} />
            </Flex.Fill>
        </Flex.Row>
    </DatasetControl.Body>
</DatasetControl.Root>
