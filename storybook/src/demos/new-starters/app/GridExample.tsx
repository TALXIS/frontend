import { createRowSelectionModule, DatasetControl, Flex, Grid } from '@talxis/frontend'
import { Text } from '@fluentui/react'
import { drawReadyBar } from './readyBar'
import { StarterChecklist } from './StarterChecklist'
import { loadStarters } from './starters'

const gridModules = [createRowSelectionModule({ mode: 'single' })]

export const GridExample = () => <DatasetControl.Root onLoad={loadStarters}>
    <DatasetControl.Body>
        <Flex.Row wrap gap={24}>
            <Flex.Fill grow={2} minWidth={340}>
                <Text variant='large' as='h2'>Starting soon</Text>
                <Grid.ClientSide modules={gridModules} onSetup={drawReadyBar} />
            </Flex.Fill>
            <Flex.Fill grow={3} minWidth={340}>
                <StarterChecklist />
            </Flex.Fill>
        </Flex.Row>
    </DatasetControl.Body>
</DatasetControl.Root>
