import React from 'react'
import { Map } from '@talxis/frontend'
import { OfficesControl } from '../OfficesControl'

const loadPins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })

const STYLE = 'lite.day'

const GridExample = (props: { apiKey: string }) => <OfficesControl>
    <Map.Leaflet.Root
        onLoad={loadPins}
        height='320px'
        tileUrl={`https://maps.hereapi.com/v3/base/mc/{z}/{x}/{y}/png8?style=${STYLE}&size=512&ppi=200&apiKey=${encodeURIComponent(props.apiKey)}`}
        attribution={`&copy; ${new Date().getFullYear()} <a href="https://legal.here.com/terms" target="_blank">HERE</a>`}
        zoom={{ max: 20 }} />
</OfficesControl>
