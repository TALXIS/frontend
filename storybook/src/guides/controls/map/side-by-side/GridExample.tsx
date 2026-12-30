import React from 'react'
import { Flex, Map, Grid, createRowSelectionModule, DatasetControl, IGrid, ILeaflet } from '@talxis/frontend'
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
        <Flex.Row wrap gap={12}>
            <Flex.Fill minWidth={340}>
                <Grid.ClientSide onSetup={onGridSetup} modules={[createRowSelectionModule({ mode: 'multiple' })]} />
            </Flex.Fill>
            <Flex.Fill minWidth={340}>
                <Map.Leaflet.Root
                    onLoad={loadPins}
                    height='360px'
                    components={{ point: { onRender: props => <SelectedPin {...props} /> } }} />
            </Flex.Fill>
        </Flex.Row>
    </DatasetControl.Body>
</DatasetControl.Root>
