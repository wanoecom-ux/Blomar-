// Gmail: OAuth connect, import new inbox mail as tickets, send replies in the same thread.
// Needs a Google Cloud OAuth client (web app) with the Gmail API enabled:
// GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET and APP_URL (for the redirect URI /oauth/gmail/callback).
import { google } from 'googleapis';
import { getSettings, setSetting } from './db.js';

const SCOPES = ['https://www.googleapis.com/auth/gmail.modify', 'https://www.googleapis.com/auth/userinfo.email'];

export function gmailConfigured() { return Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET); }
export function gmailConnected() { return Boolean(getSettings().gmail?.tokens); }

function oauth() {
  const c = new google.auth.OAuth2(process.env.GOOGLE_CLIENT_ID, process.env.GOOGLE_CLIENT_SECRET,
    `${process.env.APP_URL || 'http://localhost:3000'}/oauth/gmail/callback`);
  const g = getSettings().gmail;
  if (g?.tokens) c.setCredentials(g.tokens);
  c.on('tokens', t => { const cur = getSettings().gmail || {}; setSetting('gmail', { ...cur, tokens: { ...cur.tokens, ...t } }); });
  return c;
}

export function authUrl() {
  return oauth().generateAuthUrl({ access_type: 'offline', prompt: 'consent', scope: SCOPES });
}
export async function finishAuth(code) {
  const c = oauth();
  const { tokens } = await c.getToken(code);
  c.setCredentials(tokens);
  const me = await google.oauth2({ version: 'v2', auth: c }).userinfo.get();
  setSetting('gmail', { tokens, address: me.data.email, last_sync: null });
  return me.data.email;
}
export function disconnect() { setSetting('gmail', null); }

const header = (h, name) => h.find(x => x.name.toLowerCase() === name)?.value || '';
function decode(data) { return Buffer.from(data.replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf8'); }
function bodyText(payload) {
  if (payload.mimeType === 'text/plain' && payload.body?.data) return decode(payload.body.data);
  for (const p of payload.parts || []) { const t = bodyText(p); if (t) return t; }
  if (payload.mimeType === 'text/html' && payload.body?.data) return decode(payload.body.data).replace(/<[^>]+>/g, ' ');
  return '';
}
// Drop quoted history ("On ... wrote:") so a ticket shows only what is new.
export function stripQuoted(t) {
  const cut = t.search(/\n(On .+ wrote:|-{2,} ?Original Message|From: .+\n)/);
  return (cut > 0 ? t.slice(0, cut) : t).trim();
}
export function parseFrom(v) {
  const m = v.match(/^\s*"?([^"<]*)"?\s*<([^>]+)>/);
  return m ? { name: m[1].trim(), email: m[2].trim().toLowerCase() } : { name: '', email: v.trim().toLowerCase() };
}
// Skip automatic mail: bounces, auto-replies, newsletters.
function isAutomatic(h) {
  return /auto-?(submitted|replied)/i.test(header(h, 'auto-submitted')) || header(h, 'list-unsubscribe') ||
    /mailer-daemon|no-?reply|postmaster/i.test(header(h, 'from'));
}

// Returns new messages since the last sync as { threadId, messageId, rfcId, from, subject, body, date }.
export async function fetchNew({ max = 50 } = {}) {
  const gmail = google.gmail({ version: 'v1', auth: oauth() });
  const g = getSettings().gmail;
  const after = g.last_sync ? Math.floor(new Date(g.last_sync).getTime() / 1000) - 60 : Math.floor(Date.now() / 1000) - 3 * 86400;
  const list = await gmail.users.messages.list({ userId: 'me', q: `in:inbox after:${after} -from:me`, maxResults: max });
  const out = [];
  for (const { id } of list.data.messages || []) {
    const m = await gmail.users.messages.get({ userId: 'me', id, format: 'full' });
    const h = m.data.payload.headers;
    if (isAutomatic(h)) continue;
    out.push({ threadId: m.data.threadId, messageId: id, rfcId: header(h, 'message-id'), from: parseFrom(header(h, 'from')),
      subject: header(h, 'subject') || '(no subject)', body: stripQuoted(bodyText(m.data.payload)), date: new Date(Number(m.data.internalDate)).toISOString() });
  }
  setSetting('gmail', { ...getSettings().gmail, last_sync: new Date().toISOString() });
  return out.reverse(); // oldest first
}

export async function sendReply({ to, subject, body, threadId, inReplyTo }) {
  const gmail = google.gmail({ version: 'v1', auth: oauth() });
  const from = getSettings().gmail.address;
  const subj = /^re:/i.test(subject) ? subject : `Re: ${subject}`;
  const mime = [`From: ${from}`, `To: ${to}`, `Subject: ${subj}`, inReplyTo ? `In-Reply-To: ${inReplyTo}` : '', inReplyTo ? `References: ${inReplyTo}` : '',
    'Content-Type: text/plain; charset="UTF-8"', '', body].filter((l, i, a) => l !== '' || i === a.length - 2).join('\r\n');
  const raw = Buffer.from(mime).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const r = await gmail.users.messages.send({ userId: 'me', requestBody: { raw, threadId } });
  return r.data.id;
}
