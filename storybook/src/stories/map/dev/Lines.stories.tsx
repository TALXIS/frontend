import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { ApiKeyGate } from '../../../map/dev/ApiKeyGate'
import { MapExamples, type IMapExample } from '../../../map/dev/MapExamples'
import { ON_GOOGLE } from '../../../map/dev/onGoogle'

const LINES: IMapExample[] = [
    { title: 'Lines read from the records, coloured by status', path: 'lines/FromRecords' },
    { title: 'Lines from a store of your own, a second later', path: 'lines/OwnStore' },
]

const LINES_GOOGLE = LINES.map((example): IMapExample => ({ ...example, replace: ON_GOOGLE }))

const meta = {
    title: 'Dev/Map/Lines',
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
    render: () => <MapExamples examples={LINES} />,
}

export const Google: Story = {
    name: 'Google Maps',
    render: () => <ApiKeyGate label='Google Maps API key'>
        {apiKey => <MapExamples examples={LINES_GOOGLE} apiKey={apiKey} />}
    </ApiKeyGate>,
}
