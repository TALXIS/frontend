/** The replaceable pieces of one record in a cluster's popup. */
export interface IPopupItemComponents {
    /** The box around the record's card. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The defaults for {@link IPopupItemComponents}. */
export const PopupItemComponents: IPopupItemComponents = {
    onRender: props => <div {...props} />,
};
