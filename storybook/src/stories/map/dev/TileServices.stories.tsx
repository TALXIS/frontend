import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { HereTileMaps, KeylessTileMaps, MapyTileMaps } from '../../../map/dev/TileServiceMaps'

const meta = {
    title: 'Dev/Map/Leaflet tiles',
    tags: ['dev-only'],
    component: KeylessTileMaps,
    parameters: {
        docs: {
            disable: true,
        },
    },
} satisfies Meta<typeof KeylessTileMaps>

export default meta

type Story = StoryObj<typeof meta>

export const Keyless: Story = {
    name: 'Without a key',
    render: () => <div style={{ padding: 18 }}><KeylessTileMaps /></div>,
}

export const Here: Story = {
    name: 'HERE',
    render: () => <div style={{ padding: 18 }}><HereTileMaps /></div>,
}

export const Mapy: Story = {
    name: 'Mapy.com',
    render: () => <div style={{ padding: 18 }}><MapyTileMaps /></div>,
}
