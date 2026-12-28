import React from 'react'
import { createGeolocationModule, DatasetControl, Map } from '@talxis/frontend'
import { loadOffices } from './offices'

//the columns a pin's position comes from
const loadPins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })

//adds Go to my location to the ribbon, and asks for the location only there
const MODULES = [createGeolocationModule({ enableLocateOnLoad: false })]

const GridExample = () => <DatasetControl.Root onLoad={loadOffices}>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <DatasetControl.Ribbon />
        </DatasetControl.Header.Start>
        <DatasetControl.Header.End>
            <DatasetControl.QuickFind />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Map.Leaflet.Root onLoad={loadPins} modules={MODULES} height='420px' />
    </DatasetControl.Body>
</DatasetControl.Root>
