import React from 'react'
import { DefaultButton, IconButton, Text } from '@fluentui/react'
import { Card, IRibbonCommand, Ribbon, useCompact } from '@talxis/frontend'

const COMMANDS: IRibbonCommand[] = [
    { id: 'edit', label: 'Edit', icon: { name: 'Edit' }, onExecute: () => {} },
    { id: 'share', label: 'Share', icon: { name: 'Share' }, onExecute: () => {} },
    { id: 'download', label: 'Download', icon: { name: 'Download' }, onExecute: () => {} },
]

const loadCommands = () => COMMANDS

//only its icon once the header runs out of width
const FollowButton = () => useCompact()
    ? <IconButton title='Follow' iconProps={{ iconName: 'FavoriteStar' }} />
    : <DefaultButton text='Follow' iconProps={{ iconName: 'FavoriteStar' }} />

const GridExample = () => <Card.Root>
    <Card.ResponsiveHeader>
        <Card.ResponsiveHeader.Start>
            <Card.Title nowrap>Contoso Office Furniture</Card.Title>
        </Card.ResponsiveHeader.Start>
        <Card.ResponsiveHeader.End>
            <Ribbon.Root onLoad={loadCommands} />
            <FollowButton />
        </Card.ResponsiveHeader.End>
    </Card.ResponsiveHeader>
    <Card.Body>
        <Text>The ribbon folds and the title shortens before the button turns into an icon.</Text>
    </Card.Body>
</Card.Root>
