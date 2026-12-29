import React from 'react'
import { Map, createGeolocationModule } from '@talxis/frontend'
import { OfficesControl } from '../OfficesControl'
import { loadNoOffices } from '../offices'

const loadPins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })

const modules = [createGeolocationModule()]

const GridExample = (props: { apiKey: string }) => <OfficesControl onLoad={loadNoOffices}>
    <Map.GoogleMaps.Root apiKey={props.apiKey} onLoad={loadPins} modules={modules} height='320px' />
</OfficesControl>
