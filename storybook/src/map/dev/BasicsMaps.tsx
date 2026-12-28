import React from 'react'
import { DefaultButton, Text, TextField } from '@fluentui/react'
import { DatasetControl, Grid, Map, PcfContextProvider, type IGrid, type IMap, type IMapLoadResult, type IMapView } from '@talxis/frontend'
import { DataTypes, MemoryDataProvider } from '@talxis/frontend/data'

const OFFICES = [
    { id: 'prague', name: 'Prague', lat: 50.0855, lng: 14.4263, warehouseLat: 50.0290, warehouseLng: 14.5700 },
    { id: 'vienna', name: 'Vienna', lat: 48.2060, lng: 16.3713, warehouseLat: 48.1480, warehouseLng: 16.4560 },
    { id: 'berlin', name: 'Berlin', lat: 52.5180, lng: 13.3890, warehouseLat: 52.4000, warehouseLng: 13.0500 },
]

export const loadOffices = async () => ({
    provider: new MemoryDataProvider({
        dataSource: OFFICES,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'name', LogicalName: 'office' },
        columns: [
            { name: 'name', displayName: 'Office', dataType: DataTypes.SingleLineText, isPrimary: true },
            ...['lat', 'lng', 'warehouseLat', 'warehouseLng'].map(name => ({ name, displayName: name, dataType: DataTypes.Decimal, isHidden: true, isPersistent: true })),
        ],
    }),
})

export const loadNoOffices = async () => {
    const store = await loadOffices()
    store.provider.setDataSource([])
    return store
}

export const loadOfficePins = (): IMapLoadResult => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })
const loadWarehousePins = (): IMapLoadResult => ({ fieldMapping: { latitude: 'warehouseLat', longitude: 'warehouseLng' } })

export const loadPinsOrPrague = (): IMapLoadResult => ({ ...loadOfficePins(), defaultView: { center: { latitude: 50.0755, longitude: 14.4378 }, zoom: 11 } })
const loadPinsOrAlps = (): IMapLoadResult => ({ ...loadOfficePins(), defaultView: { bounds: { north: 48, south: 45, west: 6, east: 14 }, padding: 16 } })

const loadOfficePinsSlowly = async (): Promise<IMapLoadResult> => {
    await new Promise(resolve => setTimeout(resolve, 2000))
    return loadOfficePins()
}

const loadMissingColumns = (): IMapLoadResult => ({ fieldMapping: { latitude: 'latitude', longitude: 'longitude' } })

const createFlakyLoad = () => {
    let hasFailed = false
    return (): IMapLoadResult => {
        if (!hasFailed) {
            hasFailed = true
            throw new Error('The field mapping could not be loaded.')
        }
        return loadOfficePins()
    }
}

export const MapSection = (props: { title: string; onLoad?: typeof loadOffices; children: React.ReactNode }) => <section style={{ minWidth: 0 }}>
    <Text variant='mediumPlus' block style={{ marginBottom: 8, fontWeight: 600 }}>{props.title}</Text>
    <DatasetControl.Root onLoad={props.onLoad ?? loadOffices}>
        <DatasetControl.Header>
            <DatasetControl.Header.Start>
                <DatasetControl.Ribbon />
            </DatasetControl.Header.Start>
            <DatasetControl.Header.End>
                <DatasetControl.QuickFind />
            </DatasetControl.Header.End>
        </DatasetControl.Header>
        <DatasetControl.Notifications />
        <DatasetControl.Body>{props.children}</DatasetControl.Body>
    </DatasetControl.Root>
</section>

const RefreshedWhileLoadingMap = () => {
    const onLoad = async (map: IMap) => {
        await map.provider.refresh()
        return loadOfficePinsSlowly()
    }
    return <Map.Leaflet.Root onLoad={onLoad} height='320px' />
}

/** The map's `onLoad` returning its field mapping in every way it can. */
export const OnLoadMaps = () => {
    const [loadFlaky] = React.useState(createFlakyLoad)
    return <PcfContextProvider>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(480px, 100%), 1fr))', gap: 32 }}>
            <MapSection title='Returned at once'>
                <Map.Leaflet.Root onLoad={loadOfficePins} height='320px' />
            </MapSection>
            <MapSection title='Returned after two seconds'>
                <Map.Leaflet.Root onLoad={loadOfficePinsSlowly} height='320px' />
            </MapSection>
            <MapSection title='Records refreshed before it returns'>
                <RefreshedWhileLoadingMap />
            </MapSection>
            <MapSection title='Fails, then loads on Try again'>
                <Map.Leaflet.Root onLoad={loadFlaky} height='320px' />
            </MapSection>
            <MapSection title='Two maps of the same records: offices and warehouses'>
                <Map.Leaflet.Root onLoad={loadOfficePins} height='200px' />
                <Map.Leaflet.Root onLoad={loadWarehousePins} height='200px' />
            </MapSection>
        </div>
    </PcfContextProvider>
}

const MovableMap = () => {
    const [map, setMap] = React.useState<IMap>()
    const [savedView, setSavedView] = React.useState<IMapView>()
    return <>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <DefaultButton text='Prague' onClick={() => map?.viewport.setView({ center: { latitude: 50.0755, longitude: 14.4378 }, zoom: 11 })} />
            <DefaultButton text='Show all' onClick={() => map?.viewport.fit()} />
            <DefaultButton text='Remember view' onClick={() => setSavedView(map?.viewport.getCurrentView())} />
            <DefaultButton text='Go back to it' disabled={!savedView} onClick={() => savedView && map?.viewport.setView(savedView)} />
        </div>
        <Map.Leaflet.Root onLoad={loadOfficePins} onReady={setMap} height='280px' />
    </>
}

/** Where a map without a pin looks, and moving it. */
export const EmptyMaps = () => <PcfContextProvider>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(480px, 100%), 1fr))', gap: 32 }}>
        <MapSection title='By default: stays on the whole world' onLoad={loadNoOffices}>
            <Map.Leaflet.Root onLoad={loadOfficePins} height='320px' />
        </MapSection>
        <MapSection title='A default view: Prague at zoom 11' onLoad={loadNoOffices}>
            <Map.Leaflet.Root onLoad={loadPinsOrPrague} height='320px' />
        </MapSection>
        <MapSection title='A default view: the bounds of the Alps' onLoad={loadNoOffices}>
            <Map.Leaflet.Root onLoad={loadPinsOrAlps} height='320px' />
        </MapSection>
        <MapSection title='A default view with records: the pins win'>
            <Map.Leaflet.Root onLoad={loadPinsOrAlps} height='320px' />
        </MapSection>
        <MapSection title='Moved by buttons'>
            <MovableMap />
        </MapSection>
        <MapSection title='Position columns not loaded: the map fails and names them'>
            <Map.Leaflet.Root onLoad={loadMissingColumns} height='320px' />
        </MapSection>
    </div>
</PcfContextProvider>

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

/** A grid that finds the map beside it through their `DatasetControl`. */
export const MapBesideGrid = () => {
    const [isMapShown, setIsMapShown] = React.useState(true)
    return <PcfContextProvider>
        <DefaultButton text={isMapShown ? 'Hide the map' : 'Show the map'} onClick={() => setIsMapShown(!isMapShown)} style={{ marginBottom: 16 }} />
        <MapSection title='Open an office to see it on the map'>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <Grid.ClientSide onSetup={showOpenedOnMap} />
                {isMapShown && <Map.Leaflet.Root onLoad={loadOfficePins} height='320px' />}
            </div>
        </MapSection>
    </PcfContextProvider>
}

/** The same tiles zoomed in as far as each map allows. */
export const MaxZoomMaps = () => <PcfContextProvider>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(480px, 100%), 1fr))', gap: 32 }}>
        {[undefined, 19, 10].map(maxZoom => <MapSection key={maxZoom ?? 'default'} title={maxZoom ? `Zooms in to ${maxZoom}` : 'Zooms in to 18, by default'}>
            <Map.Leaflet.Root onLoad={loadOfficePins} maxZoom={maxZoom} height='320px' />
        </MapSection>)}
    </div>
</PcfContextProvider>

/** Draws its children with an API key typed in and kept nowhere. */
export const ApiKeyGate = (props: { label: string; children: (apiKey: string) => React.ReactNode }) => {
    const [text, setText] = React.useState('')
    const [apiKey, setApiKey] = React.useState<string>()
    return <PcfContextProvider>
        <div style={{ display: 'flex', alignItems: 'end', gap: 8, marginBottom: 16 }}>
            <TextField label={props.label} value={text} onChange={(_, value) => setText(value ?? '')} />
            <DefaultButton text='Draw' disabled={!text} onClick={() => setApiKey(text.trim())} />
        </div>
        {apiKey && props.children(apiKey)}
    </PcfContextProvider>
}

/** The same `onLoad` on Google Maps. */
export const GoogleOnLoadMap = () => <ApiKeyGate label='Google Maps API key'>
    {apiKey => <MapSection title='Google Maps'>
        <Map.GoogleMaps.Root apiKey={apiKey} onLoad={loadOfficePins} height='320px' />
    </MapSection>}
</ApiKeyGate>
