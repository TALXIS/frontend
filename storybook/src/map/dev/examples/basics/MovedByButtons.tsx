import React from 'react'
import { DefaultButton } from '@fluentui/react'
import { Map, type IMap, type IMapView } from '@talxis/frontend'
import { OfficesControl } from '../OfficesControl'

const loadPins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })

const GridExample = () => {
    const [map, setMap] = React.useState<IMap>()
    const [savedView, setSavedView] = React.useState<IMapView>()
    return <OfficesControl>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <DefaultButton text='Prague' onClick={() => map?.viewport.setView({ center: { latitude: 50.0755, longitude: 14.4378 }, zoom: 11 })} />
            <DefaultButton text='Show all' onClick={() => map?.viewport.fit()} />
            <DefaultButton text='Remember view' onClick={() => setSavedView(map?.viewport.getCurrentView())} />
            <DefaultButton text='Go back to it' disabled={!savedView} onClick={() => savedView && map?.viewport.setView(savedView)} />
        </div>
        <Map.Leaflet.Root onLoad={loadPins} onReady={setMap} height='320px' />
    </OfficesControl>
}
