import React from 'react'
import { IconButton, mergeStyles, Slider, Text } from '@fluentui/react'
import { Card, Flex, ThemeProvider, useThemeBuilder } from '@talxis/frontend'

const COVER = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'>
    <rect width='200' height='200' fill='#f72585'/><circle cx='100' cy='100' r='78' fill='#7209b7'/><circle cx='100' cy='100' r='54' fill='#3a0ca3'/>
    <circle cx='100' cy='100' r='30' fill='#4cc9f0'/><circle cx='100' cy='100' r='7' fill='#f72585'/><path d='M0 150 200 90V200H0Z' fill='#10002b' opacity='.45'/>
</svg>`)}`

const STAGE = { colors: { primary: '#ff70a6', background: '#1d1030', text: '#f8edff' } }
const LENGTH = 214
const SLIDER_CLASS = mergeStyles({ width: '100%' })

const formatTime = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`

const GridExample = () => {
    const theme = useThemeBuilder(STAGE)
    const [isPlaying, setIsPlaying] = React.useState(false)
    const [time, setTime] = React.useState(48)

    React.useEffect(() => {
        if (!isPlaying) {
            return
        }
        const timer = window.setInterval(() => setTime(current => (current + 1) % LENGTH), 1000)
        return () => window.clearInterval(timer)
    }, [isPlaying])

    return <ThemeProvider theme={theme}>
        <Card.Root>
            <Card.Body>
                <Flex.Row wrap gap={16} align='center'>
                    <Flex.Root width='132px' height='132px'><Card.Image src={COVER} alt='Cover of Night Bus Home' height='100%' /></Flex.Root>
                    <Flex.Column fill minWidth={180} gap={8}>
                        <Flex.Column>
                            <Text variant='large' nowrap>Night Bus Home</Text>
                            <Text>The Paper Planets</Text>
                        </Flex.Column>
                        <Slider ariaLabel='Position in the song' max={LENGTH} value={time} onChange={setTime} showValue={false} className={SLIDER_CLASS} />
                        <Flex.Row align='center' justify='space-between'>
                            <Text variant='small'>{formatTime(time)}</Text>
                            <Flex.Row gap={4}>
                                <IconButton iconProps={{ iconName: 'Previous' }} title='From the start' onClick={() => setTime(0)} />
                                <IconButton iconProps={{ iconName: isPlaying ? 'Pause' : 'Play' }} title={isPlaying ? 'Pause' : 'Play'} onClick={() => setIsPlaying(!isPlaying)} />
                                <IconButton iconProps={{ iconName: 'Next' }} title='Skip 15 seconds' onClick={() => setTime(Math.min(LENGTH, time + 15))} />
                            </Flex.Row>
                            <Text variant='small'>{formatTime(LENGTH)}</Text>
                        </Flex.Row>
                    </Flex.Column>
                </Flex.Row>
            </Card.Body>
        </Card.Root>
    </ThemeProvider>
}
