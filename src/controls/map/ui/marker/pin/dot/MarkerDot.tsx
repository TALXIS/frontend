import { useMemo } from "react";
import { useTheme } from "@theme";
import { IMarkerDotComponents, MarkerDotComponents } from "./components";
import { getMarkerDotStyles } from "./styles";

export interface IMarkerDotProps {
    /** Replacements for its slots. */
    components?: Partial<IMarkerDotComponents>;
}

/** The centre of the pin, in the theme's primary colour. */
export const MarkerDot = (props: IMarkerDotProps) => {
    const components = { ...MarkerDotComponents, ...props.components };
    const theme = useTheme();
    const styles = useMemo(() => getMarkerDotStyles(theme), [theme]);
    return components.onRender({ className: styles.dot });
};
