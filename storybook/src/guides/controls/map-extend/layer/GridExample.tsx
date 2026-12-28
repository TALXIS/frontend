import React from 'react'
import { DatasetControl, ILeafletComponents, Map } from '@talxis/frontend'
import { Toggle } from '@fluentui/react'
import { loadStores } from './stores'
import { DeliveriesLayer } from './DeliveriesLayer'

const loadPins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })

const GridExample = () => {
    const [showDeliveries, setShowDeliveries] = React.useState(true)

    const components: ILeafletComponents = {
        map: {
            onRender: props => <Map.Leaflet.Ui.Map.Container {...props}>
                {props.children}
                {showDeliveries && <DeliveriesLayer />}
            </Map.Leaflet.Ui.Map.Container>,
        },
    }

    return <DatasetControl.Root onLoad={loadStores}>
        <DatasetControl.Header>
            <DatasetControl.Header.Start>
                <Toggle label="Today's deliveries" inlineLabel checked={showDeliveries} onChange={(_, checked) => setShowDeliveries(!!checked)} />
            </DatasetControl.Header.Start>
            <DatasetControl.Header.End>
                <DatasetControl.QuickFind />
            </DatasetControl.Header.End>
        </DatasetControl.Header>
        <DatasetControl.Body>
            <Map.Leaflet.Root onLoad={loadPins} height='440px' components={components} />
        </DatasetControl.Body>
    </DatasetControl.Root>
}
