import { DataTypes, MemoryDataProvider } from '@talxis/frontend/data'

const ROUND = [
    { id: 'p1', name: 'Prague', round: 'East', stop: 1, lat: 50.0755, lng: 14.4378 },
    { id: 'p2', name: 'Kutná Hora', round: 'East', stop: 2, lat: 49.9484, lng: 15.2682 },
    { id: 'p3', name: 'Kolín', round: 'East', stop: 3, lat: 50.0281, lng: 15.2006 },
    { id: 'p4', name: 'Hradec Králové', round: 'East', stop: 4, lat: 50.2104, lng: 15.8252 },
]

//close to the stops, but on no round
const CUSTOMERS = ROUND.flatMap(stop => [1, 2, 3].map(index => ({
    id: `${stop.id}-${index}`,
    name: `${stop.name}, customer ${index}`,
    round: null,
    stop: null,
    lat: stop.lat + 0.06 + index * 0.01,
    lng: stop.lng + index * 0.01,
})))

export const loadRoundAndCustomers = async () => ({
    provider: new MemoryDataProvider({
        dataSource: [...ROUND, ...CUSTOMERS],
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'name', LogicalName: 'stop' },
        columns: [
            { name: 'name', displayName: 'Stop', dataType: DataTypes.SingleLineText, isPrimary: true },
            { name: 'round', displayName: 'Round', dataType: DataTypes.SingleLineText },
            { name: 'stop', displayName: 'Order', dataType: DataTypes.WholeNone },
            ...['lat', 'lng'].map(name => ({ name, displayName: name, dataType: DataTypes.Decimal, isHidden: true, isPersistent: true })),
        ],
    }),
})
