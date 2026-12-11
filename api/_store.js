import crypto from 'node:crypto';
import { get, put } from '@vercel/blob';
const PATH = 'roadmap.json';
export const IDS = ['py','sql','pandas','stats','bi','ml','deploy','dl','llm','rag','agents','cloud','dsa','proj','beh'];
export async function load() {
  const r = await get(PATH, { access: 'private', useCache: false });
  if (!r || r.statusCode !== 200) return { topics: {} };
  const text = await new Response(r.stream).text();
  try { const d = JSON.parse(text); return d && typeof d.topics === 'object' ? d : { topics: {} }; } catch { return { topics: {} }; }
}
export async function save(data) {
  await put(PATH, JSON.stringify(data), { access: 'private', addRandomSuffix: false, allowOverwrite: true, contentType: 'application/json', cacheControlMaxAge: 60 });
}
// Passcode check shared by every endpoint.
// Both sides are hashed first, so the compare takes the same time whatever the guess and leaks nothing, not even the length.
const digest = v => crypto.createHash('sha256').update(String(v)).digest();
export const ok = k => {
  const key = String(process.env.EDIT_KEY || ''), guess = String(k || '');
  if (!key || !guess || guess.length > 256) return false;
  return crypto.timingSafeEqual(digest(guess), digest(key));
};
// Brute-force brake: every wrong guess waits 1.5 s, and an address with 8 wrong guesses in 15 minutes is blocked
// for the rest of that window. The counter lives in memory, so it is per server instance (a speed bump, not a wall);
// the real protection is a long passcode.
const FAILS = new Map(), WINDOW = 15 * 60 * 1000, MAX_FAILS = 8;
const ipOf = req => String(req.headers['x-real-ip'] || String(req.headers['x-forwarded-for'] || '').split(',')[0] || 'unknown').trim().slice(0, 64);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const blocked = ip => { const f = FAILS.get(ip); if (f && Date.now() - f.t > WINDOW) { FAILS.delete(ip); return false; } return !!f && f.n >= MAX_FAILS; };
const fail = ip => {
  const f = FAILS.get(ip), now = Date.now();
  FAILS.set(ip, f && now - f.t <= WINDOW ? { n: f.n + 1, t: f.t } : { n: 1, t: now });
  if (FAILS.size > 5000) for (const [k, v] of FAILS) if (now - v.t > WINDOW) FAILS.delete(k);
};
// Returns 'ok', 'wrong' or 'blocked'. A missing passcode is 'wrong' but is not counted as a guess.
export async function checkKey(req) {
  const ip = ipOf(req), k = req.headers['x-edit-key'];
  if (blocked(ip)) return 'blocked';
  if (ok(k)) { FAILS.delete(ip); return 'ok'; }
  if (k) { fail(ip); await sleep(1500); }
  return 'wrong';
}
// For write endpoints: sends the error and returns false when the passcode is not right.
export async function auth(req, res) {
  const r = await checkKey(req);
  if (r === 'ok') return true;
  if (r === 'blocked') res.status(429).json({ error: 'Too many wrong passcodes. Try again in 15 minutes.' });
  else res.status(401).json({ error: 'Wrong passcode' });
  return false;
}
// True when EDIT_KEY is too short to be safe; the pages show a warning after unlocking.
export const weakKey = () => String(process.env.EDIT_KEY || '').length < 16;
// What the public (no passcode) sees: everything except attachment names and storage paths.
export const publicView = data => {
  const topics = {};
  for (const [id, t] of Object.entries(data.topics || {})) {
    topics[id] = { ...t, notes: (Array.isArray(t?.notes) ? t.notes : []).map(n => n?.attachments ? { ...n, attachments: n.attachments.map(a => ({ id: a?.id, type: a?.type })) } : n) };
  }
  return { ...data, topics };
};
export const str = (v, n) => String(v ?? '').slice(0, n);
export const isDate = v => /^\d{4}-\d{2}-\d{2}$/.test(String(v));
export const date = v => isDate(v) ? String(v) : '';
export const https = v => /^https:\/\//i.test(String(v || '')) ? str(v, 2000) : '';
export const newId = () => Date.now().toString(36) + crypto.randomBytes(3).toString('hex');
// The day the browser says it is (the user's own time zone); falls back to Houston time.
export const dayOf = v => isDate(v) ? String(v) : new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Chicago' }).format(new Date());
// Attachments live in the private blob store under files/ and are only served with the passcode.
export const cleanAtt = a => (Array.isArray(a) ? a : []).slice(0, 10).map(x => ({ id: str(x?.id, 40), name: str(x?.name, 200), type: str(x?.type, 100), size: Math.max(0, Math.min(1e8, Number(x?.size) || 0)), path: str(x?.path, 300) })).filter(x => x.id && /^files\/[\w./-]+$/.test(x.path) && !x.path.includes('..'));
export const cleanNote = n => {
  const o = { id: str(n?.id, 40), text: str(n?.text, 8000), source: str(n?.source, 60), date: date(n?.date) };
  const att = cleanAtt(n?.attachments);
  if (att.length) o.attachments = att;
  return o;
};
