import React, { useMemo, useState } from 'react';
import { Card } from './shared/Card';
import { Button } from './shared/controls';
import { MapPlaceholder, PinMap } from './shared/PinMap';
import type { Pin } from './shared/PinMap';
import { useRecords } from './shared/useRecords';
import './styles/trips.css';

interface City {
  id: string;
  name: string;
  nights: number;
  plan: string;
  position: [number, number];
}

const CITIES: City[] = [
  { id: 'porto', name: 'Porto', nights: 3, plan: 'Port cellars in Gaia, then the train along the Douro to Pinhão.', position: [41.1496, -8.611] },
  { id: 'lisbon', name: 'Lisbon', nights: 4, plan: 'Alfama on foot, a day in Sintra, and an evening of fado.', position: [38.7223, -9.1393] },
  { id: 'seville', name: 'Seville', nights: 2, plan: 'The Alcázar right at opening, tapas in Triana after dark.', position: [37.3891, -5.9845] },
  { id: 'valencia', name: 'Valencia', nights: 3, plan: 'Bikes down the Turia gardens and paella by the beach.', position: [39.4699, -0.3763] },
  { id: 'barcelona', name: 'Barcelona', nights: 4, plan: 'Sagrada Família on Tuesday, Montjuïc by cable car, and home.', position: [41.3874, 2.1686] },
];

export const Trips = () => {
  const { records } = useRecords(CITIES, 1300);
  const [{ selectedId, moveCount }, setView] = useState<{ selectedId?: string; moveCount: number }>({ moveCount: 0 });
  const pins = useMemo(() => records?.map((city): Pin => ({ id: city.id, name: city.name, position: city.position, tone: 'city', text: String(city.nights) })), [records]);
  const selected = records?.find(city => city.id === selectedId);
  const nights = records?.reduce((total, city) => total + city.nights, 0);

  const onSelect = (id?: string) => setView(current => ({ selectedId: id, moveCount: current.moveCount + 1 }));

  return (
    <Card label='Around Iberia' className='wl-trips'>
      <header className='wl-header'>
        <h3 className='wl-title'>Around Iberia</h3>
        <p className='wl-muted'>{records ? `${records.length} cities, ${nights} nights` : 'Loading…'}</p>
      </header>
      <div className='wl-trips__content'>
        <table aria-busy={!records}>
          <thead><tr><th>City</th><th>Nights</th></tr></thead>
          <tbody>
            {records ? records.map(city => (
              <tr key={city.id} className={city.id === selectedId ? 'wl-trips__row--selected' : undefined} onClick={() => onSelect(city.id)}>
                <td><button type='button' aria-pressed={city.id === selectedId}>{city.name}</button></td>
                <td>{city.nights}</td>
              </tr>
            )) : CITIES.map(city => <tr key={city.id}><td colSpan={2}><div className='wl-trips__skeleton wl-shimmer' /></td></tr>)}
          </tbody>
        </table>
        {pins ? <PinMap label='Map of the cities' pins={pins} selectedId={selectedId} moveCount={moveCount} onPinClick={onSelect} /> : <MapPlaceholder text='Loading cities…' />}
      </div>
      <footer className='wl-footer wl-trips__footer'>
        <p aria-live='polite'>{selected ? <><strong>{selected.name}.</strong> {selected.plan}</> : <span className='wl-muted'>Pick a city to see its plan</span>}</p>
        {selected && <Button onClick={() => onSelect()}>Whole trip</Button>}
      </footer>
    </Card>
  );
};
