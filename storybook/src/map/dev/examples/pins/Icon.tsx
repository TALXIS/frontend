import React from 'react'
import { Map } from '@talxis/frontend'
import { OfficesControl } from '../OfficesControl'

const loadPins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })

const GridExample = () => <OfficesControl>
    <Map.Leaflet.Root onLoad={loadPins} components={{ marker: { pin: { onRender: () => <Map.Ui.Marker.Icon iconName='Shop' /> } } }} height='320px' />
</OfficesControl>
