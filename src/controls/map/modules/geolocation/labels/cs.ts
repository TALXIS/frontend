import { translateLabels } from "@labels";
import { GEOLOCATION_LABELS } from "./en";

export const GEOLOCATION_LABELS_CS = translateLabels(GEOLOCATION_LABELS, {
    'geolocation.goToMyLocation': 'Přejít na moji polohu',
    'geolocation.locateFailed': 'Vaši polohu se nepodařilo zjistit.',
});
