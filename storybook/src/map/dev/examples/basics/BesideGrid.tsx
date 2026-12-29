import React from 'react'
import { DefaultButton } from '@fluentui/react'
import { Grid, Map, type IGrid } from '@talxis/frontend'
import { OfficesControl } from '../OfficesControl'

const loadPins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })

const showOpenedOnMap = (grid: IGrid) => {
    grid.hooks.openRecord.add(request => {
        request.isHandled = true
        const map = grid.datasetControl.controls.find('map')
        const point = map?.getPoint(request.record)
        if (point) {
            map?.viewport.setView({ center: point, zoom: 13 })
        }
    })
}

const GridExample = () => {
    const [isMapShown, setIsMapShown] = React.useState(true)
    return <OfficesControl>
        <DefaultButton text={isMapShown ? 'Hide the map' : 'Show the map'} onClick={() => setIsMapShown(!isMapShown)} style={{ marginBottom: 8 }} />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <Grid.ClientSide onSetup={showOpenedOnMap} />
            {isMapShown && <Map.Leaflet.Root onLoad={loadPins} height='320px' />}
        </div>
    </OfficesControl>
}
