import crypto from 'node:crypto';
import { load, save, IDS } from './_store.js';
const ok = k => {
  const a = Buffer.from(String(k || '')), b = Buffer.from(String(process.env.EDIT_KEY || ''));
  return b.length > 0 && a.length === b.length && crypto.timingSafeEqual(a, b);
};
const str = (v, n) => String(v ?? '').slice(0, n);
const date = v => /^\d{4}-\d{2}-\d{2}$/.test(String(v)) ? String(v) : '';
const https = v => /^https:\/\//i.test(String(v || '')) ? str(v, 2000) : '';
function clean(s) {
  const status = ['not', 'prog', 'done'].includes(s?.status) ? s.status : 'not';
  const notes = (Array.isArray(s?.notes) ? s.notes : []).slice(0, 500).map(n => ({ id: str(n.id, 40), text: str(n.text, 8000), source: str(n.source, 60), date: date(n.date) })).filter(n => n.id && n.text);
  const videos = (Array.isArray(s?.videos) ? s.videos : []).slice(0, 500).map(v => ({ id: str(v.id, 40), title: str(v.title, 300), url: https(v.url), teacher: str(v.teacher, 120), date: date(v.date), completedAt: date(v.completedAt) || undefined })).filter(v => v.id && v.url);
  return { status, notes, videos, updatedAt: new Date().toISOString() };
}
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  if (!ok(req.headers['x-edit-key'])) return res.status(401).json({ error: 'Wrong passcode' });
  const body = req.body || {};
  if (body.check) return res.status(200).json({ ok: true });
  if (!IDS.includes(body.id)) return res.status(400).json({ error: 'Unknown topic' });
  try {
    const data = await load();
    data.topics[body.id] = clean(body.state);
    data.updatedAt = new Date().toISOString();
    await save(data);
    res.status(200).json({ ok: true, topic: data.topics[body.id] });
  } catch (e) { res.status(500).json({ error: 'Could not save' }); }
}
