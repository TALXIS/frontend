import React from 'react'
import { Link, Slider, Text } from '@fluentui/react'
import { Flex, PcfContextProvider } from '@talxis/frontend'
import { GridExampleRunner, type IRunnerTab } from '../../grid/GridExampleRunner'

const NAMES = ['Cabin', 'Profile', 'Weather', 'Player', 'Chat', 'Numbers', 'Recipe', 'Parcel', 'BoardingPass', 'Orders', 'Shops', 'Trips', 'Project']
const TABS: IRunnerTab[] = ['preview', 'code']
const MAX_WIDTH = 600

const WITH_SOURCES = import.meta.glob('./examples/*.tsx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>
const WITHOUT_SOURCES = import.meta.glob('./without-library/*.tsx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>
const WITHOUT_CARDS = import.meta.glob('./without-library/*.tsx', { eager: true }) as Record<string, Record<string, React.ComponentType>>

const WithoutLibrary = (props: { name: string }) => {
    const [isCodeShown, setIsCodeShown] = React.useState(false)
    const path = `./without-library/${props.name}.tsx`
    const Card = WITHOUT_CARDS[path]?.[props.name]

    if (!Card) {
        return <Text>Not built yet.</Text>
    }
    return <Flex.Column gap={8}>
        <Link onClick={() => setIsCodeShown(!isCodeShown)}>{isCodeShown ? 'Show the card' : 'Show the code'}</Link>
        {isCodeShown ? <pre style={{ maxHeight: 420, overflow: 'auto', margin: 0 }}>{WITHOUT_SOURCES[path]}</pre> : <Card />}
    </Flex.Column>
}

const Comparison = (props: { name: string }) => {
    const [width, setWidth] = React.useState(MAX_WIDTH)

    return <section>
        <Text variant='mediumPlus' block style={{ marginBottom: 8, fontWeight: 600 }}>{props.name}</Text>
        <Slider ariaLabel={`Width of ${props.name}`} min={160} max={MAX_WIDTH} step={10} value={width} onChange={setWidth} valueFormat={value => `${value} px`} showValue />
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: 32 }}>
            <div style={{ width, maxWidth: '100%' }}>
                <GridExampleRunner seedCode={[{ name: `${props.name}.tsx`, code: WITH_SOURCES[`./examples/${props.name}.tsx`] }]} tabs={TABS} editorHeight='420px' />
            </div>
            <div style={{ width, maxWidth: '100%' }}>
                <WithoutLibrary name={props.name} />
            </div>
        </div>
    </section>
}

/** Each card twice: built with the library on the left, without it on the right. */
export const CardComparison = () => <PcfContextProvider>
    <Flex.Column gap={48} padding={18}>
        {NAMES.map(name => <Comparison key={name} name={name} />)}
    </Flex.Column>
</PcfContextProvider>
