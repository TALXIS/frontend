import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { ApiKeyGate } from '../../../map/dev/ApiKeyGate'
import { MapExamples, type IMapExample } from '../../../map/dev/MapExamples'

const GEOLOCATION: IMapExample[] = [
    { title: 'Without pins: moves to the user', path: 'geolocation/WithoutPins' },
    { title: 'With pins: stays on them, with the dot', path: 'geolocation/WithPins' },
    { title: 'With a default view: Prague until the user allows it', path: 'geolocation/WithDefaultView' },
    { title: 'Without the dot and its ring', path: 'geolocation/WithoutDot' },
    { title: 'Asked by Go to my location in the ribbon only', path: 'geolocation/OnRequest' },
    { title: 'A ribbon without Go to my location', path: 'geolocation/WithoutButton' },
    { title: "Asked by a button of the app's own", path: 'geolocation/OwnButton' },
    { title: 'A replaced dot', path: 'geolocation/ReplacedDot' },
    { title: 'A replaced ring', path: 'geolocation/ReplacedRing' },
    { title: 'Map.Anchor used by an app', path: 'geolocation/Anchor' },
]

const GEOLOCATION_GOOGLE: IMapExample[] = [
    { title: 'Without pins: moves to the user', path: 'geolocation/GoogleWithoutPins' },
    { title: "With pins and an anchor of the app's own", path: 'geolocation/GoogleWithAnchor' },
]

const meta = {
    title: 'Dev/Map/Geolocation',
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

/** The browser asks for the location as the story opens. */
export const Leaflet: Story = {
    render: () => <MapExamples examples={GEOLOCATION} />,
}

export const Google: Story = {
    name: 'Google Maps',
    render: () => <ApiKeyGate label='Google Maps API key'>
        {apiKey => <MapExamples examples={GEOLOCATION_GOOGLE} apiKey={apiKey} />}
    </ApiKeyGate>,
}
