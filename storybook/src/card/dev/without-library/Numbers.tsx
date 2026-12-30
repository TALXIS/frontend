import React, { useState } from 'react';
import { Frame, Surface } from './shared/Card';
import { Tag } from './shared/controls';
import type { Tone } from './shared/controls';
import { cx } from './shared/cx';
import './styles/numbers.css';

const FIRST_WEEK = 41;
const REVENUE = [92, 98, 95, 104, 110, 107, 115, 121, 118, 126, 131, 138];
const ORDERS = [61, 64, 58, 70, 73, 69, 77, 82, 79, 84, 88, 91];
const RETURNS = [4.1, 3.9, 4.2, 3.8, 3.6, 3.7, 3.4, 3.3, 3.5, 3.1, 3, 2.9];

const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);

interface ChartProps {
  values: number[];
  active?: number;
}

const LineChart = ({ values, active }: ChartProps) => {
  const low = Math.min(...values);
  const range = Math.max(...values) - low;
  const points = values.map((value, index) => ({ x: (index / (values.length - 1)) * 100, y: 86 - ((value - low) / range) * 72 }));
  const line = points.map(({ x, y }, index) => `${index ? 'L' : 'M'}${x.toFixed(2)} ${y.toFixed(2)}`).join('');
  const point = active === undefined ? undefined : points[active];
  return (
    <>
      <svg viewBox='0 0 100 100' preserveAspectRatio='none' aria-hidden>
        <path className='wl-chart__area' d={`${line}V100H0Z`} />
        <path className='wl-chart__line' d={line} vectorEffect='non-scaling-stroke' />
      </svg>
      {point && <><span className='wl-chart__rule' style={{ left: `${point.x}%` }} /><span className='wl-chart__dot' style={{ left: `${point.x}%`, top: `${point.y}%` }} /></>}
    </>
  );
};

const BarChart = ({ values, active }: ChartProps) => {
  const high = Math.max(...values);
  return (
    <div className='wl-chart__bars'>
      {values.map((value, index) => <span key={index} className={cx(active !== undefined && active !== index && 'wl-chart__bar--dimmed')} style={{ height: `${(value / high) * 92}%` }} />)}
    </div>
  );
};

interface NumberCardProps {
  title: string;
  value: string;
  caption: string;
  change: string;
  tone: Tone;
  values: number[];
  kind: 'line' | 'bars';
  formatWeek: (value: number) => string;
}

const NumberCard = ({ title, value, caption, change, tone, values, kind, formatWeek }: NumberCardProps) => {
  const [active, setActive] = useState<number>();

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const { left, width } = event.currentTarget.getBoundingClientRect();
    const ratio = (event.clientX - left) / width;
    const index = kind === 'bars' ? Math.floor(ratio * values.length) : Math.round(ratio * (values.length - 1));
    setActive(Math.min(values.length - 1, Math.max(0, index)));
  };

  const Chart = kind === 'bars' ? BarChart : LineChart;
  return (
    <Surface label={title} className={`wl-number wl-number--${title.toLowerCase()}`}>
      <div className='wl-number__text'>
        <div className='wl-row wl-row--center'><h3 className='wl-number__title'>{title}</h3><Tag tone={tone}>{change}</Tag></div>
        <div className='wl-number__value'>{value}</div>
        <p className='wl-muted'>{active === undefined ? caption : `Week ${FIRST_WEEK + active}: ${formatWeek(values[active])}`}</p>
      </div>
      <div
        className='wl-chart'
        role='img'
        aria-label={`${title} by week from week ${FIRST_WEEK}: ${values.map(formatWeek).join(', ')}`}
        onPointerMove={onPointerMove}
        onPointerLeave={() => setActive(undefined)}
      >
        <Chart values={values} active={active} />
      </div>
    </Surface>
  );
};

export const Numbers = () => (
  <Frame>
    <div className='wl-numbers'>
      <NumberCard title='Revenue' value={`${(sum(REVENUE) / 1000).toFixed(2)}M Kč`} caption='Last 12 weeks' change='+12.4%' tone='good' values={REVENUE} kind='line' formatWeek={value => `${value}k Kč`} />
      <NumberCard title='Orders' value={String(sum(ORDERS))} caption='Last 12 weeks' change='+8.1%' tone='good' values={ORDERS} kind='bars' formatWeek={value => `${value} orders`} />
      <NumberCard title='Returns' value={`${(sum(RETURNS) / RETURNS.length).toFixed(1)}%`} caption='Weekly average' change='−0.7 pt' tone='good' values={RETURNS} kind='line' formatWeek={value => `${value.toFixed(1)}%`} />
    </div>
  </Frame>
);
