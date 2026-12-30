import React from 'react'
import { DefaultButton, IconButton, SearchBox } from '@fluentui/react'
import { FitRow, useOptionalFitRow } from '@talxis/frontend'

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

const GridExample = () => <FitRow.Root>
    <FitRow.Item><DefaultButton text='New' /></FitRow.Item>
    <FitRow.Item><DefaultButton text='Edit' /></FitRow.Item>
    <FitRow.Item><Search /></FitRow.Item>
</FitRow.Root>
