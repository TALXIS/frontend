import React from 'react'
import { Stack, Text } from '@fluentui/react'
import { Flex, FitRow } from '@talxis/frontend'
import { Command } from './Command'
import { getContacts } from './contacts'
import { ResizableBox } from './ResizableBox'
import { Search } from './Search'

const GridExample = () => {
    const [query, setQuery] = React.useState('')
    const [isFavouritesOnly, setIsFavouritesOnly] = React.useState(false)
    const [isDescending, setIsDescending] = React.useState(false)
    const contacts = getContacts({ query, isFavouritesOnly, isDescending })

    return <ResizableBox min={240} max={600}>
        <FitRow.Root>
            <FitRow.Item>
                <Flex.Shrink minWidth={80}>
                    <Text nowrap styles={{ root: { fontWeight: 600 } }}>Contacts</Text>
                </Flex.Shrink>
            </FitRow.Item>
            <FitRow.Item><Command iconName={isFavouritesOnly ? 'FavoriteStarFill' : 'FavoriteStar'} text='Favourites' onClick={() => setIsFavouritesOnly(!isFavouritesOnly)} /></FitRow.Item>
            <FitRow.Item><Command iconName={isDescending ? 'SortDown' : 'SortUp'} text='Sort' onClick={() => setIsDescending(!isDescending)} /></FitRow.Item>
            <FitRow.Item><Search query={query} onQueryChange={setQuery} /></FitRow.Item>
        </FitRow.Root>
        <Stack tokens={{ childrenGap: 8, padding: '12px 0 0' }}>
            {contacts.map(contact => <Text key={contact.name}>{contact.name}, {contact.company}</Text>)}
            {!contacts.length && <Text>No contact matches.</Text>}
        </Stack>
    </ResizableBox>
}
