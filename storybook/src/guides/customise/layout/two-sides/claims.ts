export type IDecision = 'Approved' | 'Rejected'

export interface IClaim {
    title: string
    person: string
    amount: string
}

export const CLAIMS: IClaim[] = [
    { title: 'Train to Vienna', person: 'Marta Nowak', amount: '€84' },
    { title: 'Karaoke night', person: 'Pieter Claes', amount: '€340' },
    { title: 'Desk for the home office', person: 'Giulia Romano', amount: '€210' },
]
