import { useMemo } from "react";
import { getClassNames } from "@core";
import { IThemeColors, ThemeContext, useTheme, useThemeBuilder } from "@theme";
import { IPointComponents, PointComponents } from "./components";
import { getPointStyles } from "./styles";
import { PointIcon } from "./icon";
import { PointImage } from "./image";
import { Pin } from "./pin";

export interface IPointProps {
    /** Fills with `background`, the app's primary by default; `primary` draws the border and dot. */
    colors?: Partial<IThemeColors>;
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<IPointComponents>;
}

const PointRoot = (props: IPointProps) => {
    const components = { ...PointComponents, ...props.components };
    const styles = useMemo(() => getPointStyles(), []);
    const { palette } = useTheme();
    const theme = useThemeBuilder({ colors: { ...props.colors, background: props.colors?.background ?? palette.themePrimary } });

    return components.onRender({
        className: getClassNames([styles.container, props.className]),
        children: <ThemeContext theme={theme}>
            <Pin components={components.pin} />
        </ThemeContext>,
    });
};

/** A point as a pin, a teardrop whose tip is at the bottom centre of its box, in a theme of its own. */
export const Point = Object.assign(PointRoot, {
    /** An icon in place of the pin. */
    Icon: PointIcon,
    /** An image in place of the pin. */
    Image: PointImage,
});
