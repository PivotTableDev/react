"use client";

import React, { useContext, useEffect, useId, useRef, forwardRef, useImperativeHandle } from 'react';
import { AllInOne, IPTDAllInOneInputParams, type IPTDAllInOne, type IPTDAllInOneOptionsInputParams, type IPTDStateInputParams } from '@pivottabledev/js';
import { PTDStateContext } from './PTDStateContext';

export interface PTDMainRef extends IPTDAllInOne {
}

export interface PTDMainProps extends IPTDAllInOneInputParams {
  state?: IPTDStateInputParams;
  options?: IPTDAllInOneOptionsInputParams;
}

const PTDMain = forwardRef<PTDMainRef, PTDMainProps>(({ state: ownState, options }, ref) => {
    const groupState = useContext(PTDStateContext);
    const state = ownState ?? groupState;

    const containerId = `ptd-main-${useId()}`;
    const mainRef = useRef<IPTDAllInOne | null>(null);

    useImperativeHandle(ref, () => {
        const methodCache = new Map<string | symbol, (...args: any[]) => any>();

        const handler: ProxyHandler<IPTDAllInOne> = {
            get(_, prop) {
                const instance = mainRef.current;
                if (!instance || !(prop in instance)) return undefined;

                const value = (instance as any)[prop];
                if (typeof value !== 'function') return value;

                if (!methodCache.has(prop)) {
                    methodCache.set(prop, (...args: any[]) =>
                        mainRef.current
                            ? (mainRef.current as any)[prop]?.apply(mainRef.current, args)
                            : undefined
                    );
                }
                return methodCache.get(prop);
            },
        };

        return new Proxy({} as IPTDAllInOne, handler) as PTDMainRef;
    }, []);

    useEffect(() => {
        const main = AllInOne(containerId, { state, options });
        mainRef.current = main;
        return () => {
            mainRef.current?.dispose();
            mainRef.current = null;
        };
    }, [containerId]);

    useEffect(() => {
        if (mainRef.current && state) {
            // mainRef.current.setReport({ state });
        }
    }, [state]);

    return <div style={{ width: '100%', height: '100%' }} id={containerId} />;
});

PTDMain.displayName = 'PTDMain';

export default PTDMain;
