import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { ExampleAppCode } from '../../../ui/dev/ExampleAppCode'
import { GridExample } from '../../../ui/dev/examples/app/GridExample'

const meta = {
    title: 'Dev/Ui/Example app',
    tags: ['dev-only'],
    component: GridExample,
    parameters: {
        layout: 'fullscreen',
        docs: {
            disable: true,
        },
        controls: { disable: true },
    },
} satisfies Meta<typeof GridExample>

export default meta

type Story = StoryObj

/** A whole app with several screens. */
export const App: Story = {
    render: () => <GridExample />,
}

export const Code: Story = {
    render: () => <ExampleAppCode />,
}
