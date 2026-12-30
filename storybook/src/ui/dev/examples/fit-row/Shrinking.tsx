import React from 'react'
import { DefaultButton, Text } from '@fluentui/react'
import { FitRow, useCompact } from '@talxis/frontend'

const Command = (props: { icon: string; text: string; onClick?: () => void }) => {
    const isCompact = useCompact()
    return <DefaultButton iconProps={{ iconName: props.icon }} text={isCompact ? undefined : props.text} title={props.text} onClick={props.onClick} styles={isCompact ? { root: { minWidth: 32, padding: 0 } } : undefined} />
}

//as wide as its text, and allowed to shrink to 80 px
const SHRINKING: React.CSSProperties = { flex: '1 1 0', minWidth: 80, maxWidth: 'max-content' }

const GridExample = () => <FitRow.Root>
    <FitRow.Item><Text nowrap style={SHRINKING}>Contoso Ltd., purchase order for the Brno office</Text></FitRow.Item>
    <FitRow.Item><Command icon='Edit' text='Edit' /></FitRow.Item>
    <FitRow.Item><Command icon='Share' text='Share' /></FitRow.Item>
</FitRow.Root>
