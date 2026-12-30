import React, { useState } from 'react';
import { Card } from './shared/Card';
import './styles/weather.css';

type Sky = 'night' | 'sun' | 'partly' | 'cloud' | 'snow' | 'rain';

const CLOUD = 'M13 37a8 8 0 0 1 .8-16A12 12 0 0 1 37 23.500a7 7 0 0 1-1.500 13.500Z';
const DROPS = 'M17 40.500l-1.500 4M25 40.500l-1.500 4M33 40.500l-1.500 4';

const SkyIcon = ({ sky }: { sky: Sky }) => (
  <svg viewBox='0 0 48 48' aria-hidden>
    {sky === 'night' && <><path d='M30 6a18 18 0 1 0 12 25A15 15 0 0 1 30 6Z' fill='#ffe2a0' /><path d='m38 9 1.300 3.700L43 14l-3.700 1.300L38 19l-1.300-3.700L33 14l3.700-1.300Z' fill='#fff' /></>}
    {sky === 'sun' && <><circle cx='24' cy='24' r='9' fill='#ffc861' /><path d='M24 5v5M24 38v5M5 24h5M38 24h5M10.500 10.500l3.600 3.600M33.900 33.900l3.600 3.600M37.500 10.500l-3.600 3.600M14.100 33.900l-3.600 3.600' stroke='#ffc861' strokeWidth='3' strokeLinecap='round' /></>}
    {sky === 'partly' && <circle cx='33' cy='17' r='9' fill='#ffc861' />}
    {sky !== 'night' && sky !== 'sun' && <path d={CLOUD} fill={sky === 'partly' ? '#eef3ff' : '#b9c7e6'} />}
    {sky === 'rain' && <path d={DROPS} stroke='#74b9ff' strokeWidth='2.500' strokeLinecap='round' />}
    {sky === 'snow' && <g fill='#fff'><circle cx='16' cy='42' r='2' /><circle cx='24' cy='45' r='2' /><circle cx='32' cy='42' r='2' /></g>}
  </svg>
);

const DAYS: Array<{ day: string; sky: Sky; text: string; high: number; low: number }> = [
  { day: 'Thu', sky: 'sun', text: 'Sunny', high: 2, low: -6 },
  { day: 'Fri', sky: 'partly', text: 'Partly cloudy', high: 3, low: -4 },
  { day: 'Sat', sky: 'snow', text: 'Snow', high: 0, low: -3 },
  { day: 'Sun', sky: 'cloud', text: 'Cloudy', high: 1, low: -2 },
  { day: 'Mon', sky: 'rain', text: 'Rain', high: 5, low: 1 },
];

const UNITS = ['C', 'F'] as const;

export const Weather = () => {
  const [unit, setUnit] = useState<typeof UNITS[number]>('C');
  const format = (celsius: number) => `${Math.round(unit === 'C' ? celsius : celsius * 1.8 + 32)}°`.replace('-', '−');
  return (
    <Card label='Weather in Liberec' scheme='dark' className='wl-weather'>
      <header className='wl-row'>
        <div>
          <h3 className='wl-title'>Liberec</h3>
          <p className='wl-weather__time'>Wednesday, 21:40</p>
        </div>
        <div className='wl-weather__units' role='group' aria-label='Temperature unit'>
          {UNITS.map(option => <button key={option} type='button' aria-pressed={unit === option} aria-label={option === 'C' ? 'Celsius' : 'Fahrenheit'} onClick={() => setUnit(option)}>°{option}</button>)}
        </div>
      </header>
      <div className='wl-weather__now'>
        <div>
          <div className='wl-weather__temperature'>{format(-4)}</div>
          <p>Clear and still, hard frost by morning</p>
        </div>
        <SkyIcon sky='night' />
      </div>
      <ul className='wl-weather__days'>
        {DAYS.map(({ day, sky, text, high, low }) => (
          <li key={day}>
            <span>{day}</span>
            <SkyIcon sky={sky} />
            <span className='wl-hidden'>{text}, high</span>
            <strong>{format(high)}</strong>
            <span className='wl-hidden'>low</span>
            <span className='wl-weather__low'>{format(low)}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
};
