import { mergeStyleSets } from "@fluentui/react";

export const getNotificationCardStyles = () => mergeStyleSets({
    title: {
        fontWeight: 600,
    },
    actions: {
        marginTop: 8,
    },
    link: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 4,
    },
});
