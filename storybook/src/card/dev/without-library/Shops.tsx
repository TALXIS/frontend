import React, { useMemo, useState } from 'react';
import { Card } from './shared/Card';
import { Button, Tag } from './shared/controls';
import { MapPlaceholder, PinMap } from './shared/PinMap';
import type { Pin } from './shared/PinMap';
import { useRecords } from './shared/useRecords';
import './styles/shops.css';

interface Shop {
  id: string;
  name: string;
  isOpen: boolean;
  address: string;
  hours: string;
  position: [number, number];
}

const SHOPS: Shop[] = [
  { id: 'old-town', name: 'Old Town', isOpen: true, address: 'Dlouhá 21, Prague 1', hours: 'Mon–Sat 9:00–20:00', position: [50.0905, 14.4262] },
  { id: 'vinohrady', name: 'Vinohrady', isOpen: true, address: 'Vinohradská 80, Prague 3', hours: 'Mon–Fri 8:00–19:00', position: [50.0772, 14.4488] },
  { id: 'andel', name: 'Anděl', isOpen: true, address: 'Nádražní 32, Prague 5', hours: 'Every day 9:00–21:00', position: [50.0694, 14.4052] },
  { id: 'karlin', name: 'Karlín', isOpen: false, address: 'Křižíkova 44, Prague 8', hours: 'From May, Mon–Sat 9:00–19:00', position: [50.0929, 14.4537] },
];

export const Shops = () => {
  const { records } = useRecords(SHOPS, 1400);
  const [moveCount, setMoveCount] = useState(0);
  const pins = useMemo(() => records?.map((shop): Pin => ({ id: shop.id, name: shop.name, position: shop.position, tone: shop.isOpen ? 'open' : 'soon' })), [records]);

  const renderPopup = (id: string) => {
    const shop = SHOPS.find(candidate => candidate.id === id)!;
    return (
      <div className='wl-shops__popup'>
        <strong>{shop.name}</strong>
        <Tag tone={shop.isOpen ? 'good' : 'warn'}>{shop.isOpen ? 'Open' : 'Opens in May'}</Tag>
        <span>{shop.address}</span>
        <span className='wl-muted'>{shop.hours}</span>
      </div>
    );
  };

  return (
    <Card label='Shops in Prague' className='wl-shops'>
      <header className='wl-header'>
        <h3 className='wl-title'>Shops in Prague</h3>
        <p className='wl-muted'>{records ? `${records.filter(shop => shop.isOpen).length} open, ${records.filter(shop => !shop.isOpen).length} on the way` : 'Loading…'}</p>
      </header>
      {pins ? (
        <PinMap label='Map of the shops' pins={pins} moveCount={moveCount} topInset={36} renderPopup={renderPopup}>
          <ul className='wl-shops__legend'><li className='wl-shops__open'>Open</li><li className='wl-shops__soon'>Opens in May</li></ul>
        </PinMap>
      ) : <MapPlaceholder text='Loading shops…' />}
      <footer className='wl-footer'>
        <span className='wl-muted'>Pick a pin for the opening hours</span>
        <Button icon='FitPage' disabled={!pins} onClick={() => setMoveCount(moveCount + 1)}>Show all</Button>
      </footer>
    </Card>
  );
};
