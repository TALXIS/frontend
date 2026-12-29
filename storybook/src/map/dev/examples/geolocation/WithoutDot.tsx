import React from 'react'
import { Map, createGeolocationModule } from '@talxis/frontend'
import { OfficesControl } from '../OfficesControl'
import { loadNoOffices } from '../offices'

const loadPins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })

const modules = [createGeolocationModule({ enableLocationDot: false })]

const GridExample = () => <OfficesControl onLoad={loadNoOffices}>
    <Map.Leaflet.Root onLoad={loadPins} modules={modules} height='320px' />
</OfficesControl>
