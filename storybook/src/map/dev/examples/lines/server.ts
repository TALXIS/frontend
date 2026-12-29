import type { IMapPath } from '@talxis/frontend'
import { STOPS } from './rounds'

const DELAY = 1000

const ROUNDS = [
    { id: 'East', color: '#0078d4', weight: 6 },
    { id: 'South', color: '#8764b8', weight: 3 },
]

const getStops = (roundId: string) => STOPS.filter(stop => stop.round === roundId).sort((a, b) => a.stop! - b.stop!)

/** Stands in for a server: answers after a second with the rounds that have a stop of that name. */
export const fetchRounds = async (query: string = ''): Promise<IMapPath[]> => {
    await new Promise(resolve => setTimeout(resolve, DELAY))
    return ROUNDS
        .filter(round => getStops(round.id).some(stop => stop.name.toLowerCase().includes(query.toLowerCase())))
        .map(round => ({ ...round, points: getStops(round.id).map(stop => ({ latitude: stop.lat, longitude: stop.lng })) }))
}
