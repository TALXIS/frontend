import React from 'react'
import { WidthExamples } from './WidthExamples'

const SOURCES = import.meta.glob('./examples/fit-row/*.tsx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>

const EXAMPLES = [
    { title: 'Compact, then a second line', name: 'Compact', hint: 'Once the buttons no longer fit, all of them become icons. They wrap only when the icons do not fit either.' },
    { title: 'Shrinking first', name: 'Shrinking', hint: 'The text shortens down to 80 px before the buttons become icons.' },
    { title: 'Filling the rest', name: 'Filling', hint: 'The search takes all the width left over, so it gives way first. Only then does the text shorten.' },
    { title: 'Two groups', name: 'Groups', hint: 'One group on the left, one on the right. They still share one line.' },
    { title: 'Taking the whole row', name: 'TakeOver', hint: 'Open the search: it hides every other part until you close it.' },
    { title: 'A part that goes away', name: 'RemovedPart', hint: 'Make it narrow enough for icons, then remove Export: the labels come back when the rest fits.' },
    { title: 'All of it together', name: 'Together', hint: 'A title that shrinks, buttons on the right that become icons, and a search that takes the row.' },
    { title: 'Anything but an item throws', name: 'NotAnItem', hint: 'Put the button in a FitRow.Item in the code to fix it.' },
].map(example => ({ ...example, code: SOURCES[`./examples/fit-row/${example.name}.tsx`] }))

/** What a `FitRow` does on its own, one thing at a time. */
export const FitRowExamples = () => <WidthExamples examples={EXAMPLES} />
