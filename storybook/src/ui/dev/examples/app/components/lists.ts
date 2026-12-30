import type { IDatasetControl, IGrid } from '@talxis/frontend'
import type { IRawRecord } from '@talxis/frontend/data'
import { MemoryDataProvider } from '@talxis/frontend/data'

/** Shows new rows in a mounted list and keeps its page, filter and sorting. */
export const showRows = async (control: IDatasetControl | undefined, rows: IRawRecord[]) => {
    const provider = control?.services.find('provider')
    if (provider instanceof MemoryDataProvider) {
        provider.setDataSource(rows)
        const { pageNumber } = provider.getPaging()
        await (pageNumber > 1 ? provider.getPaging().loadExactPage(pageNumber) : provider.refresh())
    }
}

//a cell keeps the record of the load before
export const redrawAfterLoad = (grid: IGrid) => {
    grid.events.addEventListener('onDataLoaded', () => grid.services.get('gridApi').redrawRows())
}

//a notification and a form draw their messages as HTML
export const escapeHtml = (text: string) => text.replace(/[&<>"']/g, character => `&#${character.charCodeAt(0)};`)
