import React from 'react'
import { DefaultButton, DialogFooter, PrimaryButton } from '@fluentui/react'
import { Dialog, PcfHostContextProvider, usePcfContext } from '@talxis/frontend'
import { useAppLabels } from '../labels'

interface IQuestion {
    title: string
    text?: string
    confirmText?: string
    cancelText?: string
    onClose: (isConfirmed: boolean) => void
}

/** Draws the questions and messages of the controls as dialogs of the app. */
export const AppDialogs = (props: { children: React.ReactNode }) => {
    const context = usePcfContext()
    const labels = useAppLabels()
    const [question, setQuestion] = React.useState<IQuestion>()

    const navigation = React.useMemo(() => {
        const ask = (asked: Omit<IQuestion, 'onClose'>) => new Promise<boolean>(resolve => setQuestion({
            ...asked,
            onClose: isConfirmed => {
                setQuestion(undefined)
                resolve(isConfirmed)
            },
        }))
        const overrides: Partial<ComponentFramework.Navigation> = {
            openAlertDialog: async (alert: Xrm.Navigation.AlertStrings) => { await ask({ title: alert.title ?? alert.text, text: alert.title ? alert.text : undefined }) },
            openConfirmDialog: async ({ title, text, confirmButtonLabel, cancelButtonLabel }) => ({
                confirmed: await ask({ title: title ?? text, text: title ? text : undefined, confirmText: confirmButtonLabel, cancelText: cancelButtonLabel ?? labels.get('app.cancel') }),
            }),
            openErrorDialog: async ({ message, details }) => { await ask({ title: message ?? labels.get('app.somethingWrong'), text: details }) },
        }
        return Object.assign(Object.create(context.navigation), overrides) as ComponentFramework.Navigation
    }, [context.navigation, labels])

    return <PcfHostContextProvider context={{ ...context, navigation }}>
        {props.children}
        {question && <Dialog hidden={false} onDismiss={() => question.onClose(false)} dialogContentProps={{ title: question.title, subText: question.text }}>
            <DialogFooter>
                <PrimaryButton text={question.confirmText ?? labels.get('app.ok')} onClick={() => question.onClose(true)} />
                {question.cancelText && <DefaultButton text={question.cancelText} onClick={() => question.onClose(false)} />}
            </DialogFooter>
        </Dialog>}
    </PcfHostContextProvider>
}
