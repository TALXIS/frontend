import React from 'react'
import { Map } from '@talxis/frontend'
import { OfficesControl } from '../OfficesControl'

const loadPins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })

const POSITIONS = ['topLeft', 'topRight', 'bottomLeft', 'bottomRight'] as const

const GridExample = () => <OfficesControl>
    <Map.Leaflet.Root onLoad={loadPins} height='320px'>
        {POSITIONS.map(position => <Map.Overlay key={position} position={position}>
            <Map.Legend>
                <Map.Legend.Item text={position} />
            </Map.Legend>
        </Map.Overlay>)}
    </Map.Leaflet.Root>
</OfficesControl>
