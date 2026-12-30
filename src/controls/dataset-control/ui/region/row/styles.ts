import { mergeStyleSets } from "@fluentui/react";
import { HEADER_PART_HEIGHT } from "../../layout";

export const getRegionRowStyles = () => mergeStyleSets({
    regionRow: {
        minHeight: HEADER_PART_HEIGHT,
    },
});
