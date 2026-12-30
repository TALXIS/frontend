import { useMemo } from "react";
import { getClassNames } from "@core";
import { useTheme } from "@theme";
import { ICardImageComponents, CardImageComponents } from "./components";
import { getCardImageStyles } from "./styles";

export interface ICardImageProps {
    src: string;
    /** What the picture shows, for a screen reader; empty when it only decorates. */
    alt: string;
    /** Such as `200px`; left out, the picture keeps its own shape. */
    height?: string;
    /** With a `height`, whether the picture is cropped to it (`cover`, the default) or shown whole. */
    fit?: 'cover' | 'contain';
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<ICardImageComponents>;
}

/** A picture as wide as the card's body, or edge to edge directly in the card. */
export const CardImage = (props: ICardImageProps) => {
    const { src, alt, height, fit = 'cover' } = props;
    const components = { ...CardImageComponents, ...props.components };
    const theme = useTheme();
    const styles = useMemo(() => getCardImageStyles(theme, height, fit), [theme, height, fit]);
    return components.onRender({ src, alt, className: getClassNames([styles.cardImage, props.className]) });
};
