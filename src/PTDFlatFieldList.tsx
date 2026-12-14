"use client";

import React, { useContext, useEffect, useId, useRef, forwardRef, useImperativeHandle } from 'react';
import { FlatFieldList, type IPTDFlatFieldList, type IPTDFlatFieldListOptionsInputParams, type IPTDStateInputParams } from '@pivottabledev/js';
import { PTDStateContext } from './PTDStateContext';

export interface PTDFlatFieldListRef extends IPTDFlatFieldList {
}

export interface PTDFlatFieldListProps {
  state?: IPTDStateInputParams;
  options?: IPTDFlatFieldListOptionsInputParams;
}

const PTDFlatFieldList = forwardRef<PTDFlatFieldListRef, PTDFlatFieldListProps>(({ state: ownState, options }, ref) => {
    const groupState = useContext(PTDStateContext);
    const state = ownState ?? groupState;

    const containerId = `fm-flat-field-list-${useId()}`;
    const flatFieldListRef = useRef<IPTDFlatFieldList | null>(null);

    useImperativeHandle(ref, () => {
        const methodCache = new Map<string | symbol, (...args: any[]) => any>();

        const handler: ProxyHandler<IPTDFlatFieldList> = {
            get(_, prop) {
                const instance = flatFieldListRef.current;
                if (!instance || !(prop in instance)) return undefined;

                const value = (instance as any)[prop];
                if (typeof value !== 'function') return value;

                if (!methodCache.has(prop)) {
                    methodCache.set(prop, (...args: any[]) =>
                        flatFieldListRef.current
                            ? (flatFieldListRef.current as any)[prop]?.apply(flatFieldListRef.current, args)
                            : undefined
                    );
                }
                return methodCache.get(prop);
            },
        };

        return new Proxy({} as IPTDFlatFieldList, handler) as PTDFlatFieldListRef;
    }, []);

    useEffect(() => {
        const flatFieldList = FlatFieldList(containerId, { state, options });
        flatFieldListRef.current = flatFieldList;
        return () => {
            flatFieldListRef.current?.dispose();
            flatFieldListRef.current = null;
        };
    }, [containerId]);

    useEffect(() => {
        if (flatFieldListRef.current && state) {
            // flatFieldListRef.current.setReport({ state });
        }
    }, [state]);

    return <div style={{ width: '100%', height: '100%' }} id={containerId} />;
});

PTDFlatFieldList.displayName = 'PTDFlatFieldList';

export default PTDFlatFieldList;
