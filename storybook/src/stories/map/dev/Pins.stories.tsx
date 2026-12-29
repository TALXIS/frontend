import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { MapExamples, type IMapExample } from '../../../map/dev/MapExamples'

const PINS: IMapExample[] = [
    { title: 'The default pin', path: 'pins/Default' },
    { title: 'A colour', path: 'pins/Colour' },
    { title: 'A light colour: the dot turns dark', path: 'pins/LightColour' },
    { title: 'The border and dot in a colour of their own', path: 'pins/BorderColour' },
    { title: 'Text in the pin, in its theme', path: 'pins/TextInside' },
    { title: 'An icon', path: 'pins/Icon' },
    { title: 'An icon in a colour', path: 'pins/IconInColour' },
    { title: 'An image', path: 'pins/Image' },
    { title: 'All three, by record', path: 'pins/ByRecord' },
    { title: 'Redrawn when its record changes', path: 'pins/Redrawn' },
    { title: 'A point without a record', path: 'pins/WithoutRecord' },
]

const meta = {
    title: 'Dev/Map/Pins',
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

/** The default pin, a colour, an icon and an image. */
export const Looks: Story = {
    render: () => <MapExamples examples={PINS} />,
}
