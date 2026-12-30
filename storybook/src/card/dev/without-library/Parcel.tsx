import React, { useEffect, useRef, useState } from 'react';
import { Icon } from '@fluentui/react';
import { Card } from './shared/Card';
import { Tag } from './shared/controls';
import type { Tone } from './shared/controls';
import { cx } from './shared/cx';
import { OverflowCommands } from './shared/OverflowCommands';
import './styles/parcel.css';

const STOPS = [
  { name: 'Picked up', place: 'Kolo Works, Ostrava', time: 'Mon 14:20' },
  { name: 'Sorted at the depot', place: 'Olomouc', time: 'Mon 23:05' },
  { name: 'Out for delivery', place: 'Brno, courier Pavel', time: 'Tue 08:10' },
  { name: 'Delivered', place: 'Veveří 12, Brno', time: 'Tue 11:30' },
];

const STATUSES: Array<{ text: string; tone: Tone }> = [
  { text: 'Picked up', tone: 'neutral' },
  { text: 'In transit', tone: 'info' },
  { text: 'Out for delivery', tone: 'warn' },
  { text: 'Delivered', tone: 'good' },
];

const REFRESH_TIME = 900;

export const Parcel = () => {
  const [doneCount, setDoneCount] = useState(2);
  const [updatedAt, setUpdatedAt] = useState('08:12');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const timer = useRef<number>();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const onRefresh = () => {
    setIsRefreshing(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setIsRefreshing(false);
      setUpdatedAt(new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }));
    }, REFRESH_TIME);
  };

  const status = STATUSES[doneCount - 1];
  return (
    <Card label='Parcel with bike parts' className='wl-parcel'>
      <header className='wl-parcel__header'>
        <span className='wl-parcel__icon'><Icon iconName='Package' /></span>
        <h3 className='wl-title'>Bike parts</h3>
        <OverflowCommands commands={[
          { key: 'refresh', text: 'Refresh', icon: 'Refresh', disabled: isRefreshing, onClick: onRefresh },
          { key: 'next', text: 'Next stop', icon: 'DeliveryTruck', disabled: doneCount === STOPS.length, onClick: () => setDoneCount(doneCount + 1) },
          { key: 'restart', text: 'Start again', icon: 'Undo', disabled: doneCount === 1, onClick: () => setDoneCount(1) },
        ]} />
      </header>
      <ol className={cx('wl-parcel__stops', isRefreshing && 'wl-parcel__stops--refreshing')} aria-busy={isRefreshing}>
        {STOPS.map((stop, index) => {
          const isDone = index < doneCount;
          return (
            <li key={stop.name} className={cx(isDone && 'wl-parcel__stop--done', index === doneCount && 'wl-parcel__stop--next')}>
              <span className='wl-parcel__marker'>{isDone && <Icon iconName='CheckMark' />}</span>
              <div>
                <strong>{stop.name}</strong><span className='wl-hidden'>{isDone ? ', done' : ', not done'}</span>
                <p className='wl-muted'>{stop.place}</p>
              </div>
              <span className='wl-parcel__time'>{isDone ? stop.time : `about ${stop.time.slice(4)}`}</span>
            </li>
          );
        })}
      </ol>
      <footer className='wl-footer'>
        <Tag tone={status.tone}>{status.text}</Tag>
        <span className='wl-muted' aria-live='polite'>{isRefreshing ? 'Updating…' : `Updated ${updatedAt}`}</span>
      </footer>
    </Card>
  );
};
