import { useMemo } from "react";
import { getClassNames } from "@core";
import { IThemeColors, ThemeContext, useTheme, useThemeBuilder } from "@theme";
import { IMarkerComponents, MarkerComponents } from "./components";
import { getMarkerStyles } from "./styles";
import { MarkerIcon } from "./icon";
import { MarkerImage } from "./image";
import { Pin } from "./pin";

export interface IMarkerProps {
    /** Fills with `background`, the app's primary by default; `primary` draws the border and dot. */
    colors?: Partial<IThemeColors>;
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<IMarkerComponents>;
}

const MarkerRoot = (props: IMarkerProps) => {
    const components = { ...MarkerComponents, ...props.components };
    const styles = useMemo(() => getMarkerStyles(), []);
    const { palette } = useTheme();
    const theme = useThemeBuilder({ colors: { ...props.colors, background: props.colors?.background ?? palette.themePrimary } });

    return components.onRender({
        className: getClassNames([styles.container, props.className]),
        children: <ThemeContext theme={theme}>
            <Pin components={components.pin} />
        </ThemeContext>,
    });
};

/** One pin, a teardrop whose tip is at the bottom centre of its box, in a theme of its own. */
export const Marker = Object.assign(MarkerRoot, {
    /** An icon in place of the pin. */
    Icon: MarkerIcon,
    /** An image in place of the pin. */
    Image: MarkerImage,
});
