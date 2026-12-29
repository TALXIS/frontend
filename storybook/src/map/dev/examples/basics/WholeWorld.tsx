import React from 'react'
import { Map } from '@talxis/frontend'
import { OfficesControl } from '../OfficesControl'
import { loadNoOffices } from '../offices'

const loadPins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })

const GridExample = () => <OfficesControl onLoad={loadNoOffices}>
    <Map.Leaflet.Root onLoad={loadPins} height='320px' />
</OfficesControl>
