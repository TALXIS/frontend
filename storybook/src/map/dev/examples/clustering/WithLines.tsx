import React from 'react'
import { Map, createClusteringModule, createPathsModule, createRecordPathsStore } from '@talxis/frontend'
import { OfficesControl } from '../OfficesControl'
import { loadRoundAndCustomers } from './round'

const loadPins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })

const MODULES = [
    createPathsModule({ createStore: createRecordPathsStore({ fieldMapping: { group: 'round', sequence: 'stop' } }) }),
    createClusteringModule(),
]

const GridExample = () => <OfficesControl onLoad={loadRoundAndCustomers}>
    <Map.Leaflet.Root onLoad={loadPins} modules={MODULES} height='420px' />
</OfficesControl>
