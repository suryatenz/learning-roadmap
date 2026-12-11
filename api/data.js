// GET /api/data: all saved progress. Public, so the daily tracker can be shared.
// Without the passcode, attachment names and storage paths are left out; with it (x-edit-key) you get everything.
import { load, checkKey, publicView } from './_store.js';
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET' && req.method !== 'HEAD') return res.status(405).json({ error: 'GET only' });
  const who = req.headers['x-edit-key'] ? await checkKey(req) : 'public';
  // Tells the page its saved passcode stopped working, so it forgets it instead of retrying on every load.
  if (req.headers['x-edit-key']) res.setHeader('X-Key-Ok', who === 'ok' ? '1' : '0');
  try {
    const data = await load();
    res.status(200).json(who === 'ok' ? data : publicView(data));
  } catch (e) { res.status(500).json({ error: 'Could not read data' }); }
}
