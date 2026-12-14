"use client";

import type React from "react";
import dynamic from "next/dynamic";
import type { PTDGroupProps } from "@pivottabledev/react";

const PTDGroup = dynamic(
  () => import("@pivottabledev/react").then((mod) => mod.PTDGroup),
  { ssr: false }
) as React.FC<PTDGroupProps>;

export default PTDGroup;
