import React from 'react'
import { WidthExamples } from '../../ui/dev/WidthExamples'

const SOURCES = import.meta.glob('./examples/images/*.tsx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>

const EXAMPLES = [
    { title: 'In the body', name: 'InBody', hint: 'As wide as the body, in its own shape.' },
    { title: "height='140px'", name: 'Cropped', hint: 'Always 140 px high. What does not fit is cropped evenly.' },
    { title: "height='140px' fit='contain'", name: 'Whole', hint: 'The whole picture in 140 px, such as for a logo.' },
    { title: 'Edge to edge', name: 'EdgeToEdge', hint: 'Directly in the card, without the space the body has around it.' },
    { title: 'In a card with a height', name: 'FixedCard', hint: 'The picture keeps its shape and the body scrolls.' },
    { title: "height='100%' in a card with a height", name: 'FillsBody', hint: 'The picture fills the body, so nothing scrolls.' },
].map(example => ({ ...example, code: SOURCES[`./examples/images/${example.name}.tsx`] }))

/** Pictures in a card, one option beside another. */
export const CardImages = () => <WidthExamples examples={EXAMPLES} />
