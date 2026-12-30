import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { GuidePage } from '../../guides/GuidePage'
import { getGuide } from '../../guides/guide'

const meta = {
    title: 'Customise/Layout',
} satisfies Meta

export default meta

export const Layout: StoryObj = {
    name: 'Layout',
    render: () => <GuidePage guide={getGuide('customise/layout')} />,
}
