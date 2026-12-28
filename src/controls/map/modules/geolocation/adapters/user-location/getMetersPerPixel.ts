const EQUATOR_METERS = 40075016.686;
//Leaflet and Google Maps both fit the world into one tile of this size at zoom 0
const WORLD_PIXELS = 256;

/** How many metres a pixel of a Web Mercator map covers. */
export const getMetersPerPixel = (latitude: number, zoom: number): number => {
    return EQUATOR_METERS * Math.cos(latitude * Math.PI / 180) / (WORLD_PIXELS * 2 ** zoom);
};
