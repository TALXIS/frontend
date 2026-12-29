import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { ApiKeyGate } from '../../../map/dev/ApiKeyGate'
import { MapExamples, type IMapExample } from '../../../map/dev/MapExamples'
import { ON_GOOGLE } from '../../../map/dev/onGoogle'

const CLUSTERING: IMapExample[] = [
    { title: '360 offices in six cities', path: 'clustering/Default' },
    { title: 'Five companies at one address: the badge opens their cards', path: 'clustering/OneAddress' },
    { title: 'A badge of your own, and a radius of 80 pixels', path: 'clustering/OwnBadge' },
    { title: 'Badges of 5 to 20 offices', path: 'clustering/PointLimits' },
    { title: 'Stops on a line keep their pins', path: 'clustering/WithLines' },
]

const CLUSTERING_GOOGLE = CLUSTERING.map((example): IMapExample => ({ ...example, replace: ON_GOOGLE }))

const meta = {
    title: 'Dev/Map/Clustering',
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
    render: () => <MapExamples examples={CLUSTERING} />,
}

export const Google: Story = {
    name: 'Google Maps',
    render: () => <ApiKeyGate label='Google Maps API key'>
        {apiKey => <MapExamples examples={CLUSTERING_GOOGLE} apiKey={apiKey} />}
    </ApiKeyGate>,
}
