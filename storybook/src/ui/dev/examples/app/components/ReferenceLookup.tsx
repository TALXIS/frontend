import React from 'react'
import { installXrm, Lookup, useField, usePcfContext } from '@talxis/frontend'

let tableNames: { [name: string]: string } = {}

export const setTableNames = (names: { [name: string]: string }) => {
    tableNames = names
}

//a lookup asks for the names of its tables, also outside a model-driven app
Object.assign(installXrm().Utility, {
    getEntityMetadata: async (name: string) => ({ LogicalName: name, DisplayName: tableNames[name] }),
})

interface IReferenceLookupProps {
    tableName: string
    disabled: boolean
    onSearch: (query: string) => Promise<{ id: string; name: string }[]>
    onPicked?: (id: string) => void
}

/** The lookup of a form field that searches the records of the app. */
export const ReferenceLookup = (props: IReferenceLookupProps) => {
    const context = usePcfContext()
    const field = useField()!
    const references: ComponentFramework.EntityReference[] = field.getValue() ?? []
    return <Lookup
        context={{ ...context, mode: { ...context.mode, isControlDisabled: props.disabled } }}
        parameters={{
            value: {
                raw: references.map(reference => ({ id: reference.id.guid, name: reference.name, entityType: reference.etn ?? props.tableName })),
                attributes: { Targets: [props.tableName] },
                getAllViews: async () => [],
            },
            EnableNavigation: { raw: false },
            IsInlineNewEnabled: { raw: false },
        }}
        onSearch={async (_tables, query) => (await props.onSearch(query)).map(found => ({ ...found, entityType: props.tableName }))}
        onNotifyOutputChanged={outputs => {
            const picked = outputs.value?.[0]
            field.setValue(picked ? [picked] : null)
            if (picked) {
                props.onPicked?.(picked.id)
            }
        }} />
}

export const matches = (query: string, ...texts: (string | null)[]) => texts.some(text => text?.toLowerCase().includes(query.trim().toLowerCase()))
