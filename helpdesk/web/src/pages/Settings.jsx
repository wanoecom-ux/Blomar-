import { useEffect, useState } from 'react';
import { get, post, put, del, label } from '../api.js';
import { Icon } from '../icons.jsx';
import { toast } from '../App.jsx';

const ACTIONS = ['refund', 'partial_refund', 'cancel_order', 'update_address', 'send_replacement', 'create_discount', 'add_note', 'add_tag'];
const FIELDS = [['category', 'Category'], ['channel', 'Channel'], ['sentiment', 'Mood'], ['subject', 'Subject'], ['language', 'Language']];

function Status({ ok, warn, children }) { return <span className={`status ${ok ? 'ok' : warn ? 'warn' : ''}`}><i />{children}</span>; }
function Section({ id, title, children }) { return <section id={id} className="card" style={{ padding: 16 }}><h3 style={{ margin: '0 0 12px', fontSize: 14 }}>{title}</h3>{children}</section>; }

function Automations() {
  const [rows, setRows] = useState([]), [f, setF] = useState(null);
  const load = () => get('/api/automations').then(setRows);
  useEffect(() => { load(); }, []);
  const blank = { name: '', conditions: [{ field: 'category', op: 'is', value: 'where_is_my_order' }], actions: [{ type: 'add_tag', value: 'wismo' }], enabled: true };
  const save = e => { e.preventDefault(); (f.id ? put(`/api/automations/${f.id}`, f) : post('/api/automations', f)).then(() => { setF(null); load(); toast('Automation saved'); }); };
  const upd = (list, i, k, v) => { const c = structuredClone(f); c[list][i][k] = v; setF(c); };
  return <Section id="automations" title="Automations">
    <p className="muted" style={{ marginTop: 0 }}>Run after the AI sorts each new message. When every condition matches, the actions run.</p>
    {rows.map(r => <div key={r.id} className="check" style={{ borderTop: '1px solid var(--line)' }}><input type="checkbox" checked={Boolean(r.enabled)} aria-label={`Enable ${r.name}`} onChange={e => put(`/api/automations/${r.id}`, { ...r, enabled: e.target.checked }).then(load)} />
      <span><b>{r.name}</b> <span className="muted small">if {r.conditions.map(c => `${c.field} ${c.op} "${c.value}"`).join(' and ')} → {r.actions.map(a => `${label(a.type)} ${a.value}`).join(', ')}</span></span>
      <div className="right"><button className="btn" onClick={() => setF(r)}>Edit</button><button className="btn danger" onClick={() => del(`/api/automations/${r.id}`).then(load)}>Delete</button></div></div>)}
    <button className="btn" style={{ marginTop: 10 }} onClick={() => setF(blank)}><Icon name="plus" size={13} />New automation</button>
    {f && <div className="modal-bg" onClick={e => e.target === e.currentTarget && setF(null)}><form className="modal" onSubmit={save}>
      <h3>{f.id ? 'Edit automation' : 'New automation'}</h3>
      <div className="field"><label>Name</label><input required value={f.name} onChange={e => setF({ ...f, name: e.target.value })} /></div>
      <b className="small">When</b>
      {f.conditions.map((c, i) => <div key={i} style={{ display: 'flex', gap: 6, margin: '6px 0' }}>
        <select value={c.field} onChange={e => upd('conditions', i, 'field', e.target.value)}>{FIELDS.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
        <select value={c.op} onChange={e => upd('conditions', i, 'op', e.target.value)}><option value="is">is</option><option value="not">is not</option><option value="contains">contains</option></select>
        <input value={c.value} onChange={e => upd('conditions', i, 'value', e.target.value)} style={{ flex: 1 }} aria-label="Value" />
        <button type="button" className="x" aria-label="Remove condition" onClick={() => setF({ ...f, conditions: f.conditions.filter((_, j) => j !== i) })}><Icon name="x" /></button></div>)}
      <button type="button" className="btn ghost" onClick={() => setF({ ...f, conditions: [...f.conditions, { field: 'subject', op: 'contains', value: '' }] })}>+ Condition</button>
      <div style={{ marginTop: 10 }}><b className="small">Then</b></div>
      {f.actions.map((a, i) => <div key={i} style={{ display: 'flex', gap: 6, margin: '6px 0' }}>
        <select value={a.type} onChange={e => upd('actions', i, 'type', e.target.value)}><option value="add_tag">Add tag</option><option value="assign">Assign to</option><option value="set_status">Set status</option></select>
        <input value={a.value} onChange={e => upd('actions', i, 'value', e.target.value)} style={{ flex: 1 }} aria-label="Value" />
        <button type="button" className="x" aria-label="Remove action" onClick={() => setF({ ...f, actions: f.actions.filter((_, j) => j !== i) })}><Icon name="x" /></button></div>)}
      <button type="button" className="btn ghost" onClick={() => setF({ ...f, actions: [...f.actions, { type: 'add_tag', value: '' }] })}>+ Action</button>
      <p className="dim small">Categories: where_is_my_order, refund_return, damaged_item, address_change, cancel_order, product_question, shipping_question, discount, other.</p>
      <div style={{ display: 'flex', gap: 8 }}><button className="btn primary">Save</button><button type="button" className="btn ghost" onClick={() => setF(null)}>Cancel</button></div></form></div>}
  </Section>;
}

export default function Settings() {
  const [cfg, setCfg] = useState(null), [s, setS] = useState(null), [team, setTeam] = useState([]), [inv, setInv] = useState({ name: '', email: '' });
  const load = () => { get('/api/settings').then(c => { setCfg(c); setS(c.settings); }); get('/api/team').then(setTeam); };
  useEffect(() => {
    load();
    const p = new URLSearchParams(location.search); if (p.get('connected')) toast(`Gmail connected: ${p.get('connected')}`);
    if (location.hash) setTimeout(() => document.querySelector(location.hash)?.scrollIntoView(), 150);
  }, []);
  if (!cfg) return null;
  const I = cfg.integrations;
  const save = (next = s) => put('/api/settings', next).then(() => { setS(next); toast('Settings saved'); });
  const setAct = (k, v) => save({ ...s, actions: { ...s.actions, [k]: v } });
  const widget = `<script src="${location.origin}/widget.js" defer></script>`;
  return (<>
    <div className="top"><h1>Settings</h1></div>
    <div className="content" style={{ maxWidth: 900 }}>
      <Section id="shopify" title="Shopify store">
        <p><Status ok={I.shopify.configured}>{I.shopify.configured ? `Connected: ${I.shopify.store}` : 'Not connected'}</Status> {I.shopify.configured && <button className="btn" onClick={() => post('/api/integrations/shopify/test').then(r => toast(`Shopify OK: ${r.name}`), x => toast(x.message))}>Test connection</button>}</p>
        {!I.shopify.configured && <ol className="muted" style={{ paddingLeft: 18 }}>
          <li>In Shopify admin click your store name → <b>View Dev Dashboard</b> (or Settings → Apps → Develop apps → <b>Build apps in Dev Dashboard</b>), then <b>Create app</b> and name it "Blomar Desk".</li>
          <li>On the app's version, select these Admin API scopes and release it: read_orders, write_orders, read_customers, write_customers, read_products, write_discounts, read_draft_orders, write_draft_orders, read_legal_policies, write_order_edits, read_returns, write_returns.</li>
          <li><b>Install</b> the app on your store.</li>
          <li>In the app's <b>Settings</b>, copy the <b>Client ID</b> and <b>Client secret</b>, set <code>SHOPIFY_CLIENT_ID</code>, <code>SHOPIFY_CLIENT_SECRET</code> and <code>SHOPIFY_STORE_DOMAIN</code> on the server, then restart it.</li></ol>}
      </Section>
      <Section id="gmail" title="Support email (Gmail)">
        <p><Status ok={I.gmail.connected} warn={I.gmail.configured && !I.gmail.connected}>{I.gmail.connected ? `Connected: ${I.gmail.address}` : I.gmail.configured ? 'Ready to connect' : 'Google sign-in not set up'}</Status>
          {I.gmail.last_sync && <span className="muted small"> · last checked {new Date(I.gmail.last_sync).toLocaleString()}</span>}</p>
        <div style={{ display: 'flex', gap: 8 }}>
          {I.gmail.configured && !I.gmail.connected && <button className="btn primary" onClick={() => get('/api/integrations/gmail/connect').then(r => { location.href = r.url; }, x => toast(x.message))}>Connect Gmail</button>}
          {I.gmail.connected && <><button className="btn" onClick={() => post('/api/integrations/gmail/sync').then(r => { toast(`Imported ${r.imported} conversations`); load(); }, x => toast(x.message))}>Check for new email now</button>
            <button className="btn danger" onClick={() => post('/api/integrations/gmail/disconnect').then(load)}>Disconnect</button></>}</div>
        {!I.gmail.configured && <p className="muted small">Create an OAuth client (Web application) in Google Cloud with the Gmail API enabled, add <code>{location.origin}/oauth/gmail/callback</code> as a redirect URI, and set <code>GOOGLE_CLIENT_ID</code>, <code>GOOGLE_CLIENT_SECRET</code> and <code>APP_URL</code> on the server.</p>}
        <p className="muted small">New mail is checked every 2 minutes. Newsletters, bounces and auto-replies are skipped.</p>
      </Section>
      <Section id="channels" title="Live chat on your store">
        <p className="muted" style={{ marginTop: 0 }}>Paste this into your theme's <b>layout/theme.liquid</b>, just before <code>&lt;/body&gt;</code>. Chats arrive in the inbox and simple questions are answered by the AI straight away (if allowed below).</p>
        <code className="snip">{widget}</code>
        <button className="btn" style={{ marginTop: 8 }} onClick={() => { navigator.clipboard?.writeText(widget); toast('Copied'); }}>Copy</button>
      </Section>
      <Section id="ai" title="AI">
        <p><Status ok={I.ai.enabled} warn={!I.ai.enabled}>{I.ai.enabled ? `On · ${I.ai.model}` : 'Off: using simple rules. Set ANTHROPIC_API_KEY on the server to turn on AI drafts.'}</Status></p>
        <div className="grid2">
          <div className="field"><label>Signature</label><input value={s.signature} onChange={e => setS({ ...s, signature: e.target.value })} onBlur={() => save()} /></div>
          <div className="field"><label>Auto-answer only when the AI is at least this sure</label><select value={s.auto_answer_min_confidence} onChange={e => save({ ...s, auto_answer_min_confidence: Number(e.target.value) })}>{[0.7, 0.8, 0.85, 0.9, 0.95].map(v => <option key={v} value={v}>{Math.round(v * 100)}%</option>)}</select></div>
        </div>
        <label className="check" style={{ borderTop: 0, paddingLeft: 0 }}><input type="checkbox" checked={s.auto_answer_chat} onChange={e => save({ ...s, auto_answer_chat: e.target.checked })} /><span>Let the AI answer simple chat questions by itself</span></label>
        <label className="check" style={{ borderTop: 0, paddingLeft: 0 }}><input type="checkbox" checked={s.auto_send_replies} onChange={e => save({ ...s, auto_send_replies: e.target.checked })} /><span>Let the AI send simple email replies by itself (otherwise every email reply waits in the Review Queue)</span></label>
      </Section>
      <Section id="approvals" title="Approval rules">
        <label className="check" style={{ borderTop: 0, paddingLeft: 0 }}><input type="checkbox" checked={s.sandbox} onChange={e => save({ ...s, sandbox: e.target.checked })} />
          <span><b>Sandbox mode</b>: record everything but send no email and change nothing in Shopify. Turn off when you're ready to go live.</span></label>
        <table className="list" style={{ marginTop: 8 }}><thead><tr><th>Store action</th><th>When the AI proposes it</th></tr></thead><tbody>
          {ACTIONS.map(k => <tr key={k} style={{ cursor: 'default' }}><td>{label(k)}</td><td><select value={s.actions[k]} onChange={e => setAct(k, e.target.value)} aria-label={`${k} policy`}><option value="approve">Wait for my approval</option><option value="auto">Do it automatically</option></select></td></tr>)}
        </tbody></table>
        <div className="field" style={{ marginTop: 12, maxWidth: 320 }}><label>Most money the AI may refund on one ticket without me</label>
          <input type="number" min="0" value={s.spend_cap_per_ticket} onChange={e => setS({ ...s, spend_cap_per_ticket: Number(e.target.value) })} onBlur={() => save()} /></div>
      </Section>
      <Automations />
      <Section id="team" title="Team">
        {team.map(m => <div key={m.id} className="check" style={{ borderTop: '1px solid var(--line)' }}><span className="avatar">{(m.name || m.email).slice(0, 2).toUpperCase()}</span><span>{m.name} <span className="muted">{m.email}</span></span><span className="right muted">{m.role}</span></div>)}
        <form style={{ display: 'flex', gap: 6, marginTop: 10 }} onSubmit={e => { e.preventDefault(); post('/api/team', inv).then(() => { setInv({ name: '', email: '' }); load(); toast('Added'); }); }}>
          <input placeholder="Name" value={inv.name} onChange={e => setInv({ ...inv, name: e.target.value })} /><input type="email" required placeholder="Email" value={inv.email} onChange={e => setInv({ ...inv, email: e.target.value })} /><button className="btn">Add teammate</button></form>
        <p className="dim small">Teammates share the admin password for now; assign tickets to them by name.</p>
      </Section>
      <Section id="data" title="Data">
        <a className="btn" href="/api/export">Download all data (JSON)</a>
      </Section>
    </div>
  </>);
}
