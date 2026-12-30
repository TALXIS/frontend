import { Fragment, useMemo } from "react";
import { Flex } from "../../layout";
import { INotificationCardComponents, NotificationCardComponents } from "./components";
import { getNotificationCardStyles } from "./styles";

export interface INotificationCardAction {
    key: string;
    text: string;
    iconName?: string;
    onClick: () => void;
}

export interface INotificationCardProps {
    title?: string;
    message?: string;
    actions?: INotificationCardAction[];
    components?: Partial<INotificationCardComponents>;
}

/** A notification read in full: its title, its message and what can be done about it. */
export const NotificationCardRoot = (props: INotificationCardProps) => {
    const { title, message, actions = [] } = props;
    const components = { ...NotificationCardComponents, ...props.components };
    const styles = useMemo(() => getNotificationCardStyles(), []);
    //more than two read better as links than as a row of buttons
    const asLinks = actions.length > 2;

    const renderAction = (action: INotificationCardAction, index: number) => <Fragment key={action.key}>
        {components.onRenderAction({
            className: asLinks ? styles.link : undefined,
            text: action.text,
            iconName: action.iconName,
            isPrimary: !asLinks && index === 0,
            appearance: asLinks ? 'link' : 'button',
            onExecute: action.onClick,
        })}
    </Fragment>;

    const actionsLayout = asLinks ? { wrap: true, gap: '4px 12px' } : { justify: 'end' as const, gap: 8 };

    return <Flex.Column gap={8} components={{ onRender: components.onRender }}>
        {title && components.onRenderTitle({ className: styles.title, text: title, hasMessage: !!message })}
        {message && components.onRenderMessage({ text: message })}
        {actions.length > 0 && <Flex.Row {...actionsLayout} className={styles.actions} components={{ onRender: components.onRenderActions }}>{actions.map(renderAction)}</Flex.Row>}
    </Flex.Column>;
};
