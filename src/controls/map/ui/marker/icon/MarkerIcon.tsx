import { useMemo } from "react";
import { Icon } from "@fluentui/react";
import { getClassNames } from "@core";
import { useTheme } from "@theme";
import { getMarkerIconStyles } from "./styles";

export interface IMarkerIconProps {
    /** A Fluent icon's name. */
    iconName: string;
    className?: string;
}

/** An icon in place of the pin, its bottom centre on the position. */
export const MarkerIcon = (props: IMarkerIconProps) => {
    const theme = useTheme();
    const styles = useMemo(() => getMarkerIconStyles(theme), [theme]);
    return <Icon iconName={props.iconName} className={getClassNames([styles.icon, props.className])} />;
};
