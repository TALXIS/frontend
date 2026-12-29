import { useMemo } from "react";
import { Icon } from "@fluentui/react";
import { getClassNames } from "@core";
import { useTheme } from "@theme";
import { getPointIconStyles } from "./styles";

export interface IPointIconProps {
    /** A Fluent icon's name. */
    iconName: string;
    className?: string;
}

/** An icon in place of the pin, its bottom centre on the position. */
export const PointIcon = (props: IPointIconProps) => {
    const theme = useTheme();
    const styles = useMemo(() => getPointIconStyles(theme), [theme]);
    return <Icon iconName={props.iconName} className={getClassNames([styles.icon, props.className])} />;
};
