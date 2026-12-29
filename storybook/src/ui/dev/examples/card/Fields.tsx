import React from 'react'
import { Card, Field } from '@talxis/frontend'

const GridExample = () => <Card.Root>
    <Card.Header>
        <Card.Header.Start>
            <Card.Title>Contoso Ltd.</Card.Title>
        </Card.Header.Start>
        <Card.Header.End>
            <Field.OptionSet label='Active' color='#107c10' />
        </Card.Header.End>
    </Card.Header>
    <Card.Body>
        <Field.List>
            <Field.Value label='City' iconName='CityNext'>Prague</Field.Value>
            <Field.Value label='Contact' iconName='Contact'>Jana Nováková</Field.Value>
            <Field.Value label='Note'>Deliveries only before noon.</Field.Value>
        </Field.List>
    </Card.Body>
</Card.Root>
