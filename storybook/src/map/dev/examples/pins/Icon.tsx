import React from 'react'
import { Map } from '@talxis/frontend'
import { OfficesControl } from '../OfficesControl'

const loadPins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })

const GridExample = () => <OfficesControl>
    <Map.Leaflet.Root onLoad={loadPins} components={{ point: { pin: { onRender: () => <Map.Ui.Point.Icon iconName='Shop' /> } } }} height='320px' />
</OfficesControl>
