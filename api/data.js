import { load } from './_store.js';
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  try { res.status(200).json(await load()); }
  catch (e) { res.status(500).json({ error: 'Could not read data' }); }
}
