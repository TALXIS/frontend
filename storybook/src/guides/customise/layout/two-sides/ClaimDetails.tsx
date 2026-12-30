import React from 'react'
import { Text } from '@fluentui/react'
import { Field, Flex } from '@talxis/frontend'
import { IClaim, IDecision } from './claims'

const COLORS: Record<IDecision, string> = { Approved: '#107c10', Rejected: '#d13438' }

export const ClaimDetails = (props: { claim: IClaim; decision?: IDecision }) => {
    const { claim, decision } = props
    return <Flex.Column gap={8} padding='16px 0 0' align='start'>
        <Text styles={{ root: { fontWeight: 600 } }}>{claim.title}</Text>
        <Text>{claim.person}, {claim.amount}</Text>
        <Field.OptionSet label={decision ?? 'Waiting'} color={decision ? COLORS[decision] : '#0f6cbd'} />
    </Flex.Column>
}
