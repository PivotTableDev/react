"use client";

import React from 'react';
import type { IPTDStateInputParams } from '@pivottabledev/js';
import { PTDStateContext } from './PTDStateContext';

export interface PTDGroupProps {
    state?: IPTDStateInputParams;
    children?: React.ReactNode;
}

const PTDGroup: React.FC<PTDGroupProps> = ({ state, children }) => (
    <PTDStateContext.Provider value={state}>{children}</PTDStateContext.Provider>
);

PTDGroup.displayName = 'PTDGroup';

export default PTDGroup;
