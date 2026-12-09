# Learning roadmap

A plain, white learning roadmap for data and AI job prep: 12 topics in order, with DSA, projects and behavioral prep running alongside. Hover or tap a topic to see subtopics, teachers, recommended YouTube videos, and my own notes and videos. Progress is saved on Vercel Blob.

## Stack
- `index.html`: the whole front end (vanilla JS, no build step)
- `api/data.js`: `GET /api/data` returns all saved progress (read-only, public)
- `api/topic.js`: `POST /api/topic` saves one topic; needs the `x-edit-key` header to match `EDIT_KEY`
- Storage: one private Vercel Blob file, `roadmap.json`

## Deploy on Vercel
1. Import this repo in Vercel (framework preset: Other, no build command).
2. Storage tab → Create → Blob (private) → connect to this project. This adds `BLOB_READ_WRITE_TOKEN`.
3. Settings → Environment Variables → add `EDIT_KEY` (your edit passcode).
4. Redeploy. Open the site, click **Unlock editing**, enter the passcode.

## Data shape
`{ topics: { <id>: { status: "not"|"prog"|"done", notes: [{id,text,source,date}], videos: [{id,title,url,teacher,date}], updatedAt } } }`
Topic ids: py, sql, pandas, stats, bi, ml, deploy, dl, llm, rag, agents, cloud, dsa, proj, beh.
