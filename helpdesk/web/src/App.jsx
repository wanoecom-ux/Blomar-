import { useEffect, useState, useCallback } from 'react';
import { get, post } from './api.js';
import { usePath, Link, go } from './router.jsx';
import { Icon } from './icons.jsx';
import Inbox from './pages/Inbox.jsx';
import Ticket from './pages/Ticket.jsx';
import Review from './pages/Review.jsx';
import Customers from './pages/Customers.jsx';
import Knowledge from './pages/Knowledge.jsx';
import Settings from './pages/Settings.jsx';

// Shared toast + refresh signal for the sidebar counts.
export const bus = new EventTarget();
export const toast = msg => bus.dispatchEvent(new CustomEvent('toast', { detail: msg }));
export const refreshCounts = () => bus.dispatchEvent(new Event('counts'));

const SHARED = [
  ['all', 'All Tickets', 'inbox'], ['mine', 'My Tickets', 'user'], ['following', 'Following', 'bell'], ['unassigned', 'Unassigned', 'unassigned'],
  ['new_open', 'New & Open', 'sparkle'], ['snoozed', 'Snoozed', 'alarm'], ['closed', 'Closed', 'check'], ['spam', 'Spam', 'ban'],
];

function Sidebar({ path, counts, views, me }) {
  const q = new URLSearchParams(path.split('?')[1] || '');
  const on = (p, v) => path.startsWith(p) && (v === undefined || q.get('view') === v || q.get('viewId') === v);
  const [open, setOpen] = useState(true);
  return (
    <aside className="side">
      <div className="brand"><i>B</i>Blomar</div>
      <Link to="/search" className={`nav ${on('/search') ? 'on' : ''}`}><Icon name="search" />Search<span className="n">⌘K</span></Link>
      <Link to="/inbox" className={`nav ${path === '/inbox' || path === '/' ? 'on' : ''}`}><Icon name="inbox" />Inbox{counts.inbox > 0 && <span className="badge">{counts.inbox}</span>}</Link>
      <Link to="/review" className={`nav ${on('/review') ? 'on' : ''}`}><Icon name="shield" />Review Queue{counts.review > 0 && <span className="n">{counts.review}</span>}</Link>
      <button className="nav" style={{ background: 'none', width: '100%', textAlign: 'left' }} onClick={() => setOpen(!open)} aria-expanded={open}><Icon name="layers" />Views<span className="n"><Icon name="down" size={13} /></span></button>
      {open && <>
        <div className="grp">Shared</div>
        {SHARED.map(([v, label, icon]) => (
          <Link key={v} to={`/inbox?view=${v}`} className={`nav ${on('/inbox', v) ? 'on' : ''}`}><Icon name={icon} size={14} />{label}{counts[v] > 0 && <span className="n">{counts[v]}</span>}</Link>
        ))}
        <div className="grp">Private</div>
        {views.length ? views.map(v => <Link key={v.id} to={`/inbox?viewId=${v.id}`} className={`nav ${on('/inbox', String(v.id)) ? 'on' : ''}`}><Icon name="list" size={14} />{v.name}</Link>)
          : <div className="hint">Views only you see go here.</div>}
        <Link to="/inbox?newview=1" className="nav"><Icon name="plus" size={14} />Create view</Link>
      </>}
      <div className="spacer" />
      <Link to="/customers" className={`nav ${on('/customers') ? 'on' : ''}`}><Icon name="users" />Customers</Link>
      <Link to="/knowledge" className={`nav ${on('/knowledge') ? 'on' : ''}`}><Icon name="book" />Knowledge</Link>
      <Link to="/settings" className={`nav ${on('/settings') ? 'on' : ''}`}><Icon name="gear" />Settings</Link>
      <div className="me"><span className="avatar">AB</span>{me?.name}
        {me?.passwordRequired && <button className="x" style={{ marginLeft: 'auto' }} title="Sign out" onClick={() => post('/api/logout').then(() => location.reload())}><Icon name="ext" size={13} /></button>}
      </div>
    </aside>
  );
}

function Login({ onDone }) {
  const [pw, setPw] = useState(''), [err, setErr] = useState('');
  return <div className="login"><form className="modal" onSubmit={e => { e.preventDefault(); post('/api/login', { password: pw }).then(onDone, x => setErr(x.message)); }}>
    <h3>Blomar Desk</h3><div className="field"><label htmlFor="pw">Password</label><input id="pw" type="password" value={pw} onChange={e => setPw(e.target.value)} autoFocus /></div>
    {err && <p style={{ color: 'var(--red)' }}>{err}</p>}<button className="btn primary">Sign in</button></form></div>;
}

export default function App() {
  const path = usePath();
  const [me, setMe] = useState(null), [counts, setCounts] = useState({}), [views, setViews] = useState([]), [msg, setMsg] = useState('');
  const load = useCallback(() => { get('/api/counts').then(setCounts).catch(() => {}); get('/api/views').then(setViews).catch(() => {}); }, []);
  useEffect(() => { get('/api/me').then(setMe); }, []);
  useEffect(() => { if (me?.authed) load(); }, [me, path, load]);
  useEffect(() => {
    const c = () => load(), t = e => { setMsg(e.detail); setTimeout(() => setMsg(''), 3200); };
    bus.addEventListener('counts', c); bus.addEventListener('toast', t);
    const iv = setInterval(load, 30000);
    return () => { bus.removeEventListener('counts', c); bus.removeEventListener('toast', t); clearInterval(iv); };
  }, [load]);
  useEffect(() => {
    const k = e => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); go('/search'); } };
    addEventListener('keydown', k); return () => removeEventListener('keydown', k);
  }, []);
  if (!me) return null;
  if (!me.authed) return <Login onDone={() => get('/api/me').then(setMe)} />;
  const [p] = path.split('?'); const parts = p.split('/').filter(Boolean);
  let page;
  if (parts[0] === 'tickets' && parts[1]) page = <Ticket id={parts[1]} key={parts[1]} />;
  else if (parts[0] === 'review') page = <Review />;
  else if (parts[0] === 'customers') page = <Customers id={parts[1]} />;
  else if (parts[0] === 'knowledge') page = <Knowledge />;
  else if (parts[0] === 'settings') page = <Settings />;
  else page = <Inbox path={path} views={views} search={parts[0] === 'search'} />;
  return (
    <div className="app">
      <Sidebar path={path} counts={counts} views={views} me={me} />
      <main className="main">{page}</main>
      {msg && <div className="toast" role="status">{msg}</div>}
    </div>
  );
}
