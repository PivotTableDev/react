"use client";

import React, { useContext, useEffect, useId, useRef, forwardRef, useImperativeHandle } from 'react';
import { PivotTable, type IPTDPivotTable, type IPTDPivotTableOptionsInputParams, type IPTDStateInputParams } from '@pivottabledev/js';
import { PTDStateContext } from './PTDStateContext';

export interface PTDPivotTableRef extends IPTDPivotTable {
}

export interface PTDPivotTableProps {
  state?: IPTDStateInputParams;
  options?: IPTDPivotTableOptionsInputParams;
  name?: string;
}

const PTDPivotTable = forwardRef<PTDPivotTableRef, PTDPivotTableProps>(({ state: ownState, options, name }, ref) => {
    const groupState = useContext(PTDStateContext);
    const state = ownState ?? groupState;

    const containerId = `fm-pivot-table-${useId()}`;
    const pivotTableRef = useRef<IPTDPivotTable | null>(null);

    useImperativeHandle(ref, () => {
        const methodCache = new Map<string | symbol, (...args: any[]) => any>();

        const handler: ProxyHandler<IPTDPivotTable> = {
            get(_, prop) {
                const instance = pivotTableRef.current;
                if (!instance || !(prop in instance)) return undefined;

                const value = (instance as any)[prop];
                if (typeof value !== 'function') return value;

                if (!methodCache.has(prop)) {
                    methodCache.set(prop, (...args: any[]) =>
                        pivotTableRef.current
                            ? (pivotTableRef.current as any)[prop]?.apply(pivotTableRef.current, args)
                            : undefined
                    );
                }
                return methodCache.get(prop);
            },
        };

        return new Proxy({} as IPTDPivotTable, handler) as PTDPivotTableRef;
    }, []);

    useEffect(() => {
        const pivotTable = PivotTable(containerId, { state, options, name });
        pivotTableRef.current = pivotTable;
        return () => {
            pivotTableRef.current?.dispose();
            pivotTableRef.current = null;
        };
    }, [containerId]);

    useEffect(() => {
        if (pivotTableRef.current && state) {
            // pivotTableRef.current.setReport({ state });
        }
    }, [state]);

    return <div style={{ width: '100%', height: '100%' }} id={containerId} />;
});

PTDPivotTable.displayName = 'PTDPivotTable';

export default PTDPivotTable;
