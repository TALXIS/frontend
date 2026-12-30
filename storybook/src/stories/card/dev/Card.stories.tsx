import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { ConfigurableCard, type IConfigurableCardProps } from '../../../card/dev/ConfigurableCard'
import { CardExamples } from '../../../card/dev/CardExamples'
import { CardImages } from '../../../card/dev/CardImages'
import { CardSizes } from '../../../card/dev/CardSizes'

const meta = {
    title: 'Dev/Card',
    tags: ['dev-only'],
    component: ConfigurableCard,
    parameters: {
        docs: {
            disable: true,
        },
    },
    argTypes: {
        headerButtons: { control: { type: 'range', min: 0, max: 3, step: 1 } },
        headerTint: { control: 'inline-radio', options: ['none', 'blue', 'green', 'red'] },
        body: { control: 'inline-radio', options: ['none', 'text', 'long text', 'fields'] },
        footerButtons: { control: { type: 'range', min: 0, max: 3, step: 1 } },
        width: { control: 'inline-radio', options: ['100%', '640px', '420px', '320px', '240px'] },
    },
    args: {
        header: true,
        title: 'Contoso Ltd.',
        nowrap: false,
        titleIcon: true,
        status: true,
        headerButtons: 1,
        headerTint: 'none',
        body: 'fields',
        footer: true,
        footerText: 'Not saved yet',
        footerButtons: 2,
        width: '420px',
    },
} satisfies Meta<IConfigurableCardProps>

export default meta

type Story = StoryObj<typeof meta>

/** Every piece switched on or off through the controls, at a chosen width. */
export const Configurator: Story = {
    parameters: {
        //the toggles live in the controls panel, which the preview hides by default
        options: { showPanel: true },
    },
    render: (args: IConfigurableCardProps) => <div style={{ padding: 18 }}><ConfigurableCard {...args} /></div>,
}

/** Common compositions beside each other, each with its code. */
export const Examples: Story = {
    parameters: {
        controls: { disable: true },
    },
    render: () => <CardExamples />,
}

/** What each `height` does, and how the parent decides the width. */
export const Sizes: Story = {
    parameters: {
        controls: { disable: true },
    },
    render: () => <CardSizes />,
}

/** A picture in the body, and edge to edge. */
export const Images: Story = {
    parameters: {
        controls: { disable: true },
    },
    render: () => <CardImages />,
}
