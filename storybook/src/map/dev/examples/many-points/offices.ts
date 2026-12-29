import { DataTypes, MemoryDataProvider } from '@talxis/frontend/data'

const COUNT = 5000

//a spiral over central Europe, so every load gives the same offices
const OFFICES = Array.from({ length: COUNT }, (_, index) => {
    const distance = Math.sqrt(index / COUNT)
    return {
        id: `office-${index + 1}`,
        name: `Office ${index + 1}`,
        lat: 49.8 + 4 * distance * Math.sin(index * 2.4),
        lng: 15.5 + 7 * distance * Math.cos(index * 2.4),
    }
})

export const loadOffices = async () => ({
    provider: new MemoryDataProvider({
        dataSource: OFFICES,
        pageSize: COUNT,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'name', LogicalName: 'office' },
        columns: [
            { name: 'name', displayName: 'Office', dataType: DataTypes.SingleLineText, isPrimary: true },
            ...['lat', 'lng'].map(name => ({ name, displayName: name, dataType: DataTypes.Decimal, isHidden: true, isPersistent: true })),
        ],
    }),
})
