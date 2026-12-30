import React from 'react'
import { DefaultButton, IconButton, SearchBox, Text } from '@fluentui/react'
import { FitRow, useCompact, useOptionalFitRow } from '@talxis/frontend'

const Command = (props: { icon: string; text: string; onClick?: () => void }) => {
    const isCompact = useCompact()
    return <DefaultButton iconProps={{ iconName: props.icon }} text={isCompact ? undefined : props.text} title={props.text} onClick={props.onClick} styles={isCompact ? { root: { minWidth: 32, padding: 0 } } : undefined} />
}

const Search = () => {
    const row = useOptionalFitRow()
    const [isOpen, setIsOpen] = React.useState(false)

    const open = () => {
        setIsOpen(true)
        row?.showOnly()
    }
    const close = () => {
        setIsOpen(false)
        row?.showAll()
    }

    if (!isOpen) {
        return <IconButton iconProps={{ iconName: 'Search' }} title='Search' onClick={open} />
    }
    return <div style={{ display: 'flex', flex: 1, minWidth: 0, gap: 8 }}>
        <SearchBox autoFocus placeholder='Search' styles={{ root: { flex: 1, minWidth: 0 } }} />
        <IconButton iconProps={{ iconName: 'Cancel' }} title='Close the search' onClick={close} />
    </div>
}

const TITLE: React.CSSProperties = { flex: '1 1 0', minWidth: 80, maxWidth: 'max-content', fontWeight: 600 }

const GridExample = () => <FitRow.Root>
    <FitRow.Group region='start'>
        <FitRow.Item><Text nowrap style={TITLE}>Purchase orders waiting for approval</Text></FitRow.Item>
    </FitRow.Group>
    <FitRow.Group region='end'>
        <FitRow.Item><Command icon='Add' text='New' /></FitRow.Item>
        <FitRow.Item><Command icon='Share' text='Share' /></FitRow.Item>
        <FitRow.Item><Search /></FitRow.Item>
    </FitRow.Group>
</FitRow.Root>
