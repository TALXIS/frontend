import React from 'react'
import { Text } from '@fluentui/react'
import { FitRow } from '@talxis/frontend'
import { ClaimDetails } from './ClaimDetails'
import { CLAIMS, IDecision } from './claims'
import { Command } from './Command'
import { ResizableBox } from './ResizableBox'

const GridExample = () => {
    const [index, setIndex] = React.useState(0)
    const [decisions, setDecisions] = React.useState<{ [index: number]: IDecision }>({})
    const move = (by: number) => setIndex((index + by + CLAIMS.length) % CLAIMS.length)
    const decide = (decision: IDecision) => setDecisions({ ...decisions, [index]: decision })

    return <ResizableBox min={220} max={600}>
        <FitRow.Root>
            <FitRow.Group region='start'>
                <FitRow.Item><Command iconName='ChevronLeft' text='Previous' onClick={() => move(-1)} /></FitRow.Item>
                <FitRow.Item><Text nowrap>{index + 1} of {CLAIMS.length}</Text></FitRow.Item>
                <FitRow.Item><Command iconName='ChevronRight' text='Next' onClick={() => move(1)} /></FitRow.Item>
            </FitRow.Group>
            <FitRow.Group region='end'>
                <FitRow.Item><Command iconName='Accept' text='Approve' onClick={() => decide('Approved')} /></FitRow.Item>
                <FitRow.Item><Command iconName='Cancel' text='Reject' onClick={() => decide('Rejected')} /></FitRow.Item>
            </FitRow.Group>
        </FitRow.Root>
        <ClaimDetails claim={CLAIMS[index]} decision={decisions[index]} />
    </ResizableBox>
}
