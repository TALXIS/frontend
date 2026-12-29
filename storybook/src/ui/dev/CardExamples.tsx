import React from 'react'
import { Text } from '@fluentui/react'
import { GridExampleRunner, type IRunnerTab } from '../../grid/GridExampleRunner'

const SOURCES = import.meta.glob('./examples/card/*.tsx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>

const TABS: IRunnerTab[] = ['preview', 'code']

const EXAMPLES = [
    { title: 'Header, body and footer', name: 'HeaderBodyFooter' },
    { title: 'Header and body', name: 'HeaderAndBody' },
    { title: 'Body only', name: 'BodyOnly' },
    { title: 'A footer with only its end', name: 'FooterEndOnly' },
    { title: 'Fields and a status', name: 'Fields' },
    { title: 'A long title wraps', name: 'WrappedTitle' },
    { title: 'A long title on one line', name: 'NowrapTitle' },
    { title: 'Slots replaced', name: 'ReplacedSlots' },
    { title: 'The header in a theme of its own', name: 'HeaderTheme' },
]

/** Cards beside each other, each with a switch to the code that draws it. */
export const CardExamples = () => <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(400px, 100%), 1fr))', gap: 32, padding: 18 }}>
    {EXAMPLES.map(({ title, name }) => <section key={name} style={{ minWidth: 0 }}>
        <Text variant='mediumPlus' block style={{ marginBottom: 8, fontWeight: 600 }}>{title}</Text>
        <GridExampleRunner seedCode={[{ name: `${name}.tsx`, code: SOURCES[`./examples/card/${name}.tsx`] }]} tabs={TABS} editorHeight='420px' />
    </section>)}
</div>
