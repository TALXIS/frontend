import { useEffect, useRef } from "react";
import { FitRow } from "@ui";
import { useLatest, useProvideService } from "@core";
import { IRibbonProps as ISharedRibbonProps, IRibbon, Ribbon as SharedRibbon } from "@controls/ribbon";
import { useDatasetControl, useDataProviderEvents } from "../root";
import type { IDatasetControlRibbonAdapterParameters } from "./DatasetControlRibbon";

//the ribbon with every command folded into its overflow menu
const OVERFLOW_BUTTON_WIDTH = 44;

/** Props for `DatasetControl.Ribbon`; reach the ribbon through `control.ribbon`. */
export interface IRibbonProps extends Omit<ISharedRibbonProps, 'onSetup' | 'align'>, IDatasetControlRibbonAdapterParameters { }

/** The ribbon, loaded again whenever the selected records change; in an `End` region its commands sit against the right. */
export const Ribbon = (props: IRibbonProps) => {
    const runtime = useDatasetControl();
    const provider = useDataProviderEvents(['onLoading']);
    const removeRef = useRef<() => void>();
    const propsRef = useLatest(props);
    useProvideService(runtime.ribbon.services, 'parameters', () => propsRef.current);
    const { enableRefresh, enableSave, enableDiscard, ...ribbonProps } = props;

    useEffect(() => () => removeRef.current?.(), []);

    const onSetup = (ribbon: IRibbon) => {
        removeRef.current = runtime.ribbon.services.provide('ribbon', ribbon);
    };

    return <FitRow.Item fill minWidth={OVERFLOW_BUTTON_WIDTH}>
        <SharedRibbon.Root {...ribbonProps} disabled={props.disabled || provider.isLoading()} onSetup={onSetup} />
    </FitRow.Item>;
};
