import React from 'react'
import { Map, createPathsModule, createRecordPathsStore } from '@talxis/frontend'
import { OfficesControl } from '../OfficesControl'
import { loadStops, STATUSES } from './rounds'

const loadPins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })

const MODULES = [createPathsModule({
    createStore: createRecordPathsStore({ fieldMapping: { group: 'round', sequence: 'stop', color: 'status' } }),
})]

const GridExample = () => <OfficesControl onLoad={loadStops}>
    <Map.Leaflet.Root onLoad={loadPins} modules={[{
        onLoad: (map, par) => par.signal.addEventListener()
    }]} height='420px'>
        <Map.Overlay>
            <Map.Legend>
                {STATUSES.map(status => <Map.Legend.Item key={status.Value} color={status.Color} text={status.Label} />)}
            </Map.Legend>
        </Map.Overlay>
    </Map.Leaflet.Root>
</OfficesControl>
