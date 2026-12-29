import React from 'react'
import { Map, createClusteringModule } from '@talxis/frontend'
import { OfficesControl } from '../OfficesControl'
import { loadOneAddress } from './manyOffices'

const loadPins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })

const MODULES = [createClusteringModule()]

const GridExample = () => <OfficesControl onLoad={loadOneAddress}>
    <Map.Leaflet.Root onLoad={loadPins} modules={MODULES} height='420px' />
</OfficesControl>
