"use client";

import type { ReactNode } from "react";

import { useIde } from "@/lib/store";

/**
 * The preview / source toggle in the tab bar. Both views are rendered on the
 * server; this only chooses which one is shown, so switching costs nothing.
 */
export default function DocSwitch({
  route,
  preview,
  source,
}: {
  route: string;
  preview: ReactNode;
  source: ReactNode;
}) {
  const showSource = useIde((s) => !!s.showSource[route]);
  return <>{showSource ? source : preview}</>;
}
