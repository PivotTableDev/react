"use client";

import type React from "react";
import dynamic from "next/dynamic";
import type { PTDMainRef, PTDMainProps } from "@pivottabledev/react";

const PTDMain = dynamic(
  () => import("@pivottabledev/react").then((mod) => mod.PTDMain),
  { ssr: false }
) as React.ForwardRefExoticComponent<PTDMainProps & React.RefAttributes<PTDMainRef>>;

export default PTDMain;
