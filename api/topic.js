import { load, save, IDS, auth, weakKey, str, date, https, dayOf, cleanNote } from './_store.js';
function clean(s) {
  const status = ['not', 'prog', 'done'].includes(s?.status) ? s.status : 'not';
  const notes = (Array.isArray(s?.notes) ? s.notes : []).slice(0, 500).map(cleanNote).filter(n => n.id);
  const videos = (Array.isArray(s?.videos) ? s.videos : []).slice(0, 500).map(v => ({ id: str(v.id, 40), title: str(v.title, 300), url: https(v.url), teacher: str(v.teacher, 120), date: date(v.date), completedAt: date(v.completedAt) || undefined })).filter(v => v.id && v.url);
  return { status, notes, videos, updatedAt: new Date().toISOString() };
}
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  if (!(await auth(req, res))) return;
  const body = req.body || {};
  if (body.check) return res.status(200).json({ ok: true, weak: weakKey() });
  if (!IDS.includes(body.id)) return res.status(400).json({ error: 'Unknown topic' });
  try {
    const data = await load();
    const before = data.topics[body.id]?.status || 'not';
    const next = clean(body.state);
    // Attachments can only be added from the quick-note page, so their names and paths always come from what is
    // already stored, never from the browser (a page can't point a note at some other private file this way).
    const stored = new Map((data.topics[body.id]?.notes || []).filter(n => n && n.id).map(n => [n.id, n]));
    next.notes = next.notes.map(n => { const o = { ...n }; delete o.attachments; const a = stored.get(n.id)?.attachments; if (Array.isArray(a) && a.length) o.attachments = a; return o; }).filter(n => n.text || n.attachments);
    // Keep notes saved from another page (like the quick-note page) that this browser had not loaded yet.
    if (Array.isArray(body.baseNotes)) {
      const seen = new Set([...body.baseNotes.map(String), ...next.notes.map(n => n.id)]);
      const extra = (data.topics[body.id]?.notes || []).filter(n => n && n.id && !seen.has(n.id)).map(cleanNote);
      if (extra.length) next.notes = [...next.notes, ...extra].sort((a, b) => String(a.date).localeCompare(String(b.date))).slice(-500);
    }
    data.topics[body.id] = next;
    const after = data.topics[body.id].status;
    // Remember status moves so the daily tracker can show "topics moved forward".
    if (before !== after) {
      data.log = (Array.isArray(data.log) ? data.log : []).slice(-999);
      data.log.push({ date: dayOf(body.date), id: body.id, from: before, to: after, at: new Date().toISOString() });
    }
    data.updatedAt = new Date().toISOString();
    await save(data);
    res.status(200).json({ ok: true, topic: data.topics[body.id] });
  } catch (e) { res.status(500).json({ error: 'Could not save' }); }
}
