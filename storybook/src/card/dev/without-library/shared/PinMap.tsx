import React, { useEffect, useMemo, useRef } from 'react';
import { divIcon, latLngBounds } from 'leaflet';
import type { DivIcon, FitBoundsOptions, LatLngBounds, LatLngTuple } from 'leaflet';
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import '../styles/map.css';

export interface Pin {
  id: string;
  name: string;
  position: LatLngTuple;
  tone: 'open' | 'soon' | 'city';
  text?: string;
}

const GLYPHS: Record<Pin['tone'], string> = {
  open: `<path d='m10.5 15.5 3 3 6-6.5' class='wl-pin__stroke'/>`,
  soon: `<path d='M15 10v5.5l3.5 2' class='wl-pin__stroke'/>`,
  city: '',
};

const getFit = (topInset: number): FitBoundsOptions => ({ paddingTopLeft: [30, 46 + topInset], paddingBottomRight: [30, 24], maxZoom: 14 });
const FOCUS_ZOOM = 11;

const icons = new Map<string, DivIcon>();

//cached because a new icon object makes Leaflet rebuild the marker's element
const getIcon = (pin: Pin, isSelected: boolean) => {
  const key = `${pin.tone}|${pin.text ?? ''}|${isSelected}`;
  const cached = icons.get(key);
  if (cached) {
    return cached;
  }
  const icon = divIcon({
    className: `wl-pin wl-pin--${pin.tone}${isSelected ? ' wl-pin--selected' : ''}`,
    iconSize: [30, 40],
    iconAnchor: [15, 39],
    popupAnchor: [0, -36],
    html: `<svg viewBox='0 0 30 40' aria-hidden='true'>
      <path class='wl-pin__body' d='M15 39C15 39 28 24.500 28 15A13 13 0 0 0 2 15C2 24.500 15 39 15 39Z'/>
      ${GLYPHS[pin.tone]}${pin.text ? `<text x='15' y='20' text-anchor='middle'>${pin.text}</text>` : ''}
    </svg>`,
  });
  icons.set(key, icon);
  return icon;
};

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

interface ViewProps {
  bounds: LatLngBounds;
  focus?: LatLngTuple;
  moveCount: number;
  topInset: number;
}

const View = ({ bounds, focus, moveCount, topInset }: ViewProps) => {
  const map = useMap();
  const keepsView = useRef(false);
  const isFirstRun = useRef(true);

  useEffect(() => {
    const container = map.getContainer();
    const onTouched = () => {
      keepsView.current = true;
    };
    const observer = new ResizeObserver(() => {
      map.invalidateSize({ animate: false });
      if (!keepsView.current) {
        map.fitBounds(bounds, { ...getFit(topInset), animate: false });
      }
    });
    container.addEventListener('pointerdown', onTouched);
    container.addEventListener('keydown', onTouched);
    observer.observe(container);
    return () => {
      container.removeEventListener('pointerdown', onTouched);
      container.removeEventListener('keydown', onTouched);
      observer.disconnect();
    };
  }, [map, bounds, topInset]);

  useEffect(() => {
    if (isFirstRun.current) {
      isFirstRun.current = false;
      return;
    }
    const animate = !prefersReducedMotion();
    keepsView.current = !!focus;
    if (focus) {
      map.flyTo(focus, FOCUS_ZOOM, { animate, duration: 1 });
      return;
    }
    map.closePopup();
    map.flyToBounds(bounds, { ...getFit(topInset), animate, duration: 0.8 });
  }, [map, bounds, focus, moveCount, topInset]);

  return null;
};

interface PinMapProps {
  label: string;
  pins: readonly Pin[];
  selectedId?: string;
  /** Raise it to move to the selected pin again, or to all pins without one. */
  moveCount?: number;
  /** Height at the top that `children` cover, kept free of pins. */
  topInset?: number;
  onPinClick?: (id: string) => void;
  renderPopup?: (id: string) => React.ReactNode;
  children?: React.ReactNode;
}

export const PinMap = ({ label, pins, selectedId, moveCount = 0, topInset = 0, onPinClick, renderPopup, children }: PinMapProps) => {
  const bounds = useMemo(() => latLngBounds(pins.map(pin => pin.position)), [pins]);
  const focus = pins.find(pin => pin.id === selectedId)?.position;
  return (
    <div className='wl-map' role='region' aria-label={label}>
      <MapContainer bounds={bounds} boundsOptions={getFit(topInset)} zoomSnap={0.5} scrollWheelZoom={false} className='wl-map__canvas'>
        <TileLayer
          url='https://tile.openstreetmap.org/{z}/{x}/{y}.png'
          maxZoom={19}
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        />
        <View bounds={bounds} focus={focus} moveCount={moveCount} topInset={topInset} />
        {pins.map(pin => (
          <Marker
            key={pin.id}
            position={pin.position}
            title={pin.name}
            icon={getIcon(pin, pin.id === selectedId)}
            eventHandlers={{ click: () => onPinClick?.(pin.id) }}
          >
            {renderPopup && (
              <Popup minWidth={176} maxWidth={208} autoPanPaddingTopLeft={[10, 48]} autoPanPaddingBottomRight={[10, 10]}>{renderPopup(pin.id)}</Popup>
            )}
          </Marker>
        ))}
      </MapContainer>
      {children}
    </div>
  );
};

export const MapPlaceholder = ({ text }: { text: string }) => (
  <div className='wl-map wl-map--loading wl-shimmer' role='status'>{text}</div>
);
