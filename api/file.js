// Private attachments.
// POST /api/file  raw file body, headers x-edit-key, x-file-name, content-type  -> {id,name,type,size,path}
// GET  /api/file?p=files/...  header x-edit-key  -> the file (never public)
import { get, put } from '@vercel/blob';
import { ok, str, newId } from './_store.js';
const MAX = 4.3 * 1024 * 1024; // Vercel functions accept bodies up to about 4.5 MB
const TYPES = /^(image\/(png|jpe?g|gif|webp|heic|heif)|application\/pdf|text\/plain|text\/markdown|application\/vnd\.openxmlformats-officedocument\.(wordprocessingml\.document|presentationml\.presentation))$/;
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (!ok(req.headers['x-edit-key'])) return res.status(401).json({ error: 'Wrong passcode' });
  if (req.method === 'GET') {
    const p = String(req.query?.p || new URL(req.url, 'http://x').searchParams.get('p') || '');
    if (!/^files\/[\w./-]+$/.test(p) || p.includes('..')) return res.status(400).json({ error: 'Bad path' });
    try {
      const r = await get(p, { access: 'private', useCache: false });
      if (!r || r.statusCode !== 200) return res.status(404).json({ error: 'Not found' });
      const buf = Buffer.from(await new Response(r.stream).arrayBuffer());
      res.setHeader('Content-Type', r.blob.contentType || 'application/octet-stream');
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('Content-Security-Policy', "default-src 'none'; img-src 'self' data: blob:; style-src 'unsafe-inline'; sandbox");
      return res.status(200).send(buf);
    } catch (e) { return res.status(500).json({ error: 'Could not read file' }); }
  }
  if (req.method !== 'POST') return res.status(405).json({ error: 'GET or POST' });
  const type = String(req.headers['content-type'] || '').split(';')[0].trim().toLowerCase();
  if (!TYPES.test(type)) return res.status(415).json({ error: 'Use an image, PDF, text, Word or PowerPoint file' });
  const chunks = []; let size = 0;
  try {
    for await (const c of req) { size += c.length; if (size > MAX) return res.status(413).json({ error: 'File is over 4 MB' }); chunks.push(c); }
  } catch (e) { return res.status(400).json({ error: 'Upload failed' }); }
  if (!size) return res.status(400).json({ error: 'Empty file' });
  let name = 'file';
  try { name = decodeURIComponent(String(req.headers['x-file-name'] || 'file')); } catch {}
  name = str(name, 200);
  const safe = name.replace(/[^\w.-]+/g, '-').replace(/^-+|-+$/g, '').slice(-80) || 'file';
  const id = newId(), d = new Date().toISOString().slice(0, 7);
  const path = `files/${d}/${id}-${safe}`;
  try {
    await put(path, Buffer.concat(chunks), { access: 'private', addRandomSuffix: false, contentType: type });
    res.status(200).json({ id, name, type, size, path });
  } catch (e) { res.status(500).json({ error: 'Could not store file' }); }
}
