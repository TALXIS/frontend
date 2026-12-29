import React from 'react'
import { DefaultButton, Text } from '@fluentui/react'
import { Map, createGeolocationModule, type IMap } from '@talxis/frontend'
import { OfficesControl } from '../OfficesControl'

const loadPins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })

const modules = [createGeolocationModule({ enableLocateOnLoad: false, enableLocationButton: false })]

const GridExample = () => {
    const [map, setMap] = React.useState<IMap>()
    const [message, setMessage] = React.useState('')
    const onLocate = async () => {
        try {
            await map?.modules.find('geolocation')?.showUserLocation()
            setMessage('')
        }
        catch (error) {
            setMessage((error as GeolocationPositionError).message)
        }
    }
    return <OfficesControl>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <DefaultButton text='Go to my location' disabled={!map} onClick={onLocate} />
            <DefaultButton text='Show all' disabled={!map} onClick={() => map?.viewport.fit()} />
            <Text>{message}</Text>
        </div>
        <Map.Leaflet.Root onLoad={loadPins} onReady={setMap} modules={modules} height='320px' />
    </OfficesControl>
}
