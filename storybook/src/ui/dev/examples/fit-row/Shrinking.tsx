import React from 'react'
import { DefaultButton, Text } from '@fluentui/react'
import { Flex, FitRow, useCompact } from '@talxis/frontend'

const Command = (props: { icon: string; text: string; onClick?: () => void }) => {
    const isCompact = useCompact()
    return <DefaultButton iconProps={{ iconName: props.icon }} text={isCompact ? undefined : props.text} title={props.text} onClick={props.onClick} styles={isCompact ? { root: { minWidth: 32, padding: 0 } } : undefined} />
}

const GridExample = () => <FitRow.Root>
    <FitRow.Item><Flex.Shrink minWidth={80}><Text nowrap>Contoso Ltd., purchase order for the Brno office</Text></Flex.Shrink></FitRow.Item>
    <FitRow.Item><Command icon='Edit' text='Edit' /></FitRow.Item>
    <FitRow.Item><Command icon='Share' text='Share' /></FitRow.Item>
</FitRow.Root>
