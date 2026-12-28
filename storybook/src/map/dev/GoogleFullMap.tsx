import React from 'react'
import { DefaultButton, Link, Text, TextField } from '@fluentui/react'
import { DatasetControl, Grid, Map, createGeolocationModule, createRowSelectionModule, useDataProviderEvents, useMap, useMapRecord, useMapRecords, type IDatasetControlViewsStore, type IGrid, type IMap, type IMapLoadResult, type IMapView } from '@talxis/frontend'
import { DataTypes, IColumn, IDataProvider, MemoryDataProvider, Operators, Type } from '@talxis/frontend/data'
import { ApiKeyGate, MapSection, loadNoOffices, loadPinsOrPrague } from './BasicsMaps'

const STATUSES = [
    { Value: 1, Label: 'Open', Color: '#107c10' },
    { Value: 2, Label: 'Fitting out', Color: '#ca5010' },
    { Value: 3, Label: 'Planned', Color: '#8764b8' },
]

const COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Office', dataType: DataTypes.SingleLineText, isPrimary: true },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, metadata: { OptionSet: STATUSES } },
    { name: 'city', displayName: 'City', dataType: DataTypes.SingleLineText },
    { name: 'people', displayName: 'People', dataType: DataTypes.WholeNone },
    ...['lat', 'lng'].map((name): IColumn => ({ name, displayName: name, dataType: DataTypes.Decimal, isHidden: true, isPersistent: true })),
]

const OFFICES = [
    { id: 'prague', name: 'Head office', city: 'Prague', status: 1, people: 120, lat: 50.0855, lng: 14.4263 },
    { id: 'brno', name: 'Development centre', city: 'Brno', status: 1, people: 64, lat: 49.1951, lng: 16.6068 },
    { id: 'vienna', name: 'Austrian branch', city: 'Vienna', status: 2, people: 18, lat: 48.2060, lng: 16.3713 },
    { id: 'berlin', name: 'German branch', city: 'Berlin', status: 1, people: 35, lat: 52.5180, lng: 13.3890 },
    { id: 'warsaw', name: 'Polish branch', city: 'Warsaw', status: 3, people: 10, lat: 52.2297, lng: 21.0122 },
    { id: 'remote', name: 'Remote team', city: '', status: 1, people: 22, lat: null, lng: null },
]

const createProvider = () => {
    const provider = new MemoryDataProvider({
        dataSource: OFFICES,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'name', LogicalName: 'office', QuickFindColumns: ['name', 'city'] },
    })
    provider.hooks.availableColumns.add(columns => columns.push(...COLUMNS))
    return provider
}

const getView = async (viewId: string, provider: IDataProvider) => {
    if (viewId === 'open') {
        provider.setFiltering({ filterOperator: Type.And.Value, conditions: [{ attributeName: 'status', conditionOperator: Operators.Equal.Value, value: '1' }] })
    }
    return { columns: COLUMNS }
}

const loadOfficesWithViews = async (): Promise<IDatasetControlViewsStore> => ({
    provider: createProvider(),
    getViews: async () => [{ id: 'all', name: 'All offices', default: true }, { id: 'open', name: 'Open offices' }],
    getView,
})

const loadPins = (): IMapLoadResult => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })

const MAP_MODULES = [createGeolocationModule()]
const GRID_MODULES = [createRowSelectionModule({ mode: 'multiple' })]
const ZOOM = { min: 3, max: 17 }

const useOffice = () => {
    const provider = useDataProviderEvents(['onRecordsSelected'])
    const record = useMapRecord()
    const recordId = record.getRecordId()
    const selectedIds = provider.getSelectedRecordIds()
    const isSelected = selectedIds.includes(recordId)
    const toggle = () => provider.setSelectedRecordIds(isSelected ? selectedIds.filter(id => id !== recordId) : [...selectedIds, recordId])
    return { record, isSelected, toggle }
}

//blue once selected, otherwise in the colour of its status
const OfficePin = (props: React.ComponentProps<typeof Map.Ui.Marker.Pin>) => {
    const { record, isSelected } = useOffice()
    const status = STATUSES.find(({ Value }) => Value === Number(record.getValue('status')))
    return <Map.Ui.Marker.Pin {...props} color={isSelected ? '#0078d4' : status?.Color} />
}

const OfficePopup = () => {
    const { isSelected, toggle } = useOffice()
    return <>
        <Map.Popup.Header statusColumnName='status' />
        <Map.Ui.Popup.Body>
            <Map.Popup.FieldList>
                <Map.Popup.Field columnName='city' iconName='POI' />
                <Map.Popup.Field columnName='people' iconName='People' />
            </Map.Popup.FieldList>
        </Map.Ui.Popup.Body>
        <Map.Ui.Popup.Footer>
            <Map.Ui.Popup.Footer.End>
                <Link onClick={toggle}>{isSelected ? 'Deselect' : 'Select'}</Link>
            </Map.Ui.Popup.Footer.End>
        </Map.Ui.Popup.Footer>
    </>
}

const COMPONENTS: React.ComponentProps<typeof Map.GoogleMaps.Root>['components'] = {
    marker: { pin: { onRenderPin: props => <OfficePin {...props} /> }, popup: { onRender: () => <OfficePopup /> } },
}

/** Where the map looks, live from `onViewChanged`. */
const ViewStatus = () => {
    const { viewport } = useMap()
    const count = useMapRecords().length
    const [view, setView] = React.useState(() => viewport.getCurrentView())
    React.useEffect(() => viewport.events.addEventListener('onViewChanged', () => setView(viewport.getCurrentView())), [viewport])
    return <Text block style={{ paddingTop: 8 }}>
        {count} offices on the map{view && `, zoom ${view.zoom.toFixed(1)} at ${view.center.latitude.toFixed(3)}, ${view.center.longitude.toFixed(3)}`}
    </Text>
}

const OstravaAnchor = () => <Map.Anchor point={{ latitude: 49.8209, longitude: 18.2625 }}>
    <Text style={{ background: 'white', color: 'black', padding: 4, whiteSpace: 'nowrap' }}>Next office?</Text>
</Map.Anchor>

const showOpenedOnMap = (grid: IGrid) => {
    grid.hooks.openRecord.add(request => {
        request.isHandled = true
        const map = grid.datasetControl.controls.find('map')
        const point = map?.getPoint(request.record)
        if (point) {
            map?.viewport.setView({ center: point, zoom: 13 })
        }
    })
}

const OfficesOnMap = (props: { apiKey: string }) => {
    const [map, setMap] = React.useState<IMap>()
    const [mapId, setMapId] = React.useState<string>()
    const [savedView, setSavedView] = React.useState<IMapView>()
    return <DatasetControl.Root onLoad={loadOfficesWithViews}>
        <DatasetControl.Header>
            <DatasetControl.Header.Start>
                <DatasetControl.ViewSwitcher />
            </DatasetControl.Header.Start>
            <DatasetControl.Header.End>
                <DatasetControl.Ribbon />
                <DatasetControl.QuickFind />
            </DatasetControl.Header.End>
        </DatasetControl.Header>
        <DatasetControl.Notifications />
        <DatasetControl.Body>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'end', gap: 8, marginBottom: 8 }}>
                <DefaultButton text='Prague' onClick={() => map?.viewport.setView({ center: { latitude: 50.0755, longitude: 14.4378 }, zoom: 11 })} />
                <DefaultButton text='Show all' onClick={() => map?.viewport.fit()} />
                <DefaultButton text='Remember view' onClick={() => setSavedView(map?.viewport.getCurrentView())} />
                <DefaultButton text='Go back to it' disabled={!savedView} onClick={() => savedView && map?.viewport.setView(savedView)} />
                <TextField label='Map ID, for a style of your own' placeholder='DEMO_MAP_ID' onBlur={event => setMapId(event.target.value.trim() || undefined)} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(420px, 100%), 1fr))', gap: 16 }}>
                <Map.GoogleMaps.Root apiKey={props.apiKey} mapId={mapId} onLoad={loadPins} onReady={setMap} modules={MAP_MODULES} zoom={ZOOM} components={COMPONENTS} height='520px'>
                    <OstravaAnchor />
                    <ViewStatus />
                </Map.GoogleMaps.Root>
                <Grid.ClientSide onSetup={showOpenedOnMap} modules={GRID_MODULES} />
            </div>
        </DatasetControl.Body>
    </DatasetControl.Root>
}

/** Everything the map can do, on Google Maps. */
export const GoogleFullMap = () => <ApiKeyGate label='Google Maps API key'>
    {apiKey => <div style={{ display: 'grid', gap: 32 }}>
        <OfficesOnMap apiKey={apiKey} />
        <MapSection title='Without pins: a default view of Prague' onLoad={loadNoOffices}>
            <Map.GoogleMaps.Root apiKey={apiKey} onLoad={loadPinsOrPrague} height='320px' />
        </MapSection>
    </div>}
</ApiKeyGate>
