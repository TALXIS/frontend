import React from 'react'
import { Text } from '@fluentui/react'
import { Card, Flex, Grid, DatasetControl, IGrid } from '@talxis/frontend'
import { IRecord } from '@talxis/frontend/data'
import { createEmployeesProvider } from './employees'

const EmployeeCard = (props: { employee?: IRecord }) => {
    const { employee } = props
    return <Card.Root>
        <Card.Header>
            <Card.Header.Start>
                <Card.Title>{employee?.getFormattedValue('name') ?? 'Who is who'}</Card.Title>
            </Card.Header.Start>
        </Card.Header>
        <Card.Body>
            {employee
                ? <Flex.Column gap={8}>
                    <Text>{employee.getFormattedValue('role')}</Text>
                    <Text>Office: {employee.getFormattedValue('office')}</Text>
                    <Text>Phone: {employee.getFormattedValue('phone')}</Text>
                    <Text>With us since {employee.getFormattedValue('started')}</Text>
                </Flex.Column>
                : <Text>Click a person in the list.</Text>}
        </Card.Body>
    </Card.Root>
}

const GridExample = () => {
    const [employee, setEmployee] = React.useState<IRecord>()

    const onGridSetup = (grid: IGrid) => grid.rows.events.addEventListener('onRowClicked', setEmployee)

    return <Flex.Row wrap gap={16}>
        <Flex.Fill minWidth={380}>
            <DatasetControl.Root onLoad={async () => ({ provider: createEmployeesProvider() })}>
                <DatasetControl.Body>
                    <Grid.ClientSide onSetup={onGridSetup} />
                </DatasetControl.Body>
            </DatasetControl.Root>
        </Flex.Fill>
        <Flex.Fill minWidth={240}>
            <EmployeeCard employee={employee} />
        </Flex.Fill>
    </Flex.Row>
}
