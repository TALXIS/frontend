import React from 'react'
import { Flex } from '@talxis/frontend'
import { DefaultButton, PrimaryButton, Text } from '@fluentui/react'
import { ContractCard } from './ContractCard'
import { CONTRACT, DRAFT, getErrors, IContract, SIGNED } from './contract'

const GridExample = () => {
    const [contract, setContract] = React.useState<IContract>(CONTRACT)
    const change = (changes: Partial<IContract>) => setContract(current => ({ ...current, ...changes }))
    const errors = getErrors(contract)
    const errorCount = Object.values(errors).filter(Boolean).length
    const isSigned = contract.status === SIGNED
    return <Flex.Column gap={12}>
        <Flex.Row gap={12} align='center'>
            {isSigned
                ? <DefaultButton text='Reopen' iconProps={{ iconName: 'Unlock' }} onClick={() => change({ status: DRAFT })} />
                : <PrimaryButton text='Sign' iconProps={{ iconName: 'PenWorkspace' }} disabled={errorCount > 0} onClick={() => change({ status: SIGNED })} />}
            <Text>{isSigned ? 'Signed, so nothing can change.' : errorCount ? `Left to fix: ${errorCount}` : 'Ready to sign.'}</Text>
        </Flex.Row>
        <ContractCard contract={contract} errors={errors} isReadOnly={isSigned} onChange={change} />
    </Flex.Column>
}
