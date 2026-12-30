import React from 'react'
import { DefaultButton, Text } from '@fluentui/react'
import { FitRow, useCompact } from '@talxis/frontend'

const Command = (props: { icon: string; text: string }) => {
    const isCompact = useCompact()
    return <DefaultButton iconProps={{ iconName: props.icon }} text={isCompact ? undefined : props.text} title={props.text} styles={isCompact ? { root: { minWidth: 32, padding: 0 } } : undefined} />
}

const GridExample = () => <FitRow.Root>
    <FitRow.Group region='start'>
        <FitRow.Item><Text>3 selected</Text></FitRow.Item>
    </FitRow.Group>
    <FitRow.Group region='end'>
        <FitRow.Item><Command icon='Edit' text='Edit' /></FitRow.Item>
        <FitRow.Item><Command icon='Share' text='Share' /></FitRow.Item>
        <FitRow.Item><Command icon='Delete' text='Delete' /></FitRow.Item>
    </FitRow.Group>
</FitRow.Root>
