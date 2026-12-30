import React from 'react'
import { WidthExamples } from '../../ui/dev/WidthExamples'

const SOURCES = import.meta.glob('./examples/*.tsx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>

const EXAMPLES = [
    { title: 'A place to stay', name: 'Cabin', hint: 'A picture edge to edge, with the header below it.' },
    { title: 'A colleague', name: 'Profile', hint: 'The header is drawn in a theme of its own.' },
    { title: 'Weather', name: 'Weather', hint: 'The whole card in a dark theme, with five equal days in the footer.' },
    { title: 'A song', name: 'Player', hint: 'Only a body. The cover sits beside the buttons, or above them when it gets narrow.' },
    { title: 'A chat', name: 'Chat', hint: 'A card with a height: the messages scroll, and the header gets a line under it.' },
    { title: 'Numbers', name: 'Numbers', hint: 'Three equal cards that go under each other, each with a chart down to its edge.' },
    { title: 'A recipe', name: 'Recipe', hint: 'The picture, the title and the tabs stay, only the list scrolls.' },
    { title: 'A parcel', name: 'Parcel', hint: 'A ribbon in the header, which folds into a menu when it gets narrow.' },
    { title: 'A boarding pass', name: 'BoardingPass', hint: 'A part of its own instead of a footer, with a line to tear along.' },
    { title: 'Orders', name: 'Orders', hint: 'A grid in a card with a height: only its rows scroll, the search and the footer stay.' },
    { title: 'Shops', name: 'Shops', hint: 'A map edge to edge, directly in the card. Click a pin.' },
    { title: 'A trip', name: 'Trips', hint: 'A grid and a map with the same records. Click a city and the map goes there.' },
    { title: 'A project', name: 'Project', hint: 'Tick the tasks: the progress and the tag follow.' },
].map(example => ({ ...example, code: SOURCES[`./examples/${example.name}.tsx`] }))

/** Finished cards beside each other, each with a slider for its width and its code. */
export const CardExamples = () => <WidthExamples examples={EXAMPLES} />
