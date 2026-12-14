"use client";

import type React from "react";
import dynamic from "next/dynamic";
import type { PTDFilterRef, PTDFilterProps } from "@pivottabledev/react";

const PTDFilter = dynamic(
  () => import("@pivottabledev/react").then((mod) => mod.PTDFilter),
  { ssr: false }
) as React.ForwardRefExoticComponent<PTDFilterProps & React.RefAttributes<PTDFilterRef>>;

export default PTDFilter;
