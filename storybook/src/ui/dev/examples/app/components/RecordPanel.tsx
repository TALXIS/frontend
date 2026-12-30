import React from 'react'
import { DefaultButton, PanelType, PrimaryButton } from '@fluentui/react'
import { ErrorState, Flex, Form, Panel, useForm, usePcfContext } from '@talxis/frontend'
import type { IRecord } from '@talxis/frontend/data'
import { useAppLabels } from '../labels'

type SaveForm = () => Promise<boolean>
type FormApi = Parameters<NonNullable<React.ComponentProps<typeof Form.Root>['onFormReady']>>[0]

//the footer is outside the form, so a component inside hands it the save
const SaveHandle = (props: { saveRef: React.MutableRefObject<SaveForm | undefined> }) => {
    const form = useForm()
    React.useEffect(() => {
        props.saveRef.current = async () => {
            let isSaved = false
            const stop = form.events.addEventListener('onAfterSave', ({ success }) => { isSaved = success })
            try {
                await form.save()
            }
            catch {
                //Form.Notifications shows it
            }
            stop()
            return isSaved
        }
    }, [form])
    return null
}

export interface IRecordPanelProps {
    title: string
    onLoad: () => Promise<IRecord>
    onClose: () => void
    onSaved: () => void
    onFieldValueChanged?: (name: string, form: FormApi) => void
    /** The sections of the form. */
    children: React.ReactNode
}

/** One record in a side panel: the fields scroll, Save and Cancel stay. */
export const RecordPanel = (props: IRecordPanelProps) => {
    const labels = useAppLabels()
    const { navigation } = usePcfContext()
    const saveRef = React.useRef<SaveForm>()
    const formRef = React.useRef<FormApi>()
    const isDirtyRef = React.useRef(false)
    const [isSaving, setIsSaving] = React.useState(false)
    const [loadError, setLoadError] = React.useState<string>()

    const onLoad = async () => {
        try {
            return { record: await props.onLoad() }
        }
        catch (error) {
            setLoadError(error instanceof Error ? error.message : String(error))
            throw error
        }
    }

    const save = async () => {
        setIsSaving(true)
        const isSaved = await saveRef.current?.()
        setIsSaving(false)
        if (isSaved) {
            props.onSaved()
        }
    }

    const close = async (event?: { preventDefault: () => void }) => {
        //Fluent's panel closes itself otherwise
        event?.preventDefault()
        //a field writes typed text when it loses focus
        if (document.activeElement instanceof HTMLElement) {
            document.activeElement.blur()
        }
        if (isDirtyRef.current) {
            const { confirmed } = await navigation.openConfirmDialog({ title: labels.get('app.closeUnsavedTitle'), text: labels.get('app.closeUnsavedText'), confirmButtonLabel: labels.get('app.discard') })
            if (!confirmed) {
                return
            }
        }
        props.onClose()
    }

    const onFieldValueChanged = (name: string) => {
        if (formRef.current) {
            props.onFieldValueChanged?.(name, formRef.current)
        }
    }

    return <Panel
        isOpen
        type={PanelType.medium}
        headerText={props.title}
        closeButtonAriaLabel={labels.get('app.close')}
        onDismiss={close}
        isFooterAtBottom
        onRenderFooterContent={() => <Flex.Row gap={8}>
            <PrimaryButton text={labels.get('app.save')} disabled={isSaving || !!loadError} onClick={save} />
            <DefaultButton text={labels.get('app.cancel')} onClick={() => close()} />
        </Flex.Row>}
    >
        {loadError
            ? <ErrorState.Root title={loadError} onRetry={() => setLoadError(undefined)} />
            : <Form.Root onLoad={onLoad} onFormReady={form => { formRef.current = form }} onFieldValueChanged={onFieldValueChanged} onDirtyStateChanged={isDirty => { isDirtyRef.current = isDirty }}>
                <SaveHandle saveRef={saveRef} />
                <Form.Notifications />
                {props.children}
            </Form.Root>}
    </Panel>
}

/** Plain fields, each drawn by the control of its data type. */
export const createField = (name: string, options?: { disabled?: boolean }) => <Form.Field key={name} name={name}>
    <Form.Cell><Form.Control disabled={options?.disabled} /></Form.Cell>
</Form.Field>
