"use client";

import { useCallback, useEffect, useState } from "react";

// Keep non-sensitive choices on this entry only. Back restores them, while
// opening the same page via a new link starts with its normal defaults.
export function useHistoryFilter(key: string, initial = "") {
  const [value, setValue] = useState(initial);

  useEffect(() => {
    function restore() {
      const saved = window.history.state?.[key];
      setValue(typeof saved === "string" ? saved : initial);
    }
    restore();
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, [key, initial]);

  const change = useCallback(
    (next: string) => {
      setValue(next);
      window.history.replaceState({ ...window.history.state, [key]: next }, "");
    },
    [key],
  );

  return [value, change] as const;
}
