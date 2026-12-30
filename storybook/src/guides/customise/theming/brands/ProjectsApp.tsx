import React from 'react'
import { createRowSelectionModule, createSortingModule, DatasetControl, Field, Flex, Form, getTextColorForBackground, Grid, IGrid, IGridCellRendererComponents, IRibbonCommand, ThemeProvider, useGridField, useTheme, useThemeBuilder } from '@talxis/frontend'
import { IRecord } from '@talxis/frontend/data'
import { Icon, Text } from '@fluentui/react'
import { IBrand } from './brands'
import { createProjects, FIRST_ID } from './projects'

const COMMANDS: IRibbonCommand[] = [
    { id: 'new', label: 'New project', icon: { name: 'Add' }, onExecute: () => { } },
    { id: 'share', label: 'Share', icon: { name: 'Share' }, onExecute: () => { } },
]

const FIELDS = ['name', 'status', 'due', 'budget', 'iskey']

const Progress = () => {
    const percent = Number(useGridField()?.getValue() ?? 0)
    return <div style={{ alignSelf: 'center', padding: '0 9px' }}>
        <Field.Progress percent={percent} text={`${percent}%`} />
    </div>
}

const PROGRESS: IGridCellRendererComponents = { columnControl: { onRender: () => <Progress /> } }

/** The bar takes the brand's own colour, and everything in it a colour that reads on it. */
const BrandBar = (props: { brand: IBrand }) => {
    const { palette } = useTheme()
    const text = getTextColorForBackground(palette.themePrimary)
    const theme = useThemeBuilder({ colors: { primary: text, background: palette.themePrimary, text } })
    return <Flex.Row align='center' gap={12} padding='10px 16px' components={{ onRender: boxProps => <ThemeProvider {...boxProps} theme={theme} /> }}>
        <Icon iconName={props.brand.iconName} style={{ fontSize: 20 }} />
        <Text variant='large' style={{ fontWeight: 600, fontFamily: 'inherit' }}>{props.brand.name} projects</Text>
    </Flex.Row>
}

/** Edits the record of the list, so the list follows. */
const ProjectForm = (props: { project: IRecord }) => <Form.Root onLoad={async () => ({ record: props.project })}>
    <Form.Ribbon />
    <Form.Section label='Project details' layout={{ lg: 1 }}>
        {FIELDS.map(name => <Form.Field key={name} name={name}><Form.Cell><Form.Control /></Form.Cell></Form.Field>)}
    </Form.Section>
</Form.Root>

export const ProjectsApp = (props: { brand: IBrand }) => {
    const [provider] = React.useState(createProjects)
    const [project, setProject] = React.useState<IRecord>()

    const onSetup = (grid: IGrid) => {
        grid.columns.hooks.definitions.add(columnDefs => {
            const progress = columnDefs.find(columnDef => columnDef.colId === 'progress')!
            progress.cellRendererParams = { ...progress.cellRendererParams, components: PROGRESS }
        })
        grid.events.addEventListener('onDataLoaded', () => setProject(current => current ?? provider.getRecordsMap()[FIRST_ID]))
        grid.hooks.openRecord.add(request => {
            request.isHandled = true
            setProject(request.record)
        })
    }

    return <>
        <BrandBar brand={props.brand} />
        <Flex.Row wrap gap={16} padding={16}>
            <Flex.Fill grow={2} minWidth={480}>
                <DatasetControl.Root onLoad={async () => ({ provider })} height='365px'>
                    <DatasetControl.Header>
                        <DatasetControl.Header.Start>
                            <DatasetControl.Ribbon onLoad={() => COMMANDS} enableSave={false} enableDiscard={false} />
                        </DatasetControl.Header.Start>
                        <DatasetControl.Header.End>
                            <DatasetControl.QuickFind />
                        </DatasetControl.Header.End>
                    </DatasetControl.Header>
                    <DatasetControl.Body>
                        <Grid.ClientSide enableOptionSetColors enableZebra={false} onSetup={onSetup} modules={[createRowSelectionModule({ mode: 'multiple' }), createSortingModule()]} />
                    </DatasetControl.Body>
                </DatasetControl.Root>
            </Flex.Fill>
            <Flex.Fill minWidth={280}>
                {project && <ProjectForm key={project.getRecordId()} project={project} />}
            </Flex.Fill>
        </Flex.Row>
    </>
}
