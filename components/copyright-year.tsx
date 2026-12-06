"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** Static hosting: show the visitor's current year, not the year of the last build. */
export function CopyrightYear({ builtYear }: { builtYear: number }) {
  const year = useSyncExternalStore(subscribe, () => new Date().getFullYear(), () => builtYear);
  return <>{year}</>;
}
