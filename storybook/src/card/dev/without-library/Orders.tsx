import React, { useMemo, useState } from 'react';
import { Icon } from '@fluentui/react';
import { Card } from './shared/Card';
import { Button, Tick } from './shared/controls';
import type { Tone } from './shared/controls';
import { useRecords } from './shared/useRecords';
import './styles/orders.css';

type Status = 'New' | 'Packing' | 'Shipped' | 'Returned';

interface Order {
  id: string;
  customer: string;
  status: Status;
  pieces: number;
}

const ORDERS: Order[] = [
  { id: '1041', customer: 'Kavárna Mlýn', status: 'New', pieces: 24 },
  { id: '1042', customer: 'Studio Oříšek', status: 'Packing', pieces: 6 },
  { id: '1043', customer: 'Hotel Jizera', status: 'Shipped', pieces: 120 },
  { id: '1044', customer: 'Čajovna U Lípy', status: 'New', pieces: 18 },
  { id: '1045', customer: 'Bistro Racek', status: 'Returned', pieces: 3 },
  { id: '1046', customer: 'Školka Duha', status: 'Packing', pieces: 45 },
  { id: '1047', customer: 'Penzion Smrk', status: 'Shipped', pieces: 32 },
  { id: '1048', customer: 'Galerie Sever', status: 'New', pieces: 9 },
  { id: '1049', customer: 'Pekárna Zrno', status: 'Shipped', pieces: 60 },
  { id: '1050', customer: 'Dílna Dub', status: 'Packing', pieces: 14 },
];

const STATUS_ORDER: Status[] = ['New', 'Packing', 'Shipped', 'Returned'];
const TONES: Record<Status, Tone> = { New: 'info', Packing: 'warn', Shipped: 'good', Returned: 'bad' };

type Column = 'customer' | 'status' | 'pieces';

const COLUMNS: Array<{ key: Column; text: string }> = [
  { key: 'customer', text: 'Customer' },
  { key: 'status', text: 'Status' },
  { key: 'pieces', text: 'Pieces' },
];

const COMPARE: Record<Column, (a: Order, b: Order) => number> = {
  customer: (a, b) => a.customer.localeCompare(b.customer, 'cs'),
  status: (a, b) => STATUS_ORDER.indexOf(a.status) - STATUS_ORDER.indexOf(b.status),
  pieces: (a, b) => a.pieces - b.pieces,
};

const fold = (text: string) => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

const SKELETON_ROWS = Array.from({ length: 7 }, (_, index) => index);

export const Orders = () => {
  const { records, reload } = useRecords(ORDERS);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<{ column: Column; isDescending: boolean }>();
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set());
  const [printedCount, setPrintedCount] = useState(0);

  const rows = useMemo(() => {
    const text = fold(query.trim());
    const found = (records ?? []).filter(order => fold(`${order.customer} ${order.status}`).includes(text));
    return sort ? found.sort((a, b) => COMPARE[sort.column](a, b) * (sort.isDescending ? -1 : 1)) : found;
  }, [records, query, sort]);

  const selectedRowCount = rows.filter(order => selected.has(order.id)).length;
  const isAllSelected = rows.length > 0 && selectedRowCount === rows.length;

  const select = (ids: string[], isSelected: boolean) => {
    setPrintedCount(0);
    setSelected(current => {
      const next = new Set(current);
      ids.forEach(id => isSelected ? next.add(id) : next.delete(id));
      return next;
    });
  };

  const onSort = (column: Column) => setSort(current => ({ column, isDescending: current?.column === column && !current.isDescending }));

  const onRefresh = () => {
    setSelected(new Set());
    setPrintedCount(0);
    reload();
  };

  const onPrint = () => {
    setPrintedCount(selected.size);
    setSelected(new Set());
  };

  const getSortDirection = (column: Column) => sort?.column !== column ? 'none' : sort.isDescending ? 'descending' : 'ascending';

  const getNote = () => {
    if (printedCount) {
      return `${printedCount} ${printedCount === 1 ? 'label' : 'labels'} sent to the printer`;
    }
    return selected.size ? `${selected.size} selected` : 'Select orders to print';
  };

  return (
    <Card label='Orders' className='wl-orders' height={440}>
      <header className='wl-orders__header'>
        <h3 className='wl-title'>Orders</h3>
        <div className='wl-orders__search'>
          <Icon iconName='Search' />
          <input className='wl-input' aria-label='Search orders' placeholder='Search' value={query} onChange={event => setQuery(event.target.value)} />
          {query && <Button kind='quiet' icon='Cancel' aria-label='Clear search' onClick={() => setQuery('')} />}
        </div>
        <Button icon='Refresh' aria-label='Refresh orders' disabled={!records} onClick={onRefresh} />
      </header>
      <div className='wl-orders__scroll' aria-busy={!records}>
        <table>
          <thead>
            <tr>
              <th className='wl-orders__tick'><Tick label='Select all orders' checked={isAllSelected} mixed={selectedRowCount > 0 && !isAllSelected} disabled={!rows.length} onChange={() => select(rows.map(order => order.id), !isAllSelected)} /></th>
              {COLUMNS.map(({ key, text }) => (
                <th key={key} className={`wl-orders__${key}`} aria-sort={getSortDirection(key)}>
                  <button type='button' onClick={() => onSort(key)}>{text}{sort?.column === key && <Icon iconName={sort.isDescending ? 'SortDown' : 'SortUp'} />}</button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {records ? rows.map(order => {
              const isSelected = selected.has(order.id);
              return (
                <tr key={order.id} className={isSelected ? 'wl-orders__row--selected' : undefined} onClick={() => select([order.id], !isSelected)}>
                  <td className='wl-orders__tick' onClick={event => event.stopPropagation()}><Tick label={`Select ${order.customer}`} checked={isSelected} onChange={() => select([order.id], !isSelected)} /></td>
                  <td>{order.customer}</td>
                  <td><span className={`wl-orders__state wl-tone--${TONES[order.status]}`}>{order.status}</span></td>
                  <td className='wl-orders__pieces'>{order.pieces}</td>
                </tr>
              );
            }) : SKELETON_ROWS.map(row => (
              <tr key={row}><td colSpan={4}><div className='wl-orders__skeleton wl-shimmer' style={{ width: `${92 - (row % 3) * 14}%` }} /></td></tr>
            ))}
          </tbody>
        </table>
        {!records && <span className='wl-hidden' role='status'>Loading orders</span>}
        {records && !rows.length && (
          <div className='wl-orders__empty' role='status'>
            <Icon iconName='Search' />
            <strong>No orders found</strong>
            <p className='wl-muted'>Nothing matches “{query.trim()}”.</p>
            <Button onClick={() => setQuery('')}>Clear search</Button>
          </div>
        )}
      </div>
      <footer className='wl-footer'>
        <span className='wl-muted' aria-live='polite'>{getNote()}</span>
        <Button kind='primary' icon='Print' disabled={!selected.size} onClick={onPrint}>Print labels</Button>
      </footer>
    </Card>
  );
};
