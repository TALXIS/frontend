import React from 'react'
import { Map, createGeolocationModule } from '@talxis/frontend'
import { OfficesControl } from '../OfficesControl'

const loadPins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })

const modules = [createGeolocationModule({ enableLocationButton: false })]

const GridExample = () => <OfficesControl>
    <Map.Leaflet.Root onLoad={loadPins} modules={modules} height='320px' />
</OfficesControl>
