import React from 'react'
import { Map } from '@talxis/frontend'
import { OfficesControl } from '../OfficesControl'
import { loadNoOffices } from '../offices'

const loadPins = () => ({
    fieldMapping: { latitude: 'lat', longitude: 'lng' },
    defaultView: { center: { latitude: 50.0755, longitude: 14.4378 }, zoom: 11 },
})

const GridExample = () => <OfficesControl onLoad={loadNoOffices}>
    <Map.Leaflet.Root onLoad={loadPins} height='320px' />
</OfficesControl>
