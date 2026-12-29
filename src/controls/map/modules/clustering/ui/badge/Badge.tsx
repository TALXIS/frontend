import { css } from "@fluentui/react";
import { useMemo } from "react";
import { useTheme } from "@theme";
import { BadgeComponents, IBadgeComponents } from "./components";
import type { IPoint } from "../../../../interfaces";
import { getBadgeStyles } from "./styles";

export interface IBadgeProps {
    /** How many records the badge stands for; more of them make it larger. */
    count: number;
    /** What a screen reader says, such as "12 records". */
    label: string;
    /** The points it stands for. */
    points: IPoint[];
    onClick?: () => void;
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<IBadgeComponents>;
}

/** The round badge that stands for points drawn as one. */
export const Badge = (props: IBadgeProps) => {
    const components = { ...BadgeComponents, ...props.components };
    const { count, label, points, onClick } = props;
    const theme = useTheme();
    const styles = useMemo(() => getBadgeStyles(theme, count), [theme, count]);
    return components.onRender({ className: css(styles.badge, props.className), count, label, points, onClick });
};
