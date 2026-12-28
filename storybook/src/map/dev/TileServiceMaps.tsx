import React from 'react'
import { TileLayer } from 'react-leaflet'
import { Map, PcfContextProvider } from '@talxis/frontend'
import { ApiKeyGate, loadOfficePins, MapSection } from './BasicsMaps'

type ILeafletProps = React.ComponentProps<typeof Map.Leaflet.Root>

interface ITileService extends Pick<ILeafletProps, 'tileUrl' | 'attribution' | 'zoom' | 'components'> {
    title: string
}

const OPEN_STREET_MAP = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
const ESRI = 'Tiles &copy; <a href="https://www.esri.com">Esri</a>'
const MAPY = '<a href="https://api.mapy.com/copyright" target="_blank">&copy; Seznam.cz a.s. and others</a>'
const HERE = `&copy; ${new Date().getFullYear()} <a href="https://legal.here.com/terms" target="_blank">HERE</a>`

const KEYLESS_SERVICES: ITileService[] = [
    { title: 'OpenStreetMap, the default' },
    {
        title: 'OpenTopoMap: terrain',
        tileUrl: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
        attribution: `${OPEN_STREET_MAP}, SRTM | &copy; <a href="https://opentopomap.org">OpenTopoMap</a> (CC-BY-SA)`,
        zoom: { max: 17 },
    },
    {
        title: 'CyclOSM: cycling',
        tileUrl: 'https://{s}.tile-cyclosm.openstreetmap.fr/cyclosm/{z}/{x}/{y}.png',
        attribution: `<a href="https://www.cyclosm.org">CyclOSM</a> | ${OPEN_STREET_MAP}`,
        zoom: { max: 19 },
    },
    {
        title: 'Esri: satellite',
        tileUrl: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
        attribution: ESRI,
        zoom: { max: 19 },
    },
    {
        title: 'Esri: dark',
        tileUrl: 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}',
        attribution: ESRI,
        zoom: { max: 16 },
    },
    {
        title: 'Esri: satellite with place names, through onRenderTileLayer',
        tileUrl: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
        attribution: ESRI,
        components: {
            map: {
                onRenderTileLayer: props => <>
                    <Map.Leaflet.Ui.Map.TileLayer {...props} />
                    <TileLayer url='https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}' maxZoom={props.maxZoom} />
                </>,
            },
        },
    },
]

const getHereServices = (apiKey: string): ITileService[] => [
    ['Lite, day', 'lite.day'],
    ['Lite, night', 'lite.night'],
    ['Explore, day', 'explore.day'],
    ['Explore, night', 'explore.night'],
    ['Terrain', 'topo.day'],
    ['Logistics', 'logistics.day'],
    ['Satellite', 'satellite.day'],
    ['Satellite with place names', 'explore.satellite.day'],
].map(([title, style]) => ({
    title: `HERE: ${title}`,
    tileUrl: `https://maps.hereapi.com/v3/base/mc/{z}/{x}/{y}/png8?style=${style}&size=512&ppi=200&apiKey=${encodeURIComponent(apiKey)}`,
    attribution: HERE,
    zoom: { max: 20 },
}))

const getMapyTileUrl = (mapset: string, tileSize: string, apiKey: string) => `https://api.mapy.com/v1/maptiles/${mapset}/${tileSize}/{z}/{x}/{y}?apikey=${encodeURIComponent(apiKey)}`

//only the basic and outdoor map sets have sharp tiles
const getMapyServices = (apiKey: string): ITileService[] => [
    { title: 'Mapy.com: basic', tileUrl: getMapyTileUrl('basic', '256@2x', apiKey), attribution: MAPY, zoom: { max: 19 } },
    { title: 'Mapy.com: outdoor', tileUrl: getMapyTileUrl('outdoor', '256@2x', apiKey), attribution: MAPY, zoom: { max: 19 } },
    { title: 'Mapy.com: winter', tileUrl: getMapyTileUrl('winter', '256', apiKey), attribution: MAPY, zoom: { max: 19 } },
    { title: 'Mapy.com: aerial', tileUrl: getMapyTileUrl('aerial', '256', apiKey), attribution: MAPY, zoom: { max: 19 } },
    {
        title: 'Mapy.com: aerial with place names, through onRenderTileLayer',
        tileUrl: getMapyTileUrl('aerial', '256', apiKey),
        attribution: MAPY,
        zoom: { max: 19 },
        components: {
            map: {
                onRenderTileLayer: props => <>
                    <Map.Leaflet.Ui.Map.TileLayer {...props} />
                    <TileLayer url={getMapyTileUrl('names-overlay', '256', apiKey)} maxZoom={props.maxZoom} />
                </>,
            },
        },
    },
]

//Mapy.com's licence wants its logo over the map, at least 32px tall and linked
const MapyLogo = () => <a href='https://mapy.com/' target='_blank' rel='noreferrer' style={{ position: 'absolute', left: 10, bottom: 10, zIndex: 1000 }}>
    <img src='https://api.mapy.com/img/api/logo_green.svg' alt='Mapy.com' style={{ display: 'block', height: 32 }} />
</a>

const TileServices = (props: { services: ITileService[]; children?: React.ReactNode }) => <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(480px, 100%), 1fr))', gap: 32 }}>
    {props.services.map(({ title, ...service }) => <MapSection key={title} title={title}>
        <div style={{ position: 'relative' }}>
            <Map.Leaflet.Root {...service} onLoad={loadOfficePins} height='320px' />
            {props.children}
        </div>
    </MapSection>)}
</div>

/** Tile services that draw without a key. */
export const KeylessTileMaps = () => <PcfContextProvider>
    <TileServices services={KEYLESS_SERVICES} />
</PcfContextProvider>

/** HERE's map styles. */
export const HereTileMaps = () => <ApiKeyGate label='HERE API key'>
    {apiKey => <TileServices services={getHereServices(apiKey)} />}
</ApiKeyGate>

/** Mapy.com's map sets, with the logo its licence requires. */
export const MapyTileMaps = () => <ApiKeyGate label='Mapy.com API key'>
    {apiKey => <TileServices services={getMapyServices(apiKey)}><MapyLogo /></TileServices>}
</ApiKeyGate>
