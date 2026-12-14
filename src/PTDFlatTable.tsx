"use client";

import React, { useContext, useEffect, useId, useRef, forwardRef, useImperativeHandle } from 'react';
import { FlatTable, type IPTDFlatTable, type IPTDFlatTableOptionsInputParams, type IPTDStateInputParams } from '@pivottabledev/js';
import { PTDStateContext } from './PTDStateContext';

export interface PTDFlatTableRef extends IPTDFlatTable {
}

export interface PTDFlatTableProps {
  state?: IPTDStateInputParams;
  options?: IPTDFlatTableOptionsInputParams;
  name?: string;
}

const PTDFlatTable = forwardRef<PTDFlatTableRef, PTDFlatTableProps>(({ state: ownState, options, name }, ref) => {
    const groupState = useContext(PTDStateContext);
    const state = ownState ?? groupState;

    const containerId = `fm-flat-table-${useId()}`;
    const flatTableRef = useRef<IPTDFlatTable | null>(null);

    useImperativeHandle(ref, () => {
        const methodCache = new Map<string | symbol, (...args: any[]) => any>();

        const handler: ProxyHandler<IPTDFlatTable> = {
            get(_, prop) {
                const instance = flatTableRef.current;
                if (!instance || !(prop in instance)) return undefined;

                const value = (instance as any)[prop];
                if (typeof value !== 'function') return value;

                if (!methodCache.has(prop)) {
                    methodCache.set(prop, (...args: any[]) =>
                        flatTableRef.current
                            ? (flatTableRef.current as any)[prop]?.apply(flatTableRef.current, args)
                            : undefined
                    );
                }
                return methodCache.get(prop);
            },
        };

        return new Proxy({} as IPTDFlatTable, handler) as PTDFlatTableRef;
    }, []);

    useEffect(() => {
        const flatTable = FlatTable(containerId, { state, options, name});
        flatTableRef.current = flatTable;
        return () => {
            flatTableRef.current?.dispose();
            flatTableRef.current = null;
        };
    }, [containerId]);

    useEffect(() => {
        if (flatTableRef.current && state) {
            // flatTableRef.current.setReport({ state });
        }
    }, [state]);

    return <div style={{ width: '100%', height: '100%' }} id={containerId} />;
});

PTDFlatTable.displayName = 'PTDFlatTable';

export default PTDFlatTable;
