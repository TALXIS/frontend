import React from 'react'
import { IconButton, PrimaryButton, Text } from '@fluentui/react'
import { Card, IRibbonCommand, Ribbon, useCompact } from '@talxis/frontend'

const COMMANDS: IRibbonCommand[] = [
    { id: 'edit', label: 'Edit', icon: { name: 'Edit' }, onExecute: () => {} },
    { id: 'share', label: 'Share', icon: { name: 'Share' }, onExecute: () => {} },
    { id: 'download', label: 'Download', icon: { name: 'Download' }, onExecute: () => {} },
]

const loadCommands = () => COMMANDS

//only its icon once the footer runs out of width
const SaveButton = () => useCompact()
    ? <IconButton title='Save' iconProps={{ iconName: 'Save' }} />
    : <PrimaryButton text='Save' iconProps={{ iconName: 'Save' }} />

const GridExample = () => <Card.Root>
    <Card.Body>
        <Text>The ribbon folds before the button turns into an icon.</Text>
    </Card.Body>
    <Card.ResponsiveFooter>
        <Card.ResponsiveFooter.Start>
            <Text variant='small'>Not saved yet</Text>
        </Card.ResponsiveFooter.Start>
        <Card.ResponsiveFooter.End>
            <Ribbon.Root onLoad={loadCommands} />
            <SaveButton />
        </Card.ResponsiveFooter.End>
    </Card.ResponsiveFooter>
</Card.Root>
