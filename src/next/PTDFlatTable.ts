"use client";

import type React from "react";
import dynamic from "next/dynamic";
import type { PTDFlatTableRef, PTDFlatTableProps } from "@pivottabledev/react";

const PTDFlatTable = dynamic(
  () => import("@pivottabledev/react").then((mod) => mod.PTDFlatTable),
  { ssr: false }
) as React.ForwardRefExoticComponent<PTDFlatTableProps & React.RefAttributes<PTDFlatTableRef>>;

export default PTDFlatTable;
