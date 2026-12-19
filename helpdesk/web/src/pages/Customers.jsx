import { useEffect, useState } from 'react';
import { get, ago, label } from '../api.js';
import { go, Link } from '../router.jsx';
import { Icon } from '../icons.jsx';

function Detail({ id }) {
  const [c, setC] = useState(null);
  useEffect(() => { get(`/api/customers/${id}`).then(setC); }, [id]);
  if (!c) return <div className="content muted">Loading…</div>;
  return (<>
    <div className="top"><Link to="/customers" className="x" aria-label="Back"><Icon name="chevron" style={{ transform: 'rotate(180deg)' }} /></Link><h1>{c.name || c.email}</h1></div>
    <div className="content grid2">
      <div className="card"><table className="list"><thead><tr><th>Tickets</th><th>Status</th><th style={{ textAlign: 'right' }}>Last activity</th></tr></thead>
        <tbody>{c.tickets.map(t => <tr key={t.id} onClick={() => go(`/tickets/${t.id}`)}><td>{t.subject}</td><td>{label(t.status)}</td><td style={{ textAlign: 'right' }} className="muted">{ago(t.last_activity_at)}</td></tr>)}</tbody></table></div>
      <div className="card"><table className="list"><thead><tr><th>Shopify orders</th><th>Status</th><th style={{ textAlign: 'right' }}>Total</th></tr></thead>
        <tbody>{(c.orders || []).map(o => <tr key={o.id}><td>{o.name}</td><td>{label(o.fulfillment_status)}</td><td style={{ textAlign: 'right' }}>{o.total} {o.currency}</td></tr>)}
          {!c.orders?.length && <tr><td colSpan="3" className="muted">{c.orders ? 'No orders' : 'Connect Shopify to see orders'}</td></tr>}</tbody></table></div>
    </div></>);
}

export default function Customers({ id }) {
  const [rows, setRows] = useState([]), [q, setQ] = useState('');
  useEffect(() => { if (!id) get(`/api/customers?q=${encodeURIComponent(q)}`).then(setRows); }, [q, id]);
  if (id) return <Detail id={id} />;
  return (<>
    <div className="top"><h1>Customers</h1><div className="right"><span className="pill">{rows.length}</span></div></div>
    <div className="content">
      <label className="search"><Icon name="search" size={13} /><input placeholder="Search name or email" value={q} onChange={e => setQ(e.target.value)} aria-label="Search customers" /></label>
      <div className="card"><table className="list"><thead><tr><th>Customer</th><th>Tickets</th><th style={{ textAlign: 'right' }}>Last activity</th></tr></thead>
        <tbody>{rows.map(c => <tr key={c.id} onClick={() => go(`/customers/${c.id}`)}><td>{c.name || '–'}<div className="sub">{c.email}</div></td><td>{c.tickets}</td><td style={{ textAlign: 'right' }} className="muted">{ago(c.last_activity)}</td></tr>)}</tbody></table></div>
    </div></>);
}
