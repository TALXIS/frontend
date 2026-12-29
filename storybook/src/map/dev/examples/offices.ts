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

/** The same store without a record. */
export const loadNoOffices = async () => {
    const store = await loadOffices()
    store.provider.setDataSource([])
    return store
}
