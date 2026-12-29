import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { ApiKeyGate } from '../../../map/dev/ApiKeyGate'
import { MapExamples, type IMapExample } from '../../../map/dev/MapExamples'
import { ON_GOOGLE } from '../../../map/dev/onGoogle'

const PLAIN: IMapExample[] = [
    { title: '5,000 points without clustering', path: 'many-points/Default' },
]

const CLUSTERED: IMapExample[] = [
    { title: '5,000 points with clustering', path: 'many-points/Clustered' },
]

const onGoogle = (examples: IMapExample[]) => examples.map((example): IMapExample => ({ ...example, replace: ON_GOOGLE }))

const PLAIN_GOOGLE = onGoogle(PLAIN)
const CLUSTERED_GOOGLE = onGoogle(CLUSTERED)

const meta = {
    title: 'Dev/Map/Many points',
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

export const Leaflet: Story = {
    render: () => <MapExamples examples={PLAIN} />,
}

export const LeafletClustered: Story = {
    name: 'Leaflet, clustered',
    render: () => <MapExamples examples={CLUSTERED} />,
}

export const Google: Story = {
    name: 'Google Maps',
    render: () => <ApiKeyGate label='Google Maps API key'>
        {apiKey => <MapExamples examples={PLAIN_GOOGLE} apiKey={apiKey} />}
    </ApiKeyGate>,
}

export const GoogleClustered: Story = {
    name: 'Google Maps, clustered',
    render: () => <ApiKeyGate label='Google Maps API key'>
        {apiKey => <MapExamples examples={CLUSTERED_GOOGLE} apiKey={apiKey} />}
    </ApiKeyGate>,
}
