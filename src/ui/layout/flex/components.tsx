/** What the box of a `Flex` block is handed. */
export interface IFlexRenderProps extends React.HTMLAttributes<HTMLDivElement>, React.RefAttributes<HTMLDivElement> { }

/** The replaceable pieces of a `Flex` block. */
export interface IFlexComponents {
    /** You MUST spread the props onto the box: they carry its layout, its `ref` and what the block was given. */
    onRender: (props: IFlexRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IFlexComponents}. */
export const FlexComponents: IFlexComponents = {
    onRender: props => <div {...props} />,
};
