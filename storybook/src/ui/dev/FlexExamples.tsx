import React from 'react'
import { WidthExamples } from './WidthExamples'

const SOURCES = import.meta.glob('./examples/flex/*.tsx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>

const EXAMPLES = [
    { title: 'A body that scrolls', name: 'ScrollingBody', hint: 'Only the fields scroll. The title and the buttons always stay.' },
    { title: 'A whole app', name: 'WholeApp', hint: 'The grid takes what the bar and the navigation leave, and scrolls its own rows.' },
    { title: 'A third and two thirds', name: 'Columns', hint: 'They go under each other once they no longer fit.' },
    { title: 'Equal parts', name: 'EqualParts', hint: 'Three lanes of the same width, whatever is in them. Each scrolls by itself, and no card is squashed.' },
    { title: 'In a dialog', name: 'InDialog', hint: 'The rules scroll, the button stays.' },
    { title: 'In a card', name: 'InCard', hint: 'The comments scroll, the text field stays.' },
    { title: 'A list beside a form', name: 'ListBesideForm', hint: 'The form is twice as wide as the list, and both scroll by themselves.' },
    { title: 'A footer after the content', name: 'FillInScrolling', hint: 'Add paragraphs: the last line stays at the bottom until the text pushes it down.' },
].map(example => ({ ...example, code: SOURCES[`./examples/flex/${example.name}.tsx`] }))

/** Layouts built from `Flex`, one at a time. */
export const FlexExamples = () => <WidthExamples examples={EXAMPLES} />
