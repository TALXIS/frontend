import React from 'react';
import { Icon } from '@fluentui/react';
import { Frame } from './shared/Card';
import './styles/boarding-pass.css';

const DETAILS = [['Date', '14 Jan'], ['Boarding', '09:05'], ['Gate', 'B7'], ['Seat', '14A'], ['Group', '2']];
const TICKET = 'NV0418-14A-7731906';

const toBars = (text: string) => {
  const bars: Array<{ x: number; width: number }> = [];
  let x = 0;
  for (const character of `*${text}*`) {
    const code = character.charCodeAt(0);
    for (let bit = 0; bit < 4; bit++) {
      const width = 1 + ((code >> (bit * 2)) & 1) + ((code >> bit) & 1);
      bars.push({ x, width });
      x += width + 1 + ((code >> (bit + 1)) & 1);
    }
  }
  return { bars, width: x };
};

const BARCODE = toBars(TICKET);

export const BoardingPass = () => (
  <Frame>
    <article className='wl-pass' aria-label='Boarding pass from Prague to Oslo'>
      <div className='wl-pass__main'>
        <header className='wl-pass__header'>
          <strong><Icon iconName='AirplaneSolid' /> Nordvind Air</strong>
          <span>NV 418</span>
        </header>
        <div className='wl-pass__route'>
          <div><span>Prague</span><strong>PRG</strong><span>09:40</span></div>
          <div className='wl-pass__flight'><Icon iconName='Airplane' /><span>2 h 05 min</span></div>
          <div><span>Oslo</span><strong>OSL</strong><span>11:45</span></div>
        </div>
        <dl className='wl-pass__details'>
          <div className='wl-pass__passenger'><dt>Passenger</dt><dd>Jakub Novotný</dd></div>
          {DETAILS.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
      </div>
      <div className='wl-pass__stub'>
        <div className='wl-pass__barcode'>
          <svg viewBox={`0 0 ${BARCODE.width} 10`} preserveAspectRatio='none' shapeRendering='crispEdges' role='img' aria-label={`Barcode ${TICKET}`}>
            {BARCODE.bars.map(bar => <rect key={bar.x} x={bar.x} width={bar.width} height='10' />)}
          </svg>
          <span>{TICKET}</span>
        </div>
      </div>
    </article>
  </Frame>
);
