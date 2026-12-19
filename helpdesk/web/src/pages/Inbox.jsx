import { useEffect, useState } from 'react';
import { get, post, del, ago, label } from '../api.js';
import { go, Link } from '../router.jsx';
import { Icon } from '../icons.jsx';
import { toast, refreshCounts } from '../App.jsx';

const TITLES = { inbox: 'Inbox', all: 'All Tickets', mine: 'My Tickets', following: 'Following', unassigned: 'Unassigned', new_open: 'New & Open', snoozed: 'Snoozed', closed: 'Closed', spam: 'Spam' };
const SIGNAL = { needs_approval: 'Needs your approval', solved_with_help: 'Solved with your help', solved_by_ai: 'Solved by AI alone' };
const CATS = ['where_is_my_order', 'refund_return', 'damaged_item', 'address_change', 'cancel_order', 'product_question', 'shipping_question', 'discount', 'other'];
const store = { get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };

function Setup({ settings, integrations, onSimulate }) {
  const [hidden, setHidden] = useState(store.get('setupHidden', false));
  if (hidden || !settings) return null;
  const steps = [
    ['Connect your Shopify store', integrations.shopify.configured, '/settings#shopify'],
    ['Bring in your helpdesk history', settings.setup.history || Boolean(integrations.gmail.last_sync), '/settings#gmail'],
    ['Set up your support channels', integrations.gmail.connected || settings.setup.channels, '/settings#channels'],
    ['Invite your team', settings.setup.team, '/settings#team'],
    ['Send yourself a test ticket', settings.setup.test, null],
  ];
  const done = steps.filter(s => s[1]).length;
  return (
    <div className="card">
      <div className="banner"><Icon name="list" /><b>Finish setting up Blomar Desk</b>
        <div className="right"><span className="dim small">{done} of {steps.length} done</span>
          <button className="btn ghost" onClick={onSimulate}>Run a simulation</button>
          <button className="x" aria-label="Hide setup" onClick={() => { store.set('setupHidden', true); setHidden(true); }}><Icon name="x" /></button></div></div>
      {steps.map(([t, ok, to]) => (
        <div key={t} className={`check ${ok ? 'done' : ''}`}><i className="dot" /><span>{t}</span>
          <div className="right">{to ? <Link to={to} className="btn">Do it <Icon name="chevron" size={12} /></Link> : <button className="btn" onClick={onSimulate}>Open <Icon name="ext" size={12} /></button>}</div></div>
      ))}
    </div>
  );
}

function NewTicket({ onClose }) {
  const [f, setF] = useState({ email: '', name: '', subject: '', body: '', channel: 'email' }), [busy, setBusy] = useState(false);
  const set = k => e => setF({ ...f, [k]: e.target.value });
  return <div className="modal-bg" onClick={e => e.target === e.currentTarget && onClose()}><form className="modal" onSubmit={e => {
    e.preventDefault(); setBusy(true);
    post('/api/tickets', f).then(t => { refreshCounts(); go(`/tickets/${t.id}`); }, x => { toast(x.message); setBusy(false); });
  }}>
    <h3>New ticket</h3>
    <div className="grid2"><div className="field"><label>Customer email</label><input type="email" required value={f.email} onChange={set('email')} /></div>
      <div className="field"><label>Name</label><input value={f.name} onChange={set('name')} /></div></div>
    <div className="field"><label>Subject</label><input value={f.subject} onChange={set('subject')} /></div>
    <div className="field"><label>Customer's message</label><textarea rows="5" required value={f.body} onChange={set('body')} /></div>
    <div className="row" style={{ display: 'flex', gap: 8 }}><button className="btn primary" disabled={busy}>{busy ? 'Creating…' : 'Create and draft reply'}</button><button type="button" className="btn ghost" onClick={onClose}>Cancel</button></div>
  </form></div>;
}

function SaveView({ filter, onClose }) {
  const [name, setName] = useState('');
  return <div className="modal-bg"><form className="modal" onSubmit={e => { e.preventDefault(); post('/api/views', { name, filter, private: true }).then(r => { refreshCounts(); go(`/inbox?viewId=${r.id}`); }); }}>
    <h3>Create view</h3><p className="muted">Saves the current filters as a private view in the sidebar.</p>
    <div className="field"><label>Name</label><input required value={name} onChange={e => setName(e.target.value)} autoFocus /></div>
    <div style={{ display: 'flex', gap: 8 }}><button className="btn primary">Save view</button><button type="button" className="btn ghost" onClick={onClose}>Cancel</button></div></form></div>;
}

export default function Inbox({ path, views, search }) {
  const q = new URLSearchParams(path.split('?')[1] || '');
  const view = q.get('view') || 'inbox', viewId = q.get('viewId');
  const savedView = views.find(v => String(v.id) === viewId);
  const [data, setData] = useState({ total: 0, rows: [] }), [text, setText] = useState(''), [sort, setSort] = useState('last_activity');
  const [per, setPer] = useState(20), [page, setPage] = useState(1), [filter, setFilter] = useState({}), [showFilter, setShowFilter] = useState(false);
  const [sel, setSel] = useState([]), [cfg, setCfg] = useState(null), [newT, setNewT] = useState(false), [demos, setDemos] = useState(0);
  const load = () => {
    const p = new URLSearchParams({ view: search ? 'all' : view, q: text, sort, page, per, filter: JSON.stringify(filter) });
    if (viewId) p.set('viewId', viewId);
    get(`/api/tickets?${p}`).then(setData); get('/api/counts').then(c => setDemos(c.demos));
  };
  useEffect(() => { setPage(1); setSel([]); }, [path]);
  useEffect(load, [path, text, sort, page, per, JSON.stringify(filter)]);
  useEffect(() => { get('/api/settings').then(setCfg); }, []);
  const simulate = () => { toast('Creating a test ticket…'); post('/api/simulate').then(t => { refreshCounts(); go(`/tickets/${t.id}`); }, x => toast(x.message)); };
  const bulk = patch => post('/api/tickets/bulk', { ids: sel, patch }).then(() => { setSel([]); load(); refreshCounts(); toast(`${sel.length} updated`); });
  const title = search ? 'Search' : savedView?.name || TITLES[view] || 'Inbox';
  const from = (page - 1) * per + 1, to = Math.min(page * per, data.total);
  return (<>
    <div className="top"><h1>{title}</h1>
      <div className="right"><span className="pill">{data.total} tickets</span><button className="btn primary" onClick={() => setNewT(true)}><Icon name="plus" size={13} />New ticket</button></div></div>
    <div className="content">
      {!search && view === 'inbox' && !viewId && cfg && <Setup settings={cfg.settings} integrations={cfg.integrations} onSimulate={simulate} />}
      <div className="toolbar">
        <label className="search"><Icon name="search" size={13} /><input placeholder="Search" value={text} onChange={e => { setText(e.target.value); setPage(1); }} autoFocus={search} aria-label="Search tickets" /></label>
        <button className={`btn ghost ${showFilter ? 'on' : ''}`} onClick={() => setShowFilter(!showFilter)}><Icon name="filter" size={13} />Filter ({Object.values(filter).filter(Boolean).length})</button>
        <select value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort"><option value="last_activity">Last activity</option><option value="oldest">Oldest activity</option><option value="created">Newest created</option></select>
        {sel.length > 0 && <><span className="muted">{sel.length} selected</span>
          <button className="btn" onClick={() => bulk({ status: 'closed' })}>Close</button>
          <button className="btn" onClick={() => bulk({ status: 'open' })}>Reopen</button>
          <button className="btn" onClick={() => bulk({ assignee: 'admin blomar' })}>Assign to me</button>
          <button className="btn danger" onClick={() => bulk({ status: 'spam' })}>Spam</button></>}
      </div>
      {showFilter && <div className="card banner" style={{ flexWrap: 'wrap' }}>
        {[['status', ['new', 'open', 'pending', 'snoozed', 'closed']], ['channel', ['email', 'chat', 'form']], ['category', CATS], ['signal', Object.keys(SIGNAL)], ['sentiment', ['positive', 'neutral', 'negative', 'angry']]].map(([k, opts]) => (
          <select key={k} value={filter[k] || ''} onChange={e => setFilter({ ...filter, [k]: e.target.value })} aria-label={k}><option value="">Any {k}</option>{opts.map(o => <option key={o} value={o}>{label(o)}</option>)}</select>
        ))}
        <input placeholder="Tag" value={filter.tag || ''} onChange={e => setFilter({ ...filter, tag: e.target.value })} style={{ width: 120 }} />
        <div className="right"><button className="btn ghost" onClick={() => setFilter({})}>Clear</button><Link to={`${location.pathname}${location.search}${location.search ? '&' : '?'}newview=1`} className="btn">Save as view</Link></div>
      </div>}
      <div className="toolbar"><span className="muted">{data.total ? `${from}-${to} of ${data.total}` : '0 tickets'}</span>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 8, alignItems: 'center' }}>
          <span className="muted">Per page:</span><select value={per} onChange={e => { setPer(Number(e.target.value)); setPage(1); }}>{[20, 50, 100].map(n => <option key={n}>{n}</option>)}</select>
          <button className="btn ghost" disabled={page === 1} onClick={() => setPage(page - 1)} aria-label="Previous page">‹</button>
          <button className="btn ghost" disabled={to >= data.total} onClick={() => setPage(page + 1)} aria-label="Next page">›</button></div></div>
      {demos > 0 && <div className="demo-bar">Made-up conversations show what Blomar Desk does. Nothing in them was sent.<button onClick={() => del('/api/demos').then(() => { load(); refreshCounts(); })}>Remove demos</button></div>}
      <div className="card">
        {data.rows.length ? <table className="list">
          <thead><tr><th style={{ width: 34 }}><input type="checkbox" aria-label="Select all" checked={sel.length === data.rows.length} onChange={e => setSel(e.target.checked ? data.rows.map(r => r.id) : [])} /></th>
            <th>Subject</th><th style={{ width: 230 }}>Customer</th><th style={{ width: 190 }}>Signals</th><th style={{ width: 90, textAlign: 'right' }}>Last activity</th></tr></thead>
          <tbody>{data.rows.map(r => (
            <tr key={r.id} className={r.unread ? 'unread' : ''} onClick={() => go(`/tickets/${r.id}`)}>
              <td onClick={e => e.stopPropagation()}><input type="checkbox" aria-label={`Select ${r.subject}`} checked={sel.includes(r.id)} onChange={e => setSel(e.target.checked ? [...sel, r.id] : sel.filter(x => x !== r.id))} /></td>
              <td><div className="subj">{r.is_demo ? <span className="tag demo"><Icon name="beaker" size={10} />DEMO</span> : null}{r.subject}</div>{r.summary && <div className="sub">{r.summary}</div>}</td>
              <td><div className="cust"><Icon name={r.channel === 'chat' ? 'chat' : 'mail'} size={14} style={{ marginTop: 2, color: 'var(--muted)' }} /><div>{r.customer_name || r.customer_email}<small>{r.customer_email}</small></div></div></td>
              <td>{r.signal && <span className={`sig ${r.signal}`}>{SIGNAL[r.signal]}</span>}</td>
              <td style={{ textAlign: 'right' }} className="muted">{ago(r.last_activity_at)}</td>
            </tr>))}</tbody></table>
          : <div className="empty"><div className="ico"><Icon name="inbox" /></div><b>Nothing here</b><span>New customer emails and chats show up here.</span></div>}
      </div>
      {cfg && !cfg.integrations.gmail.connected && <div className="card banner" style={{ borderStyle: 'dashed' }}><Icon name="mail" /><div><b>Your own customers' emails will appear here</b><div className="muted small">Connect your support email and real conversations arrive as tickets.</div></div>
        <div className="right"><Link to="/settings#gmail" className="btn primary">Connect email <Icon name="chevron" size={12} /></Link></div></div>}
    </div>
    {newT && <NewTicket onClose={() => setNewT(false)} />}
    {q.get('newview') && <SaveView filter={{ ...filter, base: view }} onClose={() => go(location.pathname + location.search.replace(/[?&]newview=1/, ''))} />}
  </>);
}
