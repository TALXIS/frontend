import React from 'react'
import { IconButton, mergeStyleSets, SearchBox } from '@fluentui/react'
import { useOptionalFitRow } from '@talxis/frontend'

const styles = mergeStyleSets({
    root: { display: 'flex', flex: 1, minWidth: 0, gap: 8 },
    box: { flex: 1, minWidth: 0 },
})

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
    return <div className={styles.root}>
        <SearchBox autoFocus className={styles.box} placeholder='Search contacts' value={props.query} onChange={(_, value) => props.onQueryChange(value ?? '')} />
        <IconButton iconProps={{ iconName: 'Cancel' }} title='Close the search' ariaLabel='Close the search' onClick={close} />
    </div>
}
