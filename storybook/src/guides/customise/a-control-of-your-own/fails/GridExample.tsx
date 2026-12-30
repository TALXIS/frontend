import React from 'react'
import { Card, Flex, RuntimeHost, usePcfContext, useRuntime, useTheme } from '@talxis/frontend'
import { Icon, Text, Toggle } from '@fluentui/react'
import { trackingService } from './tracking'
import { ParcelRuntime } from './ParcelRuntime'

//drawn only once the runtime has loaded
const Timeline = () => {
    const runtime = useRuntime<ParcelRuntime>()
    const { formatting } = usePcfContext()
    const { semanticColors } = useTheme()
    return <Flex.Column gap={16}>
        {runtime.getEvents().map(event => <Flex.Row key={event.text} gap={12} align='center'>
            <Icon iconName={event.isDone ? 'CompletedSolid' : 'CircleRing'} style={{ fontSize: 20, color: event.isDone ? semanticColors.successIcon : undefined }} />
            <Flex.Column>
                <Text style={{ fontWeight: 600 }}>{event.text}, {event.place}</Text>
                <Text variant='small'>{event.isDone ? '' : 'Expected by '}{formatting.formatDateShort(event.time, true)}</Text>
            </Flex.Column>
        </Flex.Row>)}
    </Flex.Column>
}

const GridExample = () => {
    const [isOnline, setIsOnline] = React.useState(trackingService.isOnline)

    const onChange = (checked: boolean) => {
        trackingService.isOnline = checked
        setIsOnline(checked)
    }

    return <Card.Root>
        <Card.Header>
            <Card.Header.Start>
                <Card.Title>Parcel PX-48213</Card.Title>
            </Card.Header.Start>
            <Card.Header.End>
                <Toggle label='Service online' inlineLabel checked={isOnline} onChange={(_, checked) => onChange(!!checked)} styles={{ root: { margin: 0 } }} />
            </Card.Header.End>
        </Card.Header>
        <Card.Body>
            <div style={{ height: 250 }}>
                <RuntimeHost.Root createRuntime={() => new ParcelRuntime('PX-48213')}>
                    <Timeline />
                </RuntimeHost.Root>
            </div>
        </Card.Body>
    </Card.Root>
}
