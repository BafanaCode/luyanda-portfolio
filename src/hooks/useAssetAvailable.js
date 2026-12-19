import { useEffect, useState } from 'react';

/** Checks (once) whether a static file really exists, so a missing PDF never downloads the SPA fallback page. */
export function useAssetAvailable(url, expectedType) {
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch(url, { method: 'HEAD' })
      .then((res) => {
        const type = res.headers.get('content-type') || '';
        if (!cancelled) setAvailable(res.ok && type.includes(expectedType));
      })
      .catch(() => !cancelled && setAvailable(false));
    return () => {
      cancelled = true;
    };
  }, [url, expectedType]);

  return available;
}
