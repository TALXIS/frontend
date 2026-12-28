import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { EmptyMaps, MapBesideGrid, OnLoadMaps, ZoomMaps } from '../../../map/dev/BasicsMaps'
import { GoogleFullMap } from '../../../map/dev/GoogleFullMap'

const meta = {
    title: 'Dev/Map/Basics',
    tags: ['dev-only'],
    component: OnLoadMaps,
    parameters: {
        docs: {
            disable: true,
        },
    },
} satisfies Meta<typeof OnLoadMaps>

export default meta

type Story = StoryObj<typeof meta>

/** The field mapping returned from the map's `onLoad`: at once, later, and after a failure. */
export const OnLoad: Story = {
    name: 'Field mapping from onLoad',
    render: () => <div style={{ padding: 18 }}><OnLoadMaps /></div>,
}

/** A map without pins: `defaultView` and a missing column. */
export const Empty: Story = {
    name: 'Without pins',
    render: () => <div style={{ padding: 18 }}><EmptyMaps /></div>,
}

export const BesideGrid: Story = {
    name: 'Beside a grid',
    render: () => <div style={{ padding: 18 }}><MapBesideGrid /></div>,
}

export const Zoom: Story = {
    name: 'Zoom limits',
    render: () => <div style={{ padding: 18 }}><ZoomMaps /></div>,
}

/** Everything the map can do, on Google Maps; needs an API key. */
export const Google: Story = {
    name: 'Google Maps',
    render: () => <div style={{ padding: 18 }}><GoogleFullMap /></div>,
}
