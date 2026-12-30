import React from 'react'
import { WidthExamples } from './WidthExamples'

const SOURCES = import.meta.glob('./examples/card/*.tsx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>

const EXAMPLES = [
    { title: 'Header and footer', name: 'HeaderBodyFooter' },
    { title: 'A ribbon under the header', name: 'RibbonUnderHeader' },
    { title: 'A long title wraps', name: 'WrappedTitle' },
    { title: 'A long title on one line', name: 'NowrapTitle' },
].map(example => ({ ...example, code: SOURCES[`./examples/card/${example.name}.tsx`] }))

/** Cards beside each other, each at a width of its own. */
export const CardExamples = () => <WidthExamples examples={EXAMPLES} />
