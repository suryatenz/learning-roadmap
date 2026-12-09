// POST /api/day: edit one day of the daily tracker. Needs x-edit-key.
// Body: { date, summary?, addProblem?: {title,url,platform,level}, delProblem?: id }
import { load, save, ok, str, https, isDate, newId } from './_store.js';
const LEVELS = ['Easy', 'Medium', 'Hard', ''];
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  if (!ok(req.headers['x-edit-key'])) return res.status(401).json({ error: 'Wrong passcode' });
  const b = req.body || {};
  if (!isDate(b.date)) return res.status(400).json({ error: 'Bad date' });
  try {
    const data = await load();
    data.days = data.days && typeof data.days === 'object' ? data.days : {};
    const d = data.days[b.date] || {};
    d.problems = Array.isArray(d.problems) ? d.problems : [];
    if (typeof b.summary === 'string') d.summary = str(b.summary, 4000).trim();
    if (b.addProblem && typeof b.addProblem === 'object') {
      const p = b.addProblem, title = str(p.title, 200).trim();
      if (!title) return res.status(400).json({ error: 'Give the problem a name' });
      d.problems.push({ id: newId(), title, url: https(p.url), platform: str(p.platform, 40), level: LEVELS.includes(p.level) ? p.level : '' });
      d.problems = d.problems.slice(-200);
    }
    if (b.delProblem) d.problems = d.problems.filter(p => p.id !== b.delProblem);
    if (!d.summary) delete d.summary;
    if (d.summary || d.problems.length) data.days[b.date] = { ...d, updatedAt: new Date().toISOString() };
    else delete data.days[b.date];
    data.updatedAt = new Date().toISOString();
    await save(data);
    res.status(200).json({ ok: true, day: data.days[b.date] || null });
  } catch (e) { res.status(500).json({ error: 'Could not save' }); }
}
