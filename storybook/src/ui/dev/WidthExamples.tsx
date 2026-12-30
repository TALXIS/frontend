import React from 'react'
import { Slider, Text } from '@fluentui/react'
import { PcfContextProvider } from '@talxis/frontend'
import { GridExampleRunner, type IRunnerTab } from '../../grid/GridExampleRunner'

const TABS: IRunnerTab[] = ['preview', 'code']

//as wide as the narrowest column, so the whole range of the slider shows
const MAX_WIDTH = 600

export interface IWidthExample {
    title: string
    /** What to look for while moving the slider. */
    hint?: string
    /** The file holding the example, without its extension. */
    name: string
    code: string
}

const WidthExample = (props: IWidthExample) => {
    const { title, hint, name, code } = props
    const [width, setWidth] = React.useState(MAX_WIDTH)

    return <section style={{ minWidth: 0 }}>
        <Text variant='mediumPlus' block style={{ marginBottom: 8, fontWeight: 600 }}>{title}</Text>
        {hint && <Text block style={{ marginBottom: 8 }}>{hint}</Text>}
        <Slider ariaLabel={`Width of ${title}`} min={160} max={MAX_WIDTH} step={10} value={width} onChange={setWidth} valueFormat={value => `${value} px`} showValue />
        <div style={{ width, maxWidth: '100%' }}>
            <GridExampleRunner seedCode={[{ name: `${name}.tsx`, code }]} tabs={TABS} editorHeight='420px' />
        </div>
    </section>
}

/** Examples beside each other, each with a slider for its width and a switch to the code that draws it. */
export const WidthExamples = (props: { examples: IWidthExample[] }) => <PcfContextProvider>
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(auto-fill, minmax(min(${MAX_WIDTH}px, 100%), 1fr))`, gap: 32, padding: 18 }}>
        {props.examples.map(example => <WidthExample key={example.name} {...example} />)}
    </div>
</PcfContextProvider>
