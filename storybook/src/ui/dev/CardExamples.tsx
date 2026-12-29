import React from 'react'
import { Slider, Text } from '@fluentui/react'
import { PcfContextProvider } from '@talxis/frontend'
import { GridExampleRunner, type IRunnerTab } from '../../grid/GridExampleRunner'

const SOURCES = import.meta.glob('./examples/card/*.tsx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>

const TABS: IRunnerTab[] = ['preview', 'code']

const EXAMPLES = [
    { title: 'Header and footer', name: 'HeaderBodyFooter' },
    { title: 'Responsive header', name: 'ResponsiveHeader' },
    { title: 'Responsive footer', name: 'ResponsiveFooter' },
    { title: 'A ribbon under the header', name: 'RibbonUnderHeader' },
    { title: 'A long title wraps', name: 'WrappedTitle' },
    { title: 'A long title on one line', name: 'NowrapTitle' },
]

//as wide as the narrowest column, so the whole range of the slider shows
const MAX_WIDTH = 600

const CardExample = (props: { title: string; name: string }) => {
    const { title, name } = props
    const [width, setWidth] = React.useState(MAX_WIDTH)

    return <section style={{ minWidth: 0 }}>
        <Text variant='mediumPlus' block style={{ marginBottom: 8, fontWeight: 600 }}>{title}</Text>
        <Slider ariaLabel={`Width of ${title}`} min={160} max={MAX_WIDTH} step={10} value={width} onChange={setWidth} valueFormat={value => `${value} px`} showValue />
        <div style={{ width, maxWidth: '100%' }}>
            <GridExampleRunner seedCode={[{ name: `${name}.tsx`, code: SOURCES[`./examples/card/${name}.tsx`] }]} tabs={TABS} editorHeight='420px' />
        </div>
    </section>
}

/** Cards beside each other, each with a slider for its width and a switch to the code that draws it. */
export const CardExamples = () => <PcfContextProvider>
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(auto-fill, minmax(min(${MAX_WIDTH}px, 100%), 1fr))`, gap: 32, padding: 18 }}>
        {EXAMPLES.map(example => <CardExample key={example.name} {...example} />)}
    </div>
</PcfContextProvider>
