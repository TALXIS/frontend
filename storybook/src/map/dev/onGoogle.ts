/** Swapped in a Leaflet example's file to draw it with Google Maps. */
export const ON_GOOGLE: Record<string, string> = {
    'const GridExample = () =>': 'const GridExample = (props: { apiKey: string }) =>',
    '<Map.Leaflet.Root': '<Map.GoogleMaps.Root apiKey={props.apiKey}',
    '</Map.Leaflet.Root>': '</Map.GoogleMaps.Root>',
}
