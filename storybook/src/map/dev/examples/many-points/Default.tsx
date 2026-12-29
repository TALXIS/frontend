import React from 'react'
import { Map } from '@talxis/frontend'
import { OfficesControl } from '../OfficesControl'
import { loadOffices } from './offices'

const loadPins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })

const GridExample = () => <OfficesControl onLoad={loadOffices}>
    <Map.Leaflet.Root onLoad={loadPins} height='600px' />
</OfficesControl>
