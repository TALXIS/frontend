import { DataTypes, MemoryDataProvider } from '@talxis/frontend/data'

export const STATUSES = [
    { Value: 1, Label: 'On time', Color: '#107c10' },
    { Value: 2, Label: 'Late', Color: '#d13438' },
]

export const STOPS = [
    { id: 'p3', name: 'Kolín', round: 'East', stop: 3, status: 1, lat: 50.0281, lng: 15.2006 },
    { id: 'p1', name: 'Prague', round: 'East', stop: 1, status: 1, lat: 50.0755, lng: 14.4378 },
    { id: 'p2', name: 'Kutná Hora', round: 'East', stop: 2, status: 1, lat: 49.9484, lng: 15.2682 },
    { id: 'p10', name: 'Hradec Králové', round: 'East', stop: 10, status: 1, lat: 50.2104, lng: 15.8252 },
    { id: 'm1', name: 'Jihlava', round: 'South', stop: 1, status: 2, lat: 49.3961, lng: 15.5912 },
    { id: 'm2', name: 'Brno', round: 'South', stop: 2, status: 2, lat: 49.1951, lng: 16.6068 },
    { id: 'm3', name: 'Olomouc', round: 'South', stop: 3, status: 2, lat: 49.5938, lng: 17.2509 },
    { id: 'none', name: 'Plzeň', round: null, stop: null, status: null, lat: 49.7384, lng: 13.3736 },
]

export const loadStops = async () => ({
    provider: new MemoryDataProvider({
        dataSource: STOPS,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'name', LogicalName: 'stop' },
        columns: [
            { name: 'name', displayName: 'Stop', dataType: DataTypes.SingleLineText, isPrimary: true },
            { name: 'round', displayName: 'Round', dataType: DataTypes.SingleLineText },
            { name: 'stop', displayName: 'Order', dataType: DataTypes.WholeNone },
            { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, metadata: { OptionSet: STATUSES } },
            ...['lat', 'lng'].map(name => ({ name, displayName: name, dataType: DataTypes.Decimal, isHidden: true, isPersistent: true })),
        ],
    }),
})
