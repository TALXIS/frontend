import type * as GeolocationNamespaceModule from './namespace';

export * from './createGeolocationModule';
export * from './labels';
/** What the geolocation module draws, as adapters and as plain UI. */
export type IGeolocationNamespace = typeof GeolocationNamespaceModule;
export type { IGeolocationUi } from './ui';
export type { IGeolocation, IGeolocationComponents, IGeolocationEvents, IGeolocationParameters, IUserLocation } from './Geolocation';
