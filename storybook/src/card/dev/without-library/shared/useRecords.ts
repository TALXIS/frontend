import { useCallback, useEffect, useState } from 'react';

const fetchRecords = <T,>(source: readonly T[], delay: number) =>
  new Promise<readonly T[]>(resolve => window.setTimeout(() => resolve([...source]), delay));

/** Loads the records as from a slow server; `records` is undefined while loading. */
export const useRecords = <T,>(source: readonly T[], delay = 1100) => {
  const [records, setRecords] = useState<readonly T[]>();
  const [request, setRequest] = useState(0);

  useEffect(() => {
    let isCurrent = true;
    const load = async () => {
      setRecords(undefined);
      const loaded = await fetchRecords(source, delay);
      if (isCurrent) {
        setRecords(loaded);
      }
    };
    load();
    return () => {
      isCurrent = false;
    };
  }, [source, delay, request]);

  const reload = useCallback(() => setRequest(current => current + 1), []);
  return { records, reload };
};
