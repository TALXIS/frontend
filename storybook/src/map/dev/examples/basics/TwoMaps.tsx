import React from 'react'
import { Map } from '@talxis/frontend'
import { OfficesControl } from '../OfficesControl'

const loadOfficePins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })
const loadWarehousePins = () => ({ fieldMapping: { latitude: 'warehouseLat', longitude: 'warehouseLng' } })

const GridExample = () => <OfficesControl>
    <Map.Leaflet.Root onLoad={loadOfficePins} height='200px' />
    <Map.Leaflet.Root onLoad={loadWarehousePins} height='200px' />
</OfficesControl>
