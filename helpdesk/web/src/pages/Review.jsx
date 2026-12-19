import { useEffect, useState } from 'react';
import { get, post } from '../api.js';
import { Link } from '../router.jsx';
import { Icon } from '../icons.jsx';
import { toast, refreshCounts } from '../App.jsx';

const TABS = [['reply', 'Replies'], ['action', 'Actions'], ['notice', 'Notices']];
const EMPTY = { reply: ['No drafted replies', 'Replies the AI drafts for approval show up here.'], action: ['No actions waiting', 'Refunds, cancellations and other order changes the AI asks for show up here.'], notice: ['No notices', 'Tickets the AI flags for a person show up here.'] };

export default function Review() {
  const [kind, setKind] = useState('reply'), [q, setQ] = useState(''), [data, setData] = useState({ counts: {}, rows: [] }), [edits, setEdits] = useState({});
  const load = () => get(`/api/review?kind=${kind}&q=${encodeURIComponent(q)}`).then(setData);
  useEffect(() => { load(); }, [kind, q]);
  const decide = (r, ok) => (ok ? post(`/api/review/${r.id}/approve`, { edited: edits[r.id] !== undefined ? { body: edits[r.id] } : undefined }) : post(`/api/review/${r.id}/reject`))
    .then(x => { toast(x?.status === 'failed' ? `Failed: ${x.result.error}` : ok ? 'Approved' : 'Rejected'); load(); refreshCounts(); }, x => toast(x.message));
  return (<>
    <div className="top"><h1>Review Queue</h1></div>
    <div className="content">
      <div className="toolbar" style={{ justifyContent: 'center' }}>
        <div className="tabs" role="tablist">{TABS.map(([k, l]) => <button key={k} role="tab" aria-selected={kind === k} className={kind === k ? 'on' : ''} onClick={() => setKind(k)}>{l}<span className="c">{data.counts[k] || 0}</span></button>)}</div>
        <label className="search" style={{ marginLeft: 24 }}><Icon name="search" size={13} /><input placeholder="Search review queue…" value={q} onChange={e => setQ(e.target.value)} aria-label="Search review queue" /></label>
      </div>
      {data.rows.length ? <div className="card">{data.rows.map(r => (
        <div key={r.id} className="ritem">
          <Icon name={r.kind === 'reply' ? 'mail' : r.kind === 'action' ? 'bolt' : 'bell'} size={16} style={{ marginTop: 2, color: 'var(--accent)' }} />
          <div className="grow">
            <Link to={`/tickets/${r.ticket_id}`}><b>{r.subject}</b></Link> <span className="muted">· {r.customer_name || r.customer_email}</span>
            {r.kind === 'reply' && <textarea rows="7" style={{ marginTop: 8 }} value={edits[r.id] ?? r.payload.body} onChange={e => setEdits({ ...edits, [r.id]: e.target.value })} aria-label="Draft reply" />}
            {r.kind === 'action' && <p style={{ margin: '6px 0 0' }}><b>{r.payload.label}</b>{r.payload.order_name ? ` on ${r.payload.order_name}` : ''}<br /><span className="muted">{r.reason}</span></p>}
            {r.kind === 'notice' && <p style={{ margin: '6px 0 0' }}>{r.payload.text}<br /><span className="muted">{r.reason}</span></p>}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <button className="btn primary" onClick={() => decide(r, true)}>{r.kind === 'reply' ? 'Send' : r.kind === 'notice' ? 'Got it' : 'Approve'}</button>
            {r.kind !== 'notice' && <button className="btn" onClick={() => decide(r, false)}>Reject</button>}
          </div>
        </div>))}</div>
        : <div className="empty"><div className="ico"><Icon name="shield" /></div><b>{EMPTY[kind][0]}</b><span>{EMPTY[kind][1]}</span></div>}
    </div>
  </>);
}
