import React from 'react'
import { createRowSelectionModule, DatasetControl, Flex, Grid, Map, useTheme } from '@talxis/frontend'
import type { IGrid, ILeaflet, ILeafletComponents } from '@talxis/frontend'
import { VisitCard } from './VisitCard'
import { VISIT_PIN } from './VisitPin'
import { VisitsRibbon } from './VisitsRibbon'
import { loadVisits } from './views'

const loadPins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })
const MAP_COMPONENTS: ILeafletComponents = { point: { ...VISIT_PIN, popup: { onRender: () => <VisitCard /> } } }

//map tiles do not follow the app's theme
const DARK_TILES = {
    tileUrl: 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; <a href="https://www.esri.com">Esri</a>',
}

const gridModules = [createRowSelectionModule({ mode: 'multiple' })]

export const GridExample = () => {
    const isDark = useTheme().isInverted

    const onGridSetup = (grid: IGrid) => {
        //a click on a customer picks the visit and flies to its pin
        grid.hooks.openRecord.add(request => {
            request.isHandled = true
            const map = grid.datasetControl.controls.find('map')
            const point = map?.getPoint(request.record)
            if (map && point) {
                (map.modules.get('library') as ILeaflet).getInstance()?.flyTo([point.latitude, point.longitude], 13)
            }
        })
    }

    return <DatasetControl.Root onLoad={loadVisits}>
        <DatasetControl.Header>
            <DatasetControl.Header.Start>
                <DatasetControl.ViewSwitcher />
            </DatasetControl.Header.Start>
            <DatasetControl.Header.End>
                <VisitsRibbon />
                <DatasetControl.QuickFind />
            </DatasetControl.Header.End>
        </DatasetControl.Header>
        <DatasetControl.Body>
            {/* both draw the same records, and share the search and the selection */}
            <Flex.Row wrap gap={12}>
                <Flex.Fill grow={2} minWidth={340}>
                    <Grid.ClientSide enableOptionSetColors modules={gridModules} onSetup={onGridSetup} />
                </Flex.Fill>
                <Flex.Fill grow={3} minWidth={340}>
                    <Map.Leaflet.Root onLoad={loadPins} height='580px' components={MAP_COMPONENTS} {...(isDark ? DARK_TILES : {})} />
                </Flex.Fill>
            </Flex.Row>
        </DatasetControl.Body>
    </DatasetControl.Root>
}
