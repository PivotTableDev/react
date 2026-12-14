"use client";

import type React from "react";
import dynamic from "next/dynamic";
import type { PTDToolbarRef, PTDToolbarProps } from "@pivottabledev/react";

const PTDToolbar = dynamic(
  () => import("@pivottabledev/react").then((mod) => mod.PTDToolbar),
  { ssr: false }
) as React.ForwardRefExoticComponent<PTDToolbarProps & React.RefAttributes<PTDToolbarRef>>;

export default PTDToolbar;
