import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { EmptyMaps, GoogleOnLoadMap, MapBesideGrid, MaxZoomMaps, OnLoadMaps } from '../../../map/dev/BasicsMaps'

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

export const MaxZoom: Story = {
    name: 'Max zoom',
    render: () => <div style={{ padding: 18 }}><MaxZoomMaps /></div>,
}

export const Google: Story = {
    name: 'Google Maps',
    render: () => <div style={{ padding: 18 }}><GoogleOnLoadMap /></div>,
}
