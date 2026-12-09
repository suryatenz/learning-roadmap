// POST /api/note: append one note to a topic (used by the quick-note page). Needs x-edit-key.
import { load, save, IDS, ok, str, dayOf, newId, cleanNote } from './_store.js';
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  if (!ok(req.headers['x-edit-key'])) return res.status(401).json({ error: 'Wrong passcode' });
  const b = req.body || {};
  if (!IDS.includes(b.topic)) return res.status(400).json({ error: 'Unknown topic' });
  const note = cleanNote({ id: newId(), text: str(b.text, 8000).trim(), source: str(b.source || 'Quick note', 60), date: dayOf(b.date), attachments: b.attachments });
  if (!note.text && !note.attachments) return res.status(400).json({ error: 'Empty note' });
  try {
    const data = await load();
    const t = data.topics[b.topic] || { status: 'not', notes: [], videos: [] };
    t.notes = [...(Array.isArray(t.notes) ? t.notes : []), note].slice(-500);
    t.updatedAt = new Date().toISOString();
    data.topics[b.topic] = t;
    data.updatedAt = t.updatedAt;
    await save(data);
    res.status(200).json({ ok: true, note });
  } catch (e) { res.status(500).json({ error: 'Could not save' }); }
}
