import React from 'react'
import { DefaultButton } from '@fluentui/react'
import { FitRow, useCompact } from '@talxis/frontend'

const Command = (props: { icon: string; text: string; onClick?: () => void }) => {
    const isCompact = useCompact()
    return <DefaultButton iconProps={{ iconName: props.icon }} text={isCompact ? undefined : props.text} title={props.text} onClick={props.onClick} styles={isCompact ? { root: { minWidth: 32, padding: 0 } } : undefined} />
}

const GridExample = () => <FitRow.Root>
    <FitRow.Item><Command icon='Add' text='New' /></FitRow.Item>
    <FitRow.Item><Command icon='Edit' text='Edit' /></FitRow.Item>
    <FitRow.Item><Command icon='Share' text='Share' /></FitRow.Item>
    <FitRow.Item><Command icon='Download' text='Download' /></FitRow.Item>
    <FitRow.Item><Command icon='Delete' text='Delete' /></FitRow.Item>
</FitRow.Root>
