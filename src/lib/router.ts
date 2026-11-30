import { useEffect, useState } from 'react';

/* A very small hash router, so no routing library or server rules are needed. */
const read = () => window.location.hash.replace(/^#\/?/, '').replace(/\/$/, '');

export function useRoute() {
  const [path, setPath] = useState(read);
  useEffect(() => {
    const onChange = () => setPath(read());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return path;
}
export const href = (path: string) => `#/${path}`;
