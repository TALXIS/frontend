import React from 'react'
import { Map, Grid, createRowSelectionModule, DatasetControl, IGrid, ILeaflet } from '@talxis/frontend'
import { Stack } from '@fluentui/react'
import { loadStores } from './stores'
import { SelectedPin } from './SelectedPin'

const loadPins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })

const onGridSetup = (grid: IGrid) => {
    grid.hooks.openRecord.add(request => {
        request.isHandled = true
        //the map beside the grid, found through the control both are in
        const map = grid.datasetControl.controls.find('map')
        const point = map?.getPoint(request.record)
        if (map && point) {
            (map.modules.get('library') as ILeaflet).getInstance()?.flyTo([point.latitude, point.longitude], 13)
        }
    })
}

const GridExample = () => <DatasetControl.Root onLoad={loadStores}>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.QuickFind />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Stack horizontal wrap tokens={{ childrenGap: 12 }}>
            <Stack.Item grow styles={{ root: { flexBasis: 340 } }}>
                <Grid.ClientSide onSetup={onGridSetup} modules={[createRowSelectionModule({ mode: 'multiple' })]} />
            </Stack.Item>
            <Stack.Item grow styles={{ root: { flexBasis: 340 } }}>
                <Map.Leaflet.Root
                    onLoad={loadPins}
                    height='360px'
                    components={{ marker: { pin: { onRenderPin: props => <SelectedPin {...props} /> } } }} />
            </Stack.Item>
        </Stack>
    </DatasetControl.Body>
</DatasetControl.Root>
