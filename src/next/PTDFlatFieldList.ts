"use client";

import type React from "react";
import dynamic from "next/dynamic";
import type { PTDFlatFieldListRef, PTDFlatFieldListProps } from "@pivottabledev/react";

const PTDFlatFieldList = dynamic(
  () => import("@pivottabledev/react").then((mod) => mod.PTDFlatFieldList),
  { ssr: false }
) as React.ForwardRefExoticComponent<PTDFlatFieldListProps & React.RefAttributes<PTDFlatFieldListRef>>;

export default PTDFlatFieldList;
