import React from 'react'
import { Map } from '@talxis/frontend'
import { OfficesControl } from '../OfficesControl'

const loadPins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })

const MAP_SET = 'basic'
//only basic and outdoor have sharp tiles
const TILE_SIZE = '256@2x'

//Mapy.com's licence wants its logo over the map, at least 32px tall and linked
const MapyLogo = () => <a href='https://mapy.com/' target='_blank' rel='noreferrer' style={{ position: 'absolute', left: 10, bottom: 10, zIndex: 1000 }}>
    <img src='https://api.mapy.com/img/api/logo_green.svg' alt='Mapy.com' style={{ display: 'block', height: 32 }} />
</a>

const GridExample = (props: { apiKey: string }) => <OfficesControl>
    <div style={{ position: 'relative' }}>
        <Map.Leaflet.Root
            onLoad={loadPins}
            height='320px'
            tileUrl={`https://api.mapy.com/v1/maptiles/${MAP_SET}/${TILE_SIZE}/{z}/{x}/{y}?apikey=${encodeURIComponent(props.apiKey)}`}
            attribution={'<a href="https://api.mapy.com/copyright" target="_blank">&copy; Seznam.cz a.s. and others</a>'}
            zoom={{ max: 19 }} />
        <MapyLogo />
    </div>
</OfficesControl>
