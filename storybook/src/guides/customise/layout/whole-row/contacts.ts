interface IContact {
    name: string
    company: string
    isFavourite?: boolean
}

const CONTACTS: IContact[] = [
    { name: 'Anna Berg', company: 'Fabrikam', isFavourite: true },
    { name: 'Jonas Lind', company: 'Contoso' },
    { name: 'Lucie Marek', company: 'Fabrikam' },
    { name: 'Tomás Reyes', company: 'Woodgrove', isFavourite: true },
]

interface IContactsParameters {
    query: string
    isFavouritesOnly: boolean
    isDescending: boolean
}

export const getContacts = (parameters: IContactsParameters): IContact[] => {
    const { query, isFavouritesOnly, isDescending } = parameters
    const found = CONTACTS
        .filter(contact => !isFavouritesOnly || contact.isFavourite)
        .filter(contact => `${contact.name} ${contact.company}`.toLowerCase().includes(query.trim().toLowerCase()))
    return isDescending ? found.reverse() : found
}
