import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { FitRowExamples } from '../../../ui/dev/FitRowExamples'

const meta = {
    title: 'Dev/Ui/FitRow',
    tags: ['dev-only'],
    component: FitRowExamples,
    parameters: {
        docs: {
            disable: true,
        },
        controls: { disable: true },
    },
} satisfies Meta<typeof FitRowExamples>

export default meta

type Story = StoryObj<typeof meta>

/** Each thing the row does beside each other, with a slider for the width and the code. */
export const Examples: Story = {
    render: () => <FitRowExamples />,
}
