"use client";

import type React from "react";
import dynamic from "next/dynamic";
import type { PTDPivotFieldListRef, PTDPivotFieldListProps } from "@pivottabledev/react";

const PTDPivotFieldList = dynamic(
  () => import("@pivottabledev/react").then((mod) => mod.PTDPivotFieldList),
  { ssr: false }
) as React.ForwardRefExoticComponent<PTDPivotFieldListProps & React.RefAttributes<PTDPivotFieldListRef>>;

export default PTDPivotFieldList;
