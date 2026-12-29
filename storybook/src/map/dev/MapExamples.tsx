import React from 'react'
import { Text } from '@fluentui/react'
import { PcfContextProvider } from '@talxis/frontend'
import { GridExampleRunner, type IRunnerTab } from '../../grid/GridExampleRunner'
import { getExampleFiles } from './exampleFiles'

/** One map of a dev story. */
export interface IMapExample {
    title: string
    /** Its file under `examples`, without the extension. */
    path: string
    /** Text swapped in its file, for examples that differ by a value. */
    replace?: Record<string, string>
}

const TABS: IRunnerTab[] = ['preview', 'code']

const useExampleFiles = (example: Pick<IMapExample, 'path' | 'replace'>) => React.useMemo(() => {
    const [entry, ...others] = getExampleFiles(example.path)
    const code = Object.entries(example.replace ?? {}).reduce((current, [text, replacement]) => current.replace(text, replacement), entry.code)
    return [{ ...entry, code }, ...others]
}, [])

const MapExample = (props: IMapExample & { apiKey?: string }) => {
    const files = useExampleFiles(props)
    return <section style={{ minWidth: 0 }}>
        <Text variant='mediumPlus' block style={{ marginBottom: 8, fontWeight: 600 }}>{props.title}</Text>
        <GridExampleRunner seedCode={files} tabs={TABS} previewProps={{ apiKey: props.apiKey }} editorHeight='420px' />
    </section>
}

/** One map that takes the height left in a flex column. */
export const FullPageExample = (props: Pick<IMapExample, 'path' | 'replace'> & { apiKey?: string }) => <PcfContextProvider>
    <div style={{ flex: 1, minHeight: 0, padding: 18 }}>
        <GridExampleRunner seedCode={useExampleFiles(props)} tabs={TABS} previewProps={{ apiKey: props.apiKey }} />
    </div>
</PcfContextProvider>

/** Maps beside each other, each with a switch to the code that draws it. */
export const MapExamples = (props: { examples: IMapExample[]; apiKey?: string; isWide?: boolean }) => <PcfContextProvider>
    <div style={{ display: 'grid', gridTemplateColumns: props.isWide ? 'minmax(0, 1fr)' : 'repeat(auto-fill, minmax(min(480px, 100%), 1fr))', gap: 32, padding: 18 }}>
        {props.examples.map(example => <MapExample key={example.title} apiKey={props.apiKey} {...example} />)}
    </div>
</PcfContextProvider>
