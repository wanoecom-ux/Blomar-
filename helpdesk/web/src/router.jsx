// Tiny history router: usePath() re-renders on navigation, go() navigates.
import { useEffect, useState } from 'react';
export function go(to) { if (to !== location.pathname + location.search) { history.pushState({}, '', to); dispatchEvent(new Event('nav')); } }
export function usePath() {
  const [p, setP] = useState(location.pathname + location.search);
  useEffect(() => { const f = () => setP(location.pathname + location.search); addEventListener('nav', f); addEventListener('popstate', f); return () => { removeEventListener('nav', f); removeEventListener('popstate', f); }; }, []);
  return p;
}
export function Link({ to, children, ...rest }) {
  return <a href={to} onClick={e => { if (e.metaKey || e.ctrlKey) return; e.preventDefault(); go(to); }} {...rest}>{children}</a>;
}
