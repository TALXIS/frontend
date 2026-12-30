import React from 'react'
import { WidthExamples } from '../../ui/dev/WidthExamples'

const SOURCES = import.meta.glob('./examples/*.tsx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>

const EXAMPLES = [
    { title: 'Header and footer', name: 'HeaderBodyFooter' },
    { title: 'Commands that become icons', name: 'CompactCommands' },
    { title: 'A ribbon in the header', name: 'RibbonInHeader' },
    { title: 'A ribbon under the header', name: 'RibbonUnderHeader' },
    { title: 'A long title wraps', name: 'WrappedTitle' },
    { title: 'A long title on one line', name: 'NowrapTitle' },
    { title: 'A layout of your own', name: 'OwnLayout' },
].map(example => ({ ...example, code: SOURCES[`./examples/${example.name}.tsx`] }))

/** Cards beside each other, each at a width of its own. */
export const CardExamples = () => <WidthExamples examples={EXAMPLES} />
