import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { ApiKeyGate } from '../../../map/dev/ApiKeyGate'
import { MapExamples, type IMapExample } from '../../../map/dev/MapExamples'

const KEYLESS: IMapExample[] = [
    { title: 'OpenStreetMap, the default', path: 'basics/ReturnedAtOnce' },
    { title: 'OpenTopoMap: terrain', path: 'tiles/OpenTopoMap' },
    { title: 'CyclOSM: cycling', path: 'tiles/CyclOsm' },
    { title: 'Esri: satellite', path: 'tiles/EsriSatellite' },
    { title: 'Esri: dark', path: 'tiles/EsriDark' },
    { title: 'Esri: satellite with place names, through onRenderTileLayer', path: 'tiles/EsriPlaceNames' },
]

const HERE: IMapExample[] = [
    { title: 'HERE: Lite, day', path: 'tiles/Here' },
    { title: 'HERE: Lite, night', path: 'tiles/Here', replace: { 'lite.day': 'lite.night' } },
    { title: 'HERE: Explore, day', path: 'tiles/Here', replace: { 'lite.day': 'explore.day' } },
    { title: 'HERE: Explore, night', path: 'tiles/Here', replace: { 'lite.day': 'explore.night' } },
    { title: 'HERE: Terrain', path: 'tiles/Here', replace: { 'lite.day': 'topo.day' } },
    { title: 'HERE: Logistics', path: 'tiles/Here', replace: { 'lite.day': 'logistics.day' } },
    { title: 'HERE: Satellite', path: 'tiles/Here', replace: { 'lite.day': 'satellite.day' } },
    { title: 'HERE: Satellite with place names', path: 'tiles/Here', replace: { 'lite.day': 'explore.satellite.day' } },
]

const MAPY: IMapExample[] = [
    { title: 'Mapy.com: basic', path: 'tiles/Mapy' },
    { title: 'Mapy.com: outdoor', path: 'tiles/Mapy', replace: { "'basic'": "'outdoor'" } },
    { title: 'Mapy.com: winter', path: 'tiles/Mapy', replace: { "'basic'": "'winter'", "'256@2x'": "'256'" } },
    { title: 'Mapy.com: aerial', path: 'tiles/Mapy', replace: { "'basic'": "'aerial'", "'256@2x'": "'256'" } },
    { title: 'Mapy.com: aerial with place names, through onRenderTileLayer', path: 'tiles/MapyPlaceNames' },
]

const meta = {
    title: 'Dev/Map/Leaflet tiles',
    tags: ['dev-only'],
    component: MapExamples,
    parameters: {
        docs: {
            disable: true,
        },
    },
} satisfies Meta<typeof MapExamples>

export default meta

type Story = StoryObj

export const Keyless: Story = {
    name: 'Without a key',
    render: () => <MapExamples examples={KEYLESS} />,
}

export const Here: Story = {
    name: 'HERE',
    render: () => <ApiKeyGate label='HERE API key'>
        {apiKey => <MapExamples examples={HERE} apiKey={apiKey} />}
    </ApiKeyGate>,
}

export const Mapy: Story = {
    name: 'Mapy.com',
    render: () => <ApiKeyGate label='Mapy.com API key'>
        {apiKey => <MapExamples examples={MAPY} apiKey={apiKey} />}
    </ApiKeyGate>,
}
