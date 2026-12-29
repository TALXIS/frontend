import React from 'react'
import { DefaultButton } from '@fluentui/react'
import { Map, useMap } from '@talxis/frontend'
import { OfficesControl } from '../OfficesControl'

const loadPins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })

const ShowAll = () => {
    const { viewport } = useMap()
    return <DefaultButton text='Show all' onClick={() => viewport.fit()} />
}

const GridExample = () => <OfficesControl>
    <Map.Leaflet.Root onLoad={loadPins} height='320px'>
        <Map.Overlay>
            <ShowAll />
        </Map.Overlay>
    </Map.Leaflet.Root>
</OfficesControl>
