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
// Passcode check shared by every write endpoint.
export const ok = k => {
  const a = Buffer.from(String(k || '')), b = Buffer.from(String(process.env.EDIT_KEY || ''));
  return b.length > 0 && a.length === b.length && crypto.timingSafeEqual(a, b);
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
