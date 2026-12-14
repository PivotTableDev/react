"use client";

import type React from "react";
import dynamic from "next/dynamic";
import type { PTDPivotTableRef, PTDPivotTableProps } from "@pivottabledev/react";

const PTDPivotTable = dynamic(
  () => import("@pivottabledev/react").then((mod) => mod.PTDPivotTable),
  { ssr: false }
) as React.ForwardRefExoticComponent<PTDPivotTableProps & React.RefAttributes<PTDPivotTableRef>>;

export default PTDPivotTable;
