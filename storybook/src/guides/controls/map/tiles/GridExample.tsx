import React from 'react'
import { DatasetControl, Map, useTheme } from '@talxis/frontend'
import { loadCities } from './cities'

const loadPins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })

const ESRI = 'Tiles &copy; <a href="https://www.esri.com">Esri</a>'

//left out, the map draws OpenStreetMap's light tiles
const TILES: { [key: string]: { tileUrl?: string; attribution?: string } } = {
    streets: {},
    dark: { tileUrl: 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}', attribution: ESRI },
    satellite: { tileUrl: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', attribution: ESRI },
}

const GridExample = () => {
    //tiles ignore the app theme, so the dark theme starts on dark tiles
    const [tiles, setTiles] = React.useState(useTheme().isInverted ? 'dark' : 'streets')

    const loadCommands = () => [
        { id: 'streets', label: 'Streets', icon: { name: 'Street' }, onExecute: () => setTiles('streets') },
        { id: 'dark', label: 'Dark', icon: { name: 'ClearNight' }, onExecute: () => setTiles('dark') },
        { id: 'satellite', label: 'Satellite', icon: { name: 'Globe' }, onExecute: () => setTiles('satellite') },
    ]

    return <DatasetControl.Root onLoad={loadCities}>
        <DatasetControl.Header>
            <DatasetControl.Header.Start>
                <DatasetControl.Ribbon enableRefresh={false} onLoad={loadCommands} />
            </DatasetControl.Header.Start>
            <DatasetControl.Header.End>
                <DatasetControl.QuickFind />
            </DatasetControl.Header.End>
        </DatasetControl.Header>
        <DatasetControl.Body>
            <Map.Leaflet.Root onLoad={loadPins} height='440px' {...TILES[tiles]} />
        </DatasetControl.Body>
    </DatasetControl.Root>
}
