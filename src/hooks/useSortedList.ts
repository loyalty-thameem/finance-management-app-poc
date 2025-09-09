import { useMemo } from "react";

export function useSortedList<T>(list: T[], key: keyof T) {
  return useMemo(() => [...list].sort((a, b) => {
    const aVal = a[key] as string;
    const bVal = b[key] as string;
    return bVal.localeCompare(aVal);
  }), [list, key]);
}
