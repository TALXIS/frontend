import React from 'react'
import { Map } from '@talxis/frontend'
import { OfficesControl } from '../OfficesControl'

const createLoadPins = () => {
    let hasFailed = false
    return () => {
        if (!hasFailed) {
            hasFailed = true
            throw new Error('The field mapping could not be loaded.')
        }
        return { fieldMapping: { latitude: 'lat', longitude: 'lng' } }
    }
}

const GridExample = () => {
    const [loadPins] = React.useState(createLoadPins)
    return <OfficesControl>
        <Map.Leaflet.Root onLoad={loadPins} height='320px' />
    </OfficesControl>
}
