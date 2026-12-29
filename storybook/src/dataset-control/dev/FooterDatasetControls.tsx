import React from 'react'
import { Slider, Text } from '@fluentui/react'
import { Grid, DatasetControl, IDatasetControlViewParameters, PcfContextProvider } from '@talxis/frontend'
import { loadDeals } from '../dealViews'

const PERMUTATIONS: IDatasetControlViewParameters[] = [
    { enablePageSizeSwitcher: true, enableRecordCount: true, enablePagination: true },
    { enablePageSizeSwitcher: true, enableRecordCount: true, enablePagination: false },
    { enablePageSizeSwitcher: true, enableRecordCount: false, enablePagination: true },
    { enablePageSizeSwitcher: true, enableRecordCount: false, enablePagination: false },
    { enablePageSizeSwitcher: false, enableRecordCount: true, enablePagination: true },
    { enablePageSizeSwitcher: false, enableRecordCount: true, enablePagination: false },
    { enablePageSizeSwitcher: false, enableRecordCount: false, enablePagination: true },
    { enablePageSizeSwitcher: false, enableRecordCount: false, enablePagination: false },
]

const getTitle = (parameters: IDatasetControlViewParameters) => [
    parameters.enablePageSizeSwitcher && 'Page size switcher',
    parameters.enableRecordCount && 'Record count',
    parameters.enablePagination && 'Pagination',
].filter(Boolean).join(' + ') || 'No footer'

const onLoad = async () => {
    const store = await loadDeals(120)
    store.provider.getPaging().setPageSize(25)
    return store
}

//as wide as the narrowest column, so the whole range of the slider shows
const MAX_WIDTH = 600

const FooterDatasetControl = (props: { parameters: IDatasetControlViewParameters }) => {
    const { parameters } = props
    const [width, setWidth] = React.useState(MAX_WIDTH)
    const title = getTitle(parameters)
    const isFooterStartShown = parameters.enablePageSizeSwitcher || parameters.enableRecordCount

    return <section style={{ minWidth: 0 }}>
        <Text variant='mediumPlus' block style={{ marginBottom: 8, fontWeight: 600 }}>{title}</Text>
        <Slider ariaLabel={`Width of ${title}`} min={160} max={MAX_WIDTH} step={10} value={width} onChange={setWidth} valueFormat={value => `${value} px`} showValue />
        <div style={{ width, maxWidth: '100%' }}>
            <DatasetControl.Root stateKey={`footer-${title}`} onLoad={onLoad} height='300px'>
                <DatasetControl.Body>
                    <Grid.ClientSide stateKey='grid' />
                </DatasetControl.Body>
                {(isFooterStartShown || parameters.enablePagination) && <DatasetControl.Footer>
                    {isFooterStartShown && <DatasetControl.Footer.Start>
                        <DatasetControl.PageSizeSwitcher enablePageSizeChange={!!parameters.enablePageSizeSwitcher} enableRecordCount={!!parameters.enableRecordCount} />
                    </DatasetControl.Footer.Start>}
                    {parameters.enablePagination && <DatasetControl.Footer.End>
                        <DatasetControl.Pagination />
                    </DatasetControl.Footer.End>}
                </DatasetControl.Footer>}
            </DatasetControl.Root>
        </div>
    </section>
}

/** One DatasetControl per combination of the footer's flags, each with a slider for its width. */
export const FooterDatasetControls = () => <PcfContextProvider>
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(auto-fill, minmax(min(${MAX_WIDTH}px, 100%), 1fr))`, gap: 32 }}>
        {PERMUTATIONS.map(parameters => <FooterDatasetControl key={getTitle(parameters)} parameters={parameters} />)}
    </div>
</PcfContextProvider>
