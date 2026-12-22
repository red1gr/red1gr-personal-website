import { useEffect, useState } from "react";

export const TIMEOUT_MS = 10000; // a request that hangs counts as a failed one

// `load` must be a stable function. Hidden tabs don't poll, and failed refreshes keep the last data,
// which is marked `stale` once it is older than `maxAge`.
export function usePolling(load, interval, maxAge = Infinity) {
  const [state, setState] = useState({ data: null, error: false, stale: false, at: 0 });

  useEffect(() => {
    const ctrl = new AbortController();
    let last = 0;

    const run = () => {
      last = Date.now();
      // not AbortSignal.any(), which older browsers don't have
      const request = new AbortController();
      const cancel = () => request.abort();
      const timeout = setTimeout(cancel, TIMEOUT_MS);
      ctrl.signal.addEventListener("abort", cancel);
      load(request.signal)
        .then((data) => !ctrl.signal.aborted && setState({ data, error: false, stale: false, at: Date.now() }))
        .catch(
          () =>
            !ctrl.signal.aborted &&
            setState((p) => (p.data ? { ...p, stale: Date.now() - p.at > maxAge } : { ...p, error: true })),
        )
        .finally(() => {
          clearTimeout(timeout);
          ctrl.signal.removeEventListener("abort", cancel);
        });
    };
    const refresh = () => {
      if (!document.hidden && Date.now() - last >= interval - 1000) run();
    };

    run();
    const timer = setInterval(refresh, interval);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      ctrl.abort();
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [load, interval, maxAge]);

  return state;
}
