import { DataTypes, MemoryDataProvider } from '@talxis/frontend/data'

const CITIES = [
    { name: 'Prague', lat: 50.0755, lng: 14.4378 },
    { name: 'Brno', lat: 49.1951, lng: 16.6068 },
    { name: 'Vienna', lat: 48.2082, lng: 16.3738 },
    { name: 'Berlin', lat: 52.5200, lng: 13.4050 },
    { name: 'Munich', lat: 48.1351, lng: 11.5820 },
    { name: 'Warsaw', lat: 52.2297, lng: 21.0122 },
]
const OFFICES_PER_CITY = 60

//spread around the centre in a spiral, so every load gives the same offices
const createOffices = () => CITIES.flatMap(city => Array.from({ length: OFFICES_PER_CITY }, (_, index) => {
    const distance = 0.004 * index
    return {
        id: `${city.name}-${index + 1}`,
        name: `${city.name} ${index + 1}`,
        city: city.name,
        lat: city.lat + distance * Math.sin(index * 2.4),
        lng: city.lng + distance * Math.cos(index * 2.4),
    }
}))

const createLoad = (dataSource: object[]) => async () => ({
    provider: new MemoryDataProvider({
        dataSource,
        pageSize: 500,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'name', LogicalName: 'office' },
        columns: [
            { name: 'name', displayName: 'Office', dataType: DataTypes.SingleLineText, isPrimary: true },
            { name: 'city', displayName: 'City', dataType: DataTypes.SingleLineText },
            ...['lat', 'lng'].map(name => ({ name, displayName: name, dataType: DataTypes.Decimal, isHidden: true, isPersistent: true })),
        ],
    }),
})

export const loadManyOffices = createLoad(createOffices())

/** Five companies in one building in Prague, and one across the river. */
export const loadOneAddress = createLoad([
    ...['Alfa', 'Beta', 'Gama', 'Delta', 'Omega'].map(name => ({ id: name, name, city: 'Prague', lat: 50.0755, lng: 14.4378 })),
    { id: 'Sigma', name: 'Sigma', city: 'Prague', lat: 50.0720, lng: 14.4040 },
])
