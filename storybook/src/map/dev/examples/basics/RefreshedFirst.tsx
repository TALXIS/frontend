import React from 'react'
import { Map, type IMap } from '@talxis/frontend'
import { OfficesControl } from '../OfficesControl'

const loadPins = async (map: IMap) => {
    await map.provider.refresh()
    await new Promise(resolve => setTimeout(resolve, 2000))
    return { fieldMapping: { latitude: 'lat', longitude: 'lng' } }
}

const GridExample = () => <OfficesControl>
    <Map.Leaflet.Root onLoad={loadPins} height='320px' />
</OfficesControl>
