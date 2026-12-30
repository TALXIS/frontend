/** The replaceable pieces of the card image. */
export interface ICardImageComponents {
    /** The picture. */
    onRender: (props: React.ImgHTMLAttributes<HTMLImageElement>) => JSX.Element | null;
}

/** The defaults for {@link ICardImageComponents}. */
export const CardImageComponents: ICardImageComponents = {
    onRender: props => <img {...props} />,
};
