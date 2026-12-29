import React from 'react'
import { Map, createClusteringModule } from '@talxis/frontend'
import { OfficesControl } from '../OfficesControl'
import { loadOffices } from './offices'

const loadPins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })

const MODULES = [createClusteringModule()]

const GridExample = () => <OfficesControl onLoad={loadOffices}>
    <Map.Leaflet.Root onLoad={loadPins} modules={MODULES} height='600px' />
</OfficesControl>
