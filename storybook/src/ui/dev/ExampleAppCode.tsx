import React from 'react'
import { PcfContextProvider } from '@talxis/frontend'
import { GridExampleRunner, type IRunnerTab } from '../../grid/GridExampleRunner'

const FOLDER = './examples/app/'
const ENTRY = 'GridExample.tsx'
const SOURCES = import.meta.glob('./examples/app/**/*.{ts,tsx}', { query: '?raw', import: 'default', eager: true }) as Record<string, string>

const NAMES = Object.keys(SOURCES).map(path => path.slice(FOLDER.length))
const FILES = [ENTRY, ...NAMES.filter(name => name !== ENTRY)].map(name => ({ name, code: SOURCES[FOLDER + name] }))
const TABS: IRunnerTab[] = ['code']

/** The files of the example app. */
export const ExampleAppCode = () => <PcfContextProvider>
    <div style={{ padding: 18 }}>
        <GridExampleRunner seedCode={FILES} tabs={TABS} defaultTab='code' editorHeight='calc(100vh - 110px)' />
    </div>
</PcfContextProvider>
