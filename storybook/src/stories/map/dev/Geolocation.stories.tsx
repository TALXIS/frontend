import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { GeolocationMaps, GoogleGeolocationMaps } from '../../../map/dev/GeolocationMaps'

const meta = {
    title: 'Dev/Map/Geolocation',
    tags: ['dev-only'],
    component: GeolocationMaps,
    parameters: {
        docs: {
            disable: true,
        },
    },
} satisfies Meta<typeof GeolocationMaps>

export default meta

type Story = StoryObj<typeof meta>

/** The browser asks for the location as the story opens. */
export const Leaflet: Story = {
    render: () => <div style={{ padding: 18 }}><GeolocationMaps /></div>,
}

export const Google: Story = {
    name: 'Google Maps',
    render: () => <div style={{ padding: 18 }}><GoogleGeolocationMaps /></div>,
}
