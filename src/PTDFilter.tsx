"use client";

import React, { useContext, useEffect, useId, useRef, forwardRef, useImperativeHandle } from 'react';
import { Filter, type IPTDFilter, type IPTDFilterOptionsInputParams, type IPTDStateInputParams } from '@pivottabledev/js';
import { PTDStateContext } from './PTDStateContext';

export interface PTDFilterRef extends IPTDFilter {
}

export interface PTDFilterProps {
    fieldName?: string;
    state?: IPTDStateInputParams;
    options?: IPTDFilterOptionsInputParams;
}

const PTDFilter = forwardRef<PTDFilterRef, PTDFilterProps>(({ state: ownState, options, fieldName }, ref) => {
    const groupState = useContext(PTDStateContext);
    const state = ownState ?? groupState;

    const containerId = `fm-filter-${useId()}`;
    const filterRef = useRef<IPTDFilter | null>(null);

    useImperativeHandle(ref, () => {
        const methodCache = new Map<string | symbol, (...args: any[]) => any>();

        const handler: ProxyHandler<IPTDFilter> = {
            get(_, prop) {
                const instance = filterRef.current;
                if (!instance || !(prop in instance)) return undefined;

                const value = (instance as any)[prop];
                if (typeof value !== 'function') return value;

                if (!methodCache.has(prop)) {
                    methodCache.set(prop, (...args: any[]) =>
                        filterRef.current
                            ? (filterRef.current as any)[prop]?.apply(filterRef.current, args)
                            : undefined
                    );
                }
                return methodCache.get(prop);
            },
        };

        return new Proxy({} as IPTDFilter, handler) as PTDFilterRef;
    }, []);

    useEffect(() => {
        const filter = Filter(containerId, { state, options, fieldName: fieldName! });
        filterRef.current = filter;
        return () => {
            filterRef.current?.dispose();
            filterRef.current = null;
        };
    }, [containerId]);

    useEffect(() => {
        if (filterRef.current && state) {
            // filterRef.current.setReport({ state });
        }
    }, [state]);

    return <div style={{ width: '100%', height: '100%' }} id={containerId} />;
});

PTDFilter.displayName = 'PTDFilter';

export default PTDFilter;
