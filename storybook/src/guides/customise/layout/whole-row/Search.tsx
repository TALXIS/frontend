import React from 'react'
import { IconButton, SearchBox } from '@fluentui/react'
import { Flex, useOptionalFitRow } from '@talxis/frontend'

interface ISearchProps {
    query: string
    onQueryChange: (query: string) => void
}

/** A magnifier that opens into a search box over the whole row. */
export const Search = (props: ISearchProps) => {
    const row = useOptionalFitRow()
    const [isOpen, setIsOpen] = React.useState(false)

    const open = () => {
        setIsOpen(true)
        row?.showOnly()
    }
    const close = () => {
        setIsOpen(false)
        props.onQueryChange('')
        row?.showAll()
    }

    if (!isOpen) {
        return <IconButton iconProps={{ iconName: 'Search' }} title='Search' ariaLabel='Search' onClick={open} />
    }
    return <Flex.Row fill gap={8}>
        <Flex.Fill><SearchBox autoFocus placeholder='Search contacts' value={props.query} onChange={(_, value) => props.onQueryChange(value ?? '')} /></Flex.Fill>
        <IconButton iconProps={{ iconName: 'Cancel' }} title='Close the search' ariaLabel='Close the search' onClick={close} />
    </Flex.Row>
}
