import React from 'react'
import { SearchBox, Stack, Text } from '@fluentui/react'
import { FitRow } from '@talxis/frontend'
import { ORDERS } from './orders'
import { ResizableBox } from './ResizableBox'

const GridExample = () => {
    const [query, setQuery] = React.useState('')
    const found = ORDERS.filter(order => order.toLowerCase().includes(query.trim().toLowerCase()))

    return <ResizableBox min={180} max={600}>
        <FitRow.Root>
            <FitRow.Item minWidth={80}>
                <Text nowrap styles={{ root: { fontWeight: 600 } }}>Orders waiting for approval</Text>
            </FitRow.Item>
            <FitRow.Item fill minWidth={120}>
                <SearchBox placeholder='Search' value={query} onChange={(_, value) => setQuery(value ?? '')} />
            </FitRow.Item>
        </FitRow.Root>
        <Stack tokens={{ childrenGap: 8, padding: '12px 0 0' }}>
            {found.map(order => <Text key={order}>{order}</Text>)}
            {!found.length && <Text>No order matches.</Text>}
        </Stack>
    </ResizableBox>
}
