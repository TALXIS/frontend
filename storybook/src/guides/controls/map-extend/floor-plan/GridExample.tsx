import React from 'react'
import { DatasetControl, IMapModule, Map } from '@talxis/frontend'
import { loadRooms } from './rooms'
import { FloorPlan } from './FloorPlan'

//no map library to wait for: the floor plan is plain HTML
const FLOOR_PLAN: IMapModule = { name: 'library', onLoad: () => ({ getInstance: () => undefined, getView: () => undefined, setView: () => undefined, attachElement: () => ({ setPoint: () => undefined, detach: () => undefined }), attachLine: () => ({ setLine: () => undefined, detach: () => undefined }) }) }

const loadPins = () => ({ fieldMapping: { latitude: 'y', longitude: 'x' } })

const GridExample = () => <DatasetControl.Root onLoad={loadRooms}>
    <Map.Root onLoad={loadPins} modules={[FLOOR_PLAN, {
        onLoad: (map, par) => par.signal.
    }]}>
        <FloorPlan />
    </Map.Root>
</DatasetControl.Root>
