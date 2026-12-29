import React from 'react'
import { Map } from '@talxis/frontend'
import { OfficesControl } from '../OfficesControl'
import { loadNoOffices } from '../offices'

const loadPins = () => ({
    fieldMapping: { latitude: 'lat', longitude: 'lng' },
    defaultView: { bounds: { north: 48, south: 45, west: 6, east: 14 }, padding: 16 },
})

const GridExample = () => <OfficesControl onLoad={loadNoOffices}>
    <Map.Leaflet.Root onLoad={loadPins} height='320px' />
</OfficesControl>
