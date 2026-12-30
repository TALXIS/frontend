import React from 'react'
import { LabelsProvider } from '@talxis/frontend'

interface IListWordingProps {
    search?: string
    empty?: string
    children: React.ReactNode
}

/** Names the records of a list in its search box and when it is empty. */
export const ListWording = (props: IListWordingProps) => {
    const { search, empty } = props
    const labels = React.useMemo(() => ({
        ...(search && { 'quickFind.searchPlaceholder': search }),
        ...(empty && { 'grid.noRecordsFound': empty, 'emptyState.noRecordsFound': empty }),
    }), [search, empty])
    return <LabelsProvider labels={labels}>{props.children}</LabelsProvider>
}
