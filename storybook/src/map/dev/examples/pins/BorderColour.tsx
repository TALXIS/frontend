import React from 'react'
import { Map } from '@talxis/frontend'
import { OfficesControl } from '../OfficesControl'

const loadPins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })

const GridExample = () => <OfficesControl>
    <Map.Leaflet.Root onLoad={loadPins} components={{ point: { onRender: props => <Map.Ui.Point {...props} colors={{ background: '#fde7e9', primary: '#a4262c' }} /> } }} height='320px' />
</OfficesControl>
