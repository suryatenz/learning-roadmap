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
