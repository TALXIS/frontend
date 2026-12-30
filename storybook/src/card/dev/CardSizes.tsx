import React from 'react'
import { WidthExamples } from '../../ui/dev/WidthExamples'

const SOURCES = import.meta.glob('./examples/sizes/*.tsx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>

const EXAMPLES = [
    { title: 'No height', name: 'NoHeight', hint: 'The card grows with its children. The box around it scrolls, the card does not.' },
    { title: "height='200px'", name: 'FixedHeight', hint: 'Always 200 px. The body scrolls, the header and the footer stay. The header gets a line once the body is scrolled.' },
    { title: "height='100%'", name: 'FullHeight', hint: 'Fills the box, however little is in it. The body scrolls.' },
    { title: "height='100%' under a line of text", name: 'FullHeightBeside', hint: 'Takes what the line leaves.' },
    { title: 'Stacked, one with 100%', name: 'Stacked', hint: 'The first and the last are as tall as their text, the middle one fills.' },
    { title: 'In a row', name: 'RowNoWidth', hint: 'Each is as wide as its text, and as tall as its neighbour.' },
    { title: 'In a row, 140 px and 50%', name: 'RowWidths', hint: 'Each in a Flex.Root with a width. The narrow one keeps it, the other one gives way.' },
    { title: 'In a row, equal', name: 'RowEqual', hint: 'Each in a Flex.Column with fill: equally wide, each as tall as its own text.' },
].map(example => ({ ...example, code: SOURCES[`./examples/sizes/${example.name}.tsx`] }))

/** What a card's `height` does, and how its parent decides its width; the dashed line is the box around the card. */
export const CardSizes = () => <WidthExamples examples={EXAMPLES} />
