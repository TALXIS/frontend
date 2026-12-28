import React from 'react'
import { DefaultButton, Text } from '@fluentui/react'
import { Map, PcfContextProvider, createGeolocationModule, type IMap } from '@talxis/frontend'
import { ApiKeyGate, MapSection, loadNoOffices, loadOfficePins, loadPinsOrPrague } from './BasicsMaps'

const DEFAULTS = [createGeolocationModule()]
const WITHOUT_DOT = [createGeolocationModule({ enableLocationDot: false })]
const ON_REQUEST = [createGeolocationModule({ enableLocateOnLoad: false })]
const ON_REQUEST_WITHOUT_BUTTON = [createGeolocationModule({ enableLocateOnLoad: false, enableLocationButton: false })]
const WITHOUT_BUTTON = [createGeolocationModule({ enableLocationButton: false })]
const REPLACED_DOT = [createGeolocationModule({ components: { dot: { onRender: () => <Text variant='xxLarge'>🧍</Text> } } })]

const REPLACED_RING = [createGeolocationModule({ components: { ring: { onRender: ({ diameter }) => <div style={{ position: 'absolute', width: diameter, height: diameter, boxSizing: 'border-box', border: '2px dashed crimson' }} /> } } })]

const ViennaAnchor = () => <Map.Anchor point={{ latitude: 48.2082, longitude: 16.3738 }}>
    <Text variant='large' style={{ background: 'white', padding: 4, whiteSpace: 'nowrap' }}>Centred on Vienna</Text>
</Map.Anchor>

const LocatableMap = () => {
    const [map, setMap] = React.useState<IMap>()
    const [message, setMessage] = React.useState('')
    const onLocate = async () => {
        try {
            await map?.modules.find('geolocation')?.showUserLocation()
            setMessage('')
        }
        catch (error) {
            setMessage((error as GeolocationPositionError).message)
        }
    }
    return <>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <DefaultButton text='Go to my location' disabled={!map} onClick={onLocate} />
            <DefaultButton text='Show all' disabled={!map} onClick={() => map?.viewport.fit()} />
            <Text>{message}</Text>
        </div>
        <Map.Leaflet.Root onLoad={loadOfficePins} onReady={setMap} modules={ON_REQUEST_WITHOUT_BUTTON} height='280px' />
    </>
}

/** The geolocation module with each of its flags. */
export const GeolocationMaps = () => <PcfContextProvider>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(480px, 100%), 1fr))', gap: 32 }}>
        <MapSection title='Without pins: moves to the user' onLoad={loadNoOffices}>
            <Map.Leaflet.Root onLoad={loadOfficePins} modules={DEFAULTS} height='320px' />
        </MapSection>
        <MapSection title='With pins: stays on them, with the dot'>
            <Map.Leaflet.Root onLoad={loadOfficePins} modules={DEFAULTS} height='320px' />
        </MapSection>
        <MapSection title='With a default view: Prague until the user allows it' onLoad={loadNoOffices}>
            <Map.Leaflet.Root onLoad={loadPinsOrPrague} modules={DEFAULTS} height='320px' />
        </MapSection>
        <MapSection title='Without the dot and its ring' onLoad={loadNoOffices}>
            <Map.Leaflet.Root onLoad={loadOfficePins} modules={WITHOUT_DOT} height='320px' />
        </MapSection>
        <MapSection title='Asked by Go to my location in the ribbon only'>
            <Map.Leaflet.Root onLoad={loadOfficePins} modules={ON_REQUEST} height='320px' />
        </MapSection>
        <MapSection title='A ribbon without Go to my location'>
            <Map.Leaflet.Root onLoad={loadOfficePins} modules={WITHOUT_BUTTON} height='320px' />
        </MapSection>
        <MapSection title='Asked by a button of the app&apos;s own'>
            <LocatableMap />
        </MapSection>
        <MapSection title='A replaced dot' onLoad={loadNoOffices}>
            <Map.Leaflet.Root onLoad={loadOfficePins} modules={REPLACED_DOT} height='320px' />
        </MapSection>
        <MapSection title='A replaced ring' onLoad={loadNoOffices}>
            <Map.Leaflet.Root onLoad={loadOfficePins} modules={REPLACED_RING} height='320px' />
        </MapSection>
        <MapSection title='Map.Anchor used by an app'>
            <Map.Leaflet.Root onLoad={loadOfficePins} height='320px'>
                <ViennaAnchor />
            </Map.Leaflet.Root>
        </MapSection>
    </div>
</PcfContextProvider>

/** The module and an app's own anchor on Google Maps. */
export const GoogleGeolocationMaps = () => <ApiKeyGate label='Google Maps API key'>
    {apiKey => <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(480px, 100%), 1fr))', gap: 32 }}>
        <MapSection title='Without pins: moves to the user' onLoad={loadNoOffices}>
            <Map.GoogleMaps.Root apiKey={apiKey} onLoad={loadOfficePins} modules={DEFAULTS} height='320px' />
        </MapSection>
        <MapSection title='With pins and an anchor of the app&apos;s own'>
            <Map.GoogleMaps.Root apiKey={apiKey} onLoad={loadOfficePins} modules={DEFAULTS} height='320px'>
                <ViennaAnchor />
            </Map.GoogleMaps.Root>
        </MapSection>
    </div>}
</ApiKeyGate>
