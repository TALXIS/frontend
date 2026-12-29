import React from 'react'
import { Map, createPathsModule, type IMap, type IMapPath, type IPathsStore } from '@talxis/frontend'
import { OfficesControl } from '../OfficesControl'
import { loadStops } from './rounds'
import { fetchRounds } from './server'

const loadPins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })

class RoundsStore implements IPathsStore {
    private _map: IMap

    constructor(map: IMap) {
        this._map = map
    }

    public async loadPaths(): Promise<IMapPath[]> {
        return fetchRounds(this._map.provider.getSearchQuery())
    }
}

const MODULES = [createPathsModule({ createStore: map => new RoundsStore(map) })]

//search for Brno: one pin is left, and its whole round stays
const GridExample = () => <OfficesControl onLoad={loadStops}>
    <Map.Leaflet.Root onLoad={loadPins} modules={MODULES} height='420px' />
</OfficesControl>
