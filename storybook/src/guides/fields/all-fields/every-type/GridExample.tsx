import React from 'react'
import { ChoiceGroup } from '@fluentui/react'
import { Flex, getFlexStyles, PcfContextProvider } from '@talxis/frontend'
import { ContractCard } from './ContractCard'
import { CONTRACT, IContract } from './contract'

const READERS = [
    { key: 'en-US', text: 'Emma in Boston', lcid: 1033 },
    { key: 'de-DE', text: 'Jonas in Berlin', lcid: 1031 },
    { key: 'cs-CZ', text: 'Jana in Prague', lcid: 1029 },
]

const GridExample = () => {
    const [contract, setContract] = React.useState<IContract>(CONTRACT)
    const [reader, setReader] = React.useState(READERS[0])
    return <Flex.Column gap={12}>
        <ChoiceGroup
            label='Who opens the contract'
            options={READERS.map(({ key, text }) => ({ key, text }))}
            selectedKey={reader.key}
            onChange={(event, option) => setReader(READERS.find(({ key }) => key === option?.key) ?? READERS[0])}
            styles={{ flexContainer: getFlexStyles({ direction: 'row', wrap: true, gap: 16 }) }} />
        {/* keyed: a field keeps the format it was first drawn in */}
        <PcfContextProvider key={reader.key} userSettings={{ lcid: reader.lcid, formatInfoCultureName: reader.key }}>
            <ContractCard contract={contract} onChange={changes => setContract(current => ({ ...current, ...changes }))} />
        </PcfContextProvider>
    </Flex.Column>
}
