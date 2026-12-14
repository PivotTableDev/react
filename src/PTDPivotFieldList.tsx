"use client";

import React, { useContext, useEffect, useId, useRef, forwardRef, useImperativeHandle } from 'react';
import { PivotFieldList, type IPTDPivotFieldList, type IPTDPivotFieldListOptionsInputParams, type IPTDStateInputParams } from '@pivottabledev/js';
import { PTDStateContext } from './PTDStateContext';

export interface PTDPivotFieldListRef extends IPTDPivotFieldList {
}

export interface PTDPivotFieldListProps {
  state?: IPTDStateInputParams;
  options?: IPTDPivotFieldListOptionsInputParams;
}

const PTDPivotFieldList = forwardRef<PTDPivotFieldListRef, PTDPivotFieldListProps>(({ state: ownState, options }, ref) => {
    const groupState = useContext(PTDStateContext);
    const state = ownState ?? groupState;

    const containerId = `fm-pivot-field-list-${useId()}`;
    const pivotFieldListRef = useRef<IPTDPivotFieldList | null>(null);

    useImperativeHandle(ref, () => {
        const methodCache = new Map<string | symbol, (...args: any[]) => any>();

        const handler: ProxyHandler<IPTDPivotFieldList> = {
            get(_, prop) {
                const instance = pivotFieldListRef.current;
                if (!instance || !(prop in instance)) return undefined;

                const value = (instance as any)[prop];
                if (typeof value !== 'function') return value;

                if (!methodCache.has(prop)) {
                    methodCache.set(prop, (...args: any[]) =>
                        pivotFieldListRef.current
                            ? (pivotFieldListRef.current as any)[prop]?.apply(pivotFieldListRef.current, args)
                            : undefined
                    );
                }
                return methodCache.get(prop);
            },
        };

        return new Proxy({} as IPTDPivotFieldList, handler) as PTDPivotFieldListRef;
    }, []);

    useEffect(() => {
        const pivotFieldList = PivotFieldList(containerId, { state, options });
        pivotFieldListRef.current = pivotFieldList;
        return () => {
            pivotFieldListRef.current?.dispose();
            pivotFieldListRef.current = null;
        };
    }, [containerId]);

    useEffect(() => {
        if (pivotFieldListRef.current && state) {
            // pivotFieldListRef.current.setReport({ state });
        }
    }, [state]);

    return <div style={{ width: '100%', height: '100%' }} id={containerId} />;
});

PTDPivotFieldList.displayName = 'PTDPivotFieldList';

export default PTDPivotFieldList;
