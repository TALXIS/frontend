import { mergeStyleSets } from "@fluentui/react"
import { getFlexStyles } from "@ui/layout"

/** How far the list of errors grows before it scrolls. */
const MAX_LIST_HEIGHT = 220;

export const getErrorCalloutStyles = () => {
    return mergeStyleSets({
        errorCallout: {
            '.ms-Callout-main': {
                ...getFlexStyles({ direction: 'column', gap: 12, padding: 16 }),
                width: 340,
                maxWidth: '90vw',
            },
        },
        errors: {
            maxHeight: MAX_LIST_HEIGHT,
        },
    })
}
