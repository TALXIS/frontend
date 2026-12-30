import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { CardComparison } from '../../../card/dev/CardComparison'
import { CardExamples } from '../../../card/dev/CardExamples'

const meta = {
    title: 'Dev/Card',
    tags: ['dev-only'],
    parameters: {
        controls: { disable: true },
        docs: {
            disable: true,
        },
    },
} satisfies Meta

export default meta

type Story = StoryObj<typeof meta>

/** What a card can look like, from a boarding pass to a chat. */
export const Gallery: Story = {
    render: () => <CardExamples />,
}

/** The gallery's cards on the left, the same cards built without the library on the right. */
export const Comparison: Story = {
    render: () => <CardComparison />,
}
