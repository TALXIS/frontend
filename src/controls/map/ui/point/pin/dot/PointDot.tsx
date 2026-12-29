import { useMemo } from "react";
import { useTheme } from "@theme";
import { IPointDotComponents, PointDotComponents } from "./components";
import { getPointDotStyles } from "./styles";

export interface IPointDotProps {
    /** Replacements for its slots. */
    components?: Partial<IPointDotComponents>;
}

/** The centre of the pin, in the theme's primary colour. */
export const PointDot = (props: IPointDotProps) => {
    const components = { ...PointDotComponents, ...props.components };
    const theme = useTheme();
    const styles = useMemo(() => getPointDotStyles(theme), [theme]);
    return components.onRender({ className: styles.dot });
};
