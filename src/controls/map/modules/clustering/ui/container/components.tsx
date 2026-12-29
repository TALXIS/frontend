/** What the box around a badge is handed. */
export interface IContainerRenderProps {
    className: string;
    /** Goes on the box, or the popup has nothing to point at. */
    rootRef?: React.Ref<HTMLDivElement>;
    /** The badge. */
    children?: React.ReactNode;
}

/** The replaceable pieces of the box around a badge. */
export interface IContainerComponents {
    /** The box, centred on the cluster. */
    onRender: (props: IContainerRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IContainerComponents}. */
export const ContainerComponents: IContainerComponents = {
    onRender: ({ rootRef, ...props }) => <div ref={rootRef} {...props} />,
};
