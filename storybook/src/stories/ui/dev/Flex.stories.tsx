import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { FlexExamples } from '../../../ui/dev/FlexExamples'

const meta = {
    title: 'Dev/Ui/Flex',
    tags: ['dev-only'],
    component: FlexExamples,
    parameters: {
        docs: {
            disable: true,
        },
        controls: { disable: true },
    },
} satisfies Meta<typeof FlexExamples>

export default meta

type Story = StoryObj<typeof meta>

/** Layouts beside each other, each with a slider for the width and the code. */
export const Examples: Story = {
    render: () => <FlexExamples />,
}
