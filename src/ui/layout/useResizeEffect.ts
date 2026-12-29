import { RefObject, useLayoutEffect, useRef } from "react";

//runs after every render and on every resize, before paint, so a layout the effect reacts to is never drawn
export const useResizeEffect = (elementRef: RefObject<HTMLElement>, effect: () => void) => {
    const effectRef = useRef(effect);
    effectRef.current = effect;
    const observerRef = useRef<ResizeObserver>();
    const observedRef = useRef<HTMLElement | null>(null);

    useLayoutEffect(() => {
        effectRef.current();
    });

    //the ref may move to another element on any render
    useLayoutEffect(() => {
        const element = elementRef.current;
        if (element === observedRef.current) {
            return;
        }
        observerRef.current?.disconnect();
        observedRef.current = element;
        if (element) {
            observerRef.current = new ResizeObserver(() => effectRef.current());
            observerRef.current.observe(element);
        }
    });

    useLayoutEffect(() => () => {
        observerRef.current?.disconnect();
        observedRef.current = null;
    }, []);
};
