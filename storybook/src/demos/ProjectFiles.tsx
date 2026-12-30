import React from 'react'
import { ActionButton, Text } from '@fluentui/react'
import { FitRow, Flex } from '@talxis/frontend'
import { GridCodeEditor } from '../grid/GridCodeEditor'
import type { IProjectFile } from './project'

const NO_CHANGE = () => undefined

export interface IProjectFilesProps {
    files: IProjectFile[]
}

/** A project's files in the Code tab's file browser, read only, with a copy button. */
export const ProjectFiles = (props: IProjectFilesProps) => {
    const [activeName, setActiveName] = React.useState(props.files[0].name)
    const [copiedName, setCopiedName] = React.useState<string>()
    const active = props.files.find(file => file.name === activeName) ?? props.files[0]

    const copy = async () => {
        await navigator.clipboard?.writeText(active.code)
        setCopiedName(active.name)
        window.setTimeout(() => setCopiedName(current => current === active.name ? undefined : current), 1500)
    }

    return <Flex.Column gap={4}>
        <FitRow.Root>
            <FitRow.Start><Flex.Shrink minWidth={120}><Text nowrap title={active.purpose}>{active.purpose}</Text></Flex.Shrink></FitRow.Start>
            <FitRow.End><ActionButton iconProps={{ iconName: copiedName === active.name ? 'CheckMark' : 'Copy' }} text={copiedName === active.name ? 'Copied' : 'Copy file'} onClick={copy} /></FitRow.End>
        </FitRow.Root>
        <GridCodeEditor files={props.files} activeFile={active.name} onActiveFileChange={setActiveName} onChange={NO_CHANGE} height='440px' readOnly />
    </Flex.Column>
}
