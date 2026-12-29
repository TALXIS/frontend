import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { ApiKeyGate } from '../../../map/dev/ApiKeyGate'
import { MapExamples, type IMapExample } from '../../../map/dev/MapExamples'

const ON_LOAD: IMapExample[] = [
    { title: 'Returned at once', path: 'basics/ReturnedAtOnce' },
    { title: 'Returned after two seconds', path: 'basics/ReturnedLater' },
    { title: 'Records refreshed before it returns', path: 'basics/RefreshedFirst' },
    { title: 'Fails, then loads on Try again', path: 'basics/FailsOnce' },
    { title: 'Two maps of the same records: offices and warehouses', path: 'basics/TwoMaps' },
]

const EMPTY: IMapExample[] = [
    { title: 'By default: stays on the whole world', path: 'basics/WholeWorld' },
    { title: 'A default view: Prague at zoom 11', path: 'basics/DefaultViewPrague' },
    { title: 'A default view: the bounds of the Alps', path: 'basics/DefaultViewAlps' },
    { title: 'A default view with records: the pins win', path: 'basics/DefaultViewWithPins' },
    { title: 'Moved by buttons', path: 'basics/MovedByButtons' },
    { title: 'Position columns not loaded: the map fails and names them', path: 'basics/MissingColumns' },
]

const BESIDE_GRID: IMapExample[] = [
    { title: 'Open an office to see it on the map', path: 'basics/BesideGrid' },
]

const ZOOM: IMapExample[] = [
    { title: 'Zooms in to 18, by default', path: 'basics/ReturnedAtOnce' },
    { title: 'Zooms in to 19', path: 'basics/ZoomTo19' },
    { title: 'Zooms in to 10', path: 'basics/ZoomTo10' },
    { title: 'Zooms out to 5', path: 'basics/ZoomFrom5' },
    { title: 'Zooms between 4 and 8', path: 'basics/ZoomBetween' },
]

const GOOGLE: IMapExample[] = [
    { title: 'Everything the map can do', path: 'google/Everything' },
    { title: 'Without pins: a default view of Prague', path: 'google/DefaultView' },
]

const meta = {
    title: 'Dev/Map/Basics',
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

/** The field mapping returned from the map's `onLoad`: at once, later, and after a failure. */
export const OnLoad: Story = {
    name: 'Field mapping from onLoad',
    render: () => <MapExamples examples={ON_LOAD} />,
}

/** A map without pins: `defaultView` and a missing column. */
export const Empty: Story = {
    name: 'Without pins',
    render: () => <MapExamples examples={EMPTY} />,
}

export const BesideGrid: Story = {
    name: 'Beside a grid',
    render: () => <MapExamples examples={BESIDE_GRID} isWide />,
}

export const Zoom: Story = {
    name: 'Zoom limits',
    render: () => <MapExamples examples={ZOOM} />,
}

/** Everything the map can do, on Google Maps; needs an API key. */
export const Google: Story = {
    name: 'Google Maps',
    render: () => <ApiKeyGate label='Google Maps API key'>
        {apiKey => <MapExamples examples={GOOGLE} apiKey={apiKey} isWide />}
    </ApiKeyGate>,
}
