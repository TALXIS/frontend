import React from 'react'
import { mergeStyleSets, Persona, PersonaSize, Text } from '@fluentui/react'
import { Card, Field, useDataProviderEvents } from '@talxis/frontend'
import { IRecord } from '@talxis/frontend/data'

const styles = mergeStyleSets({
    //the last row keeps the width of the others
    cards: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))',
        gap: 16,
        padding: '12px 2px',
    },
})

const PersonCard = (props: { person: IRecord }) => {
    const { person } = props
    const today = person.getDataProvider().getColumnsMap().today.metadata?.OptionSet?.find(option => option.Value === Number(person.getValue('today')))

    return <Card.Root>
        <Card.Body>
            <Persona
                text={person.getFormattedValue('name') ?? ''}
                secondaryText={person.getFormattedValue('role') ?? ''}
                size={PersonaSize.size48}
                initialsTextColor='white'
                styles={({ theme }) => ({ secondaryText: { color: theme.semanticColors.bodyText } })}
            />
        </Card.Body>
        <Card.Footer>
            <Card.Footer.Start><Text>{person.getFormattedValue('city')}</Text></Card.Footer.Start>
            <Card.Footer.End><Field.OptionSet label={today?.Label} color={today?.Color} /></Card.Footer.End>
        </Card.Footer>
    </Card.Root>
}

export const PeopleCards = () => {
    const provider = useDataProviderEvents(['onNewDataLoaded'])
    return <div className={styles.cards}>
        {provider.getRecords().map(person => <PersonCard key={person.getRecordId()} person={person} />)}
    </div>
}
