import React, { useMemo } from 'react';
import { initializeIcons, ITheme } from '@fluentui/react';
import { getClassNames, IStateStore, StateProvider } from '@core';
import { ILabelsProviderSource, LabelsProvider } from '@labels';
import { IPcfContextProviderProps, PcfContextProvider } from '@pcf';
import { AppThemeProvider } from '@theme';
import { Flex } from '@ui/layout';
import { getAppStyles } from './styles';

export interface IAppProps {
    /** The culture of the context, English when left out. */
    userSettings?: IPcfContextProviderProps['userSettings'];
    /** A fresh in-memory store when left out. */
    stateStore?: IStateStore;
    /** The strings, as labels to merge or a service shared with the host. */
    labels?: ILabelsProviderSource;
    /** The application's theme, which dialogs, menus and other surfaces are drawn in. */
    appTheme?: ITheme;
    /** Added to the box painted in the application's theme. */
    className?: string;
    /** For an app that is a part of a page, such as `400px`, `100%` or `auto`; left out, it covers the browser window. */
    height?: string;
    /** Stacked in a column; what does not fit scrolls. */
    children?: React.ReactNode;
}

const NO_LABELS: ILabelsProviderSource = { labels: {} };
let areIconsInitialized = false;

/** Registers Fluent's icons once per page. */
export const initializeAppIcons = (): void => {
    if (!areIconsInitialized) {
        initializeIcons();
        areIconsInitialized = true;
    }
};

/** Gives a tree the PCF context, state store, theme and strings every control needs. */
export const App = (props: IAppProps) => {
    initializeAppIcons();
    const styles = useMemo(() => getAppStyles(props.height), [props.height]);
    return <PcfContextProvider userSettings={props.userSettings}>
        <StateProvider store={props.stateStore}>
            <Flex.Root height={props.height} className={getClassNames([styles.app, props.className])} components={{ onRender: boxProps => <AppThemeProvider {...boxProps} theme={props.appTheme} /> }}>
                <LabelsProvider {...props.labels ?? NO_LABELS}>{props.children}</LabelsProvider>
            </Flex.Root>
        </StateProvider>
    </PcfContextProvider>;
};
