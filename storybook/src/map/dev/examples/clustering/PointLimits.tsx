import React from 'react'
import { Map, createClusteringModule } from '@talxis/frontend'
import { OfficesControl } from '../OfficesControl'
import { loadManyOffices } from './manyOffices'

const loadPins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })

const MODULES = [createClusteringModule({ points: { min: 5, max: 20 } })]

const GridExample = () => <OfficesControl onLoad={loadManyOffices}>
    <Map.Leaflet.Root onLoad={loadPins} modules={MODULES} height='420px' />
</OfficesControl>
