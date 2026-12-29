import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { ApiKeyGate } from '../../../map/dev/ApiKeyGate'
import { FullPageExample } from '../../../map/dev/MapExamples'
import { ON_GOOGLE } from '../../../map/dev/onGoogle'

const meta = {
    title: 'Dev/Map/Full page',
    tags: ['dev-only'],
    component: FullPageExample,
    parameters: {
        layout: 'fullscreen',
        docs: {
            disable: true,
        },
    },
} satisfies Meta<typeof FullPageExample>

export default meta

type Story = StoryObj

const PAGE: React.CSSProperties = { display: 'flex', flexDirection: 'column', height: '100vh' }

/** The map takes the height the page leaves it, and follows the window. */
export const Leaflet: Story = {
    render: () => <div style={PAGE}>
        <FullPageExample path='basics/FullPage' />
    </div>,
}

export const Google: Story = {
    name: 'Google Maps',
    render: () => <div style={PAGE}>
        <ApiKeyGate label='Google Maps API key'>
            {apiKey => <FullPageExample path='basics/FullPage' replace={ON_GOOGLE} apiKey={apiKey} />}
        </ApiKeyGate>
    </div>,
}
