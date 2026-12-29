import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { ApiKeyGate } from '../../../map/dev/ApiKeyGate'
import { MapExamples, type IMapExample } from '../../../map/dev/MapExamples'
import { ON_GOOGLE } from '../../../map/dev/onGoogle'

const OVERLAYS: IMapExample[] = [
    { title: 'All four corners', path: 'overlays/Corners' },
    { title: 'A legend by colour', path: 'overlays/LegendByColour' },
    { title: 'A legend of 30 items, which scrolls', path: 'overlays/LongLegend' },
    { title: 'A legend with icons', path: 'overlays/LegendWithIcons' },
    { title: 'A button that moves the map', path: 'overlays/MovesMap' },
]

const OVERLAYS_GOOGLE = OVERLAYS.map((example): IMapExample => ({ ...example, replace: ON_GOOGLE }))

const meta = {
    title: 'Dev/Map/Overlays',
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

/** Content in the corners of the map, and a legend. */
export const Leaflet: Story = {
    render: () => <MapExamples examples={OVERLAYS} />,
}

export const Google: Story = {
    name: 'Google Maps',
    render: () => <ApiKeyGate label='Google Maps API key'>
        {apiKey => <MapExamples examples={OVERLAYS_GOOGLE} apiKey={apiKey} />}
    </ApiKeyGate>,
}
