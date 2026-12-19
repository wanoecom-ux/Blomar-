import { useEffect, useState } from 'react';
import { get, post, put, del, label } from '../api.js';
import { Icon } from '../icons.jsx';
import { toast } from '../App.jsx';

export default function Knowledge() {
  const [rows, setRows] = useState([]), [gaps, setGaps] = useState([]), [edit, setEdit] = useState(null), [q, setQ] = useState('');
  const load = () => { get('/api/knowledge').then(setRows); get('/api/knowledge/gaps').then(setGaps); };
  useEffect(load, []);
  const save = e => {
    e.preventDefault();
    const body = { title: edit.title, body: edit.body, tags: String(edit.tags || '').split(',').map(s => s.trim()).filter(Boolean) };
    (edit.id ? put(`/api/knowledge/${edit.id}`, body) : post('/api/knowledge', body)).then(() => { setEdit(null); load(); toast('Saved'); }, x => toast(x.message));
  };
  const shown = rows.filter(r => !q || (r.title + r.body).toLowerCase().includes(q.toLowerCase()));
  return (<>
    <div className="top"><h1>Knowledge</h1><div className="right">
      <button className="btn" onClick={() => post('/api/knowledge/import-policies').then(r => { toast(`Imported ${r.imported} policies from Shopify`); load(); }, x => toast(x.message))}>Import Shopify policies</button>
      <button className="btn primary" onClick={() => setEdit({ title: '', body: '', tags: '' })}><Icon name="plus" size={13} />New article</button></div></div>
    <div className="content">
      <p className="muted" style={{ margin: 0 }}>The AI answers only from these articles and the customer's order. Keep them short and factual: shipping times, returns, sizing, product care.</p>
      {gaps.length > 0 && <div className="card banner" style={{ borderColor: '#5a4a1f' }}><Icon name="bell" /><span>Questions customers ask with no article yet: <b>{gaps.map(g => `${label(g.category)} (${g.n})`).join(', ')}</b></span></div>}
      <label className="search"><Icon name="search" size={13} /><input placeholder="Search articles" value={q} onChange={e => setQ(e.target.value)} aria-label="Search articles" /></label>
      <div className="card">{shown.length ? shown.map(a => (
        <div key={a.id} className="ritem"><Icon name="book" size={16} style={{ marginTop: 2 }} /><div className="grow"><b>{a.title}</b> <span className="dim small">{a.source !== 'manual' ? `· from ${a.source.replace('shopify:', 'Shopify ').toLowerCase()}` : ''}</span>
          <div className="sub" style={{ whiteSpace: 'normal' }}>{a.body.slice(0, 220)}{a.body.length > 220 ? '…' : ''}</div>
          {a.tags.length > 0 && <div style={{ marginTop: 6, display: 'flex', gap: 6 }}>{a.tags.map(t => <span key={t} className="pill">{t}</span>)}</div>}</div>
          <div style={{ display: 'flex', gap: 6 }}><button className="btn" onClick={() => setEdit({ ...a, tags: a.tags.join(', ') })}>Edit</button><button className="btn danger" onClick={() => confirm(`Delete "${a.title}"?`) && del(`/api/knowledge/${a.id}`).then(load)}>Delete</button></div></div>))
        : <div className="empty"><div className="ico"><Icon name="book" /></div><b>No articles yet</b><span>Import your Shopify policies or write your first article.</span></div>}</div>
    </div>
    {edit && <div className="modal-bg" onClick={e => e.target === e.currentTarget && setEdit(null)}><form className="modal" onSubmit={save}>
      <h3>{edit.id ? 'Edit article' : 'New article'}</h3>
      <div className="field"><label>Title</label><input required value={edit.title} onChange={e => setEdit({ ...edit, title: e.target.value })} /></div>
      <div className="field"><label>Text</label><textarea rows="10" required value={edit.body} onChange={e => setEdit({ ...edit, body: e.target.value })} /></div>
      <div className="field"><label>Tags (comma separated)</label><input value={edit.tags} onChange={e => setEdit({ ...edit, tags: e.target.value })} /></div>
      <div style={{ display: 'flex', gap: 8 }}><button className="btn primary">Save</button><button type="button" className="btn ghost" onClick={() => setEdit(null)}>Cancel</button></div></form></div>}
  </>);
}
