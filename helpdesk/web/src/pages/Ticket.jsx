import { useEffect, useState } from 'react';
import { get, post, patch, ago, label } from '../api.js';
import { go, Link } from '../router.jsx';
import { Icon } from '../icons.jsx';
import { toast, refreshCounts } from '../App.jsx';

const ACTIONS = [
  ['refund', 'Refund'], ['partial_refund', 'Partial refund'], ['cancel_order', 'Cancel order'], ['update_address', 'Change address'],
  ['send_replacement', 'Send replacement'], ['create_discount', 'Discount code'], ['add_note', 'Add order note'], ['add_tag', 'Tag order'],
];

function ActionForm({ type, order, onSubmit, onClose }) {
  const a = order?.shipping_address || {};
  const [f, setF] = useState({ amount: type === 'refund' ? order?.total : '', discount_percent: 10, text: '', reason: '',
    address: { address1: a.address1 || '', address2: a.address2 || '', city: a.city || '', zip: a.zip || '', province_code: a.provinceCode || '', country_code: a.countryCodeV2 || '' } });
  const setA = k => e => setF({ ...f, address: { ...f.address, [k]: e.target.value } });
  const title = ACTIONS.find(x => x[0] === type)[1];
  return <div className="modal-bg" onClick={e => e.target === e.currentTarget && onClose()}><form className="modal" onSubmit={e => {
    e.preventDefault();
    onSubmit({ type, reason: f.reason || title, amount: type.includes('refund') ? Number(f.amount) : null, discount_percent: type === 'create_discount' ? Number(f.discount_percent) : null,
      address: type === 'update_address' ? f.address : null, text: ['add_note', 'add_tag'].includes(type) ? f.text : null });
  }}>
    <h3>{title} · {order?.name}</h3>
    {type.includes('refund') && <div className="field"><label>Amount ({order?.currency})</label><input type="number" step="0.01" min="0.01" max={order?.total} required value={f.amount} onChange={e => setF({ ...f, amount: e.target.value })} /></div>}
    {type === 'create_discount' && <div className="field"><label>Percent off (one use)</label><input type="number" min="1" max="100" required value={f.discount_percent} onChange={e => setF({ ...f, discount_percent: e.target.value })} /></div>}
    {type === 'update_address' && <div className="grid2">{[['address1', 'Address'], ['address2', 'Apt, suite'], ['city', 'City'], ['zip', 'Postcode'], ['province_code', 'State code (e.g. CA)'], ['country_code', 'Country code (e.g. US)']].map(([k, l]) =>
      <div className="field" key={k}><label>{l}</label><input value={f.address[k]} onChange={setA(k)} required={['address1', 'city', 'zip', 'country_code'].includes(k)} /></div>)}</div>}
    {['add_note', 'add_tag'].includes(type) && <div className="field"><label>{type === 'add_tag' ? 'Tag' : 'Note'}</label><input required value={f.text} onChange={e => setF({ ...f, text: e.target.value })} /></div>}
    {type === 'cancel_order' && <p className="muted">Cancels the order, refunds the original payment, restocks items and emails the customer. This can't be undone.</p>}
    {type === 'send_replacement' && <p className="muted">Creates a free order with the same items, shipped to the order's address.</p>}
    <div className="field"><label>Reason (internal)</label><input value={f.reason} onChange={e => setF({ ...f, reason: e.target.value })} /></div>
    <div style={{ display: 'flex', gap: 8 }}><button className="btn primary">Run now</button><button type="button" className="btn ghost" onClick={onClose}>Cancel</button></div>
  </form></div>;
}

function Order({ t, reload }) {
  const [num, setNum] = useState(''), [act, setAct] = useState(null);
  const o = t.order;
  const link = e => { e.preventDefault(); post(`/api/tickets/${t.id}/order`, { order_name: num }).then(reload, x => toast(x.message)); };
  const run = action => post(`/api/tickets/${t.id}/actions`, action).then(r => { setAct(null); toast(r.status === 'failed' ? `Failed: ${r.result.error}` : r.result?.sandbox ? 'Recorded (sandbox: Shopify not changed)' : 'Done in Shopify'); reload(); }, x => toast(x.message));
  return (
    <div className="panel">
      <h4>Order</h4>
      {t.is_demo ? <p className="muted small">Demo ticket: {t.review.find(r => r.payload.order_name)?.payload.order_name || 'no order'}.</p>
        : !t.order_id ? <form onSubmit={link} style={{ display: 'flex', gap: 6 }}><input placeholder="Order number, e.g. 1193" value={num} onChange={e => setNum(e.target.value)} style={{ flex: 1 }} /><button className="btn">Link</button></form>
        : o?.error ? <p className="muted">{o.error}</p>
        : o ? <>
          <dl className="kv"><dt>Order</dt><dd><b>{o.name}</b>{t.order_link !== 'confirmed' && <span className="dim small"> · suggested ({Math.round((t.order_confidence || 0) * 100)}%) <button className="btn ghost small" onClick={() => post(`/api/tickets/${t.id}/order`, { order_name: o.name.replace('#', '') }).then(reload)}>Confirm</button></span>}</dd>
            <dt>Payment</dt><dd>{label(o.financial_status)}</dd><dt>Fulfilment</dt><dd>{label(o.fulfillment_status)}{o.cancelled && ' · cancelled'}</dd>
            <dt>Total</dt><dd>{o.total} {o.currency}</dd>
            {o.tracking?.[0] && <><dt>Tracking</dt><dd>{o.tracking[0].url ? <a href={o.tracking[0].url} target="_blank" rel="noreferrer" style={{ textDecoration: 'underline' }}>{o.tracking[0].number}</a> : o.tracking[0].number}</dd></>}
            <dt>Ship to</dt><dd>{[o.shipping_address?.address1, o.shipping_address?.city, o.shipping_address?.zip, o.shipping_address?.country].filter(Boolean).join(', ')}</dd>
            <dt>Method</dt><dd>{o.shipping_method}</dd>{o.discount_codes?.length > 0 && <><dt>Discounts</dt><dd>{o.discount_codes.join(', ')}</dd></>}</dl>
          <ul className="items">{o.items.map(i => <li key={i.id}>{i.quantity} × {i.title}{i.sku ? <span className="dim"> · {i.sku}</span> : ''} <span className="dim">· {i.price}</span></li>)}</ul>
          <div className="actions-grid">{ACTIONS.map(([k, l]) => <button key={k} className="btn" onClick={() => setAct(k)}>{l}</button>)}</div>
        </> : <p className="muted">Loading…</p>}
      {t.other_orders?.length > 1 && <p className="dim small" style={{ marginTop: 8 }}>Other orders: {t.other_orders.filter(x => x.id !== t.order_id).map(x => x.name).join(', ')}</p>}
      {act && <ActionForm type={act} order={o} onSubmit={run} onClose={() => setAct(null)} />}
    </div>
  );
}

export default function Ticket({ id }) {
  const [t, setT] = useState(null), [mode, setMode] = useState('reply'), [text, setText] = useState(''), [busy, setBusy] = useState(false), [edit, setEdit] = useState(null), [tag, setTag] = useState('');
  const load = () => get(`/api/tickets/${id}`).then(x => { setT(x); refreshCounts(); }, x => toast(x.message));
  useEffect(() => { load(); }, [id]);
  if (!t) return <div className="content muted">Loading…</div>;
  const draft = t.review.find(r => r.kind === 'reply' && r.status === 'pending');
  const pendingActions = t.review.filter(r => r.kind === 'action' && r.status === 'pending');
  const notices = t.review.filter(r => r.kind === 'notice' && r.status === 'pending');
  const set = p => patch(`/api/tickets/${id}`, p).then(x => { setT({ ...t, ...x }); refreshCounts(); });
  const decide = (item, ok, edited) => (ok ? post(`/api/review/${item.id}/approve`, { edited }) : post(`/api/review/${item.id}/reject`))
    .then(r => { if (r?.status === 'failed') toast(`Failed: ${r.result.error}`); else toast(ok ? (item.kind === 'reply' ? 'Reply sent' : 'Approved') : 'Rejected'); setEdit(null); load(); }, x => toast(x.message));
  const send = close => {
    if (!text.trim()) return; setBusy(true);
    (mode === 'note' ? post(`/api/tickets/${id}/note`, { body: text }) : post(`/api/tickets/${id}/reply`, { body: text, close }))
      .then(r => { setText(''); setBusy(false); toast(mode === 'note' ? 'Note added' : r.sandbox ? 'Saved (sandbox: email not sent)' : 'Sent'); load(); }, x => { setBusy(false); toast(x.message); });
  };
  const regen = () => { setBusy(true); post(`/api/tickets/${id}/process`).then(x => { setT(x); setBusy(false); toast('New draft ready'); }, x => { setBusy(false); toast(x.message); }); };
  return (<>
    <div className="top">
      <button className="x" onClick={() => history.length > 1 ? history.back() : go('/inbox')} aria-label="Back"><Icon name="chevron" style={{ transform: 'rotate(180deg)' }} /></button>
      <h1 style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{t.is_demo ? <span className="tag demo">DEMO</span> : null}{t.subject}</h1>
      <div className="right">
        <select value={t.status} onChange={e => set({ status: e.target.value })} aria-label="Status">{['new', 'open', 'pending', 'snoozed', 'closed', 'spam'].map(s => <option key={s} value={s}>{label(s)}</option>)}</select>
        <button className="btn" onClick={() => set({ assignee: t.assignee ? null : 'admin blomar' })}>{t.assignee ? `Assigned: ${t.assignee}` : 'Assign to me'}</button>
        <button className="btn" onClick={() => set({ followed: t.followed ? 0 : 1 })}><Icon name="bell" size={13} />{t.followed ? 'Following' : 'Follow'}</button>
        <button className="btn" onClick={() => set({ status: 'snoozed', snoozed_until: new Date(Date.now() + 86400000).toISOString() })}><Icon name="alarm" size={13} />Snooze 1 day</button>
        <button className="btn primary" onClick={() => set({ status: 'closed' }).then(() => go('/inbox'))}>Close</button>
      </div>
    </div>
    <div className="ticket">
      <div className="thread">
        {notices.map(n => <div key={n.id} className="card banner" style={{ borderColor: '#5a4a1f' }}><Icon name="bell" /><span>{n.payload.text}</span><div className="right"><button className="btn ghost" onClick={() => decide(n, false)}>Dismiss</button></div></div>)}
        {t.messages.map(m => (
          <div key={m.id} className={`msg ${m.direction}`}>
            <div className="head"><b>{m.direction === 'in' ? (m.author || t.customer_email) : m.direction === 'note' ? `Note · ${m.author}` : m.author}</b>
              {m.direction === 'out' && <span className="pill">{m.sent_by === 'ai' ? 'AI' : m.sent_by === 'automation' ? 'Automation' : 'You'}</span>}<span style={{ marginLeft: 'auto' }}>{ago(m.created_at)} ago</span></div>
            <div className="body">{m.body}</div>
          </div>))}
        {pendingActions.map(a => (
          <div key={a.id} className="draft"><h4>AI wants to · needs your approval</h4><b>{a.payload.label}</b>{a.payload.order_name && <span className="muted"> on {a.payload.order_name}</span>}
            <p className="muted" style={{ margin: '6px 0 10px' }}>{a.reason}</p>
            <div style={{ display: 'flex', gap: 8 }}><button className="btn primary" onClick={() => decide(a, true)}>Approve</button><button className="btn" onClick={() => decide(a, false)}>Reject</button></div></div>))}
        {draft && <div className="draft"><h4>AI draft reply {draft.payload.mock && <span className="dim">(rules-based: add your Claude key for AI drafts)</span>} · {Math.round((draft.payload.confidence || 0) * 100)}% sure</h4>
          {edit !== null ? <textarea rows="7" value={edit} onChange={e => setEdit(e.target.value)} /> : <div className="body" style={{ whiteSpace: 'pre-wrap' }}>{draft.payload.body}</div>}
          <div style={{ display: 'flex', gap: 8, marginTop: 10, flexWrap: 'wrap' }}>
            <button className="btn primary" onClick={() => decide(draft, true, edit !== null ? { body: edit } : undefined)}>{edit !== null ? 'Send edited reply' : 'Approve & send'}</button>
            {edit === null && <button className="btn" onClick={() => setEdit(draft.payload.body)}>Edit</button>}
            <button className="btn" onClick={() => { setMode('reply'); setText(draft.payload.body); }}>Copy to reply box</button>
            <button className="btn" onClick={regen} disabled={busy}>Regenerate</button>
            <button className="btn ghost" onClick={() => decide(draft, false)}>Discard</button></div></div>}
        <div className="composer">
          <div className="tabs"><button className={mode === 'reply' ? 'on' : ''} onClick={() => setMode('reply')}>Reply</button><button className={mode === 'note' ? 'on' : ''} onClick={() => setMode('note')}>Internal note</button></div>
          <textarea rows="5" style={{ marginTop: 8 }} placeholder={mode === 'note' ? 'Only your team sees this' : `Reply to ${t.customer_email}`} value={text} onChange={e => setText(e.target.value)} aria-label="Message" />
          <div className="row">
            <button className="btn primary" disabled={busy || !text.trim()} onClick={() => send(false)}>{mode === 'note' ? 'Add note' : 'Send'}</button>
            {mode === 'reply' && <button className="btn" disabled={busy || !text.trim()} onClick={() => send(true)}>Send & close</button>}
            {!draft && <button className="btn ghost" disabled={busy} onClick={regen}><Icon name="sparkle" size={13} />{busy ? 'Drafting…' : 'Draft with AI'}</button>}
          </div>
        </div>
      </div>
      <div className="side-panel">
        <div className="panel"><h4>Customer</h4>
          <dl className="kv"><dt>Name</dt><dd>{t.customer_name || '–'}</dd><dt>Email</dt><dd>{t.customer_email}</dd><dt>Channel</dt><dd>{t.channel}</dd>
            <dt>Category</dt><dd>{label(t.category) || '–'}</dd><dt>Mood</dt><dd>{t.sentiment || '–'}</dd><dt>Language</dt><dd>{t.language || '–'}</dd></dl>
          <Link to={`/customers/${t.customer_id}`} className="btn ghost" style={{ marginTop: 8 }}>Customer history</Link></div>
        <Order t={t} reload={load} />
        <div className="panel"><h4>Tags</h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 8 }}>{t.tags.map(g => <span key={g} className="pill">{g} <button className="x" aria-label={`Remove ${g}`} onClick={() => set({ tags: t.tags.filter(x => x !== g) })}>×</button></span>)}</div>
          <form onSubmit={e => { e.preventDefault(); if (tag) { set({ tags: [...new Set([...t.tags, tag])] }); setTag(''); } }} style={{ display: 'flex', gap: 6 }}><input placeholder="Add tag" value={tag} onChange={e => setTag(e.target.value)} style={{ flex: 1 }} /><button className="btn">Add</button></form></div>
        <div className="panel"><h4>Activity</h4><div className="activity">{t.activity.map(a => <div key={a.id}><span className="dim">{ago(a.created_at)}</span> · {a.text}</div>)}
          {t.automations_match?.length > 0 && <div>Matching automations: {t.automations_match.join(', ')}</div>}</div></div>
      </div>
    </div>
  </>);
}
