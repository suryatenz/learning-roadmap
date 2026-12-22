# Learning roadmap

A plain, white learning roadmap for data and AI job prep: 12 topics in order, with DSA, projects and behavioral prep running alongside. Hover or tap a topic to see subtopics, teachers, recommended YouTube videos, and my own notes and videos. Progress is saved on Vercel Blob.

## Stack
- `index.html`: the whole front end (vanilla JS, no build step)
- `api/data.js`: `GET /api/data` returns all saved progress (read-only, public). Without the passcode, attachment names and paths are left out.
- `api/topic.js`: `POST /api/topic` saves one topic; needs the `x-edit-key` header to match `EDIT_KEY`. Logs status changes to `log` for the tracker.
- `api/note.js`: `POST /api/note` appends one note to a topic (quick-note page)
- `api/day.js`: `POST /api/day` sets a day's summary or adds/removes a solved problem
- `api/file.js`: `POST` uploads a private attachment (up to ~4 MB), `GET ?p=files/...` returns it. Both need `x-edit-key`.
- `today/index.html`: `/today`, the daily tracker (streak, calendar, per-day summary, videos, notes, topic moves, problems). Read-only without the passcode, so it can be shared.
- `note/index.html`: `/note`, a phone-friendly quick note page with attachments; can be added to the home screen.
- `sql-test/index.html` + `js/sqltest.js`: `/sql-test`, the SQL level test (5 levels, MCQ + Q&A). SQL runs in the browser with sql.js (SQLite in WebAssembly, `vendor/`) on sample tables; answers stay in the browser's localStorage. Claude writes grading to `data/tests/sql-results.json`, and the page can add the gaps as SQL notes via `/api/note`.
- `sql-practice/index.html` + `js/sqlpractice.js`: `/sql-practice`, a free SQL scratch space on the same sample tables (`js/sqldata.js`), with saved queries in localStorage.
- `data/summaries.json`: daily summaries Claude writes from chats (date → text). Shown on `/today` unless a summary was written on the page.
- `js/`: each page's script (kept out of the HTML so the Content-Security-Policy can block injected scripts)
- `vercel.json`: security headers (CSP, no framing, nosniff, referrer and permissions policy)
- Storage: one private Vercel Blob file, `roadmap.json`, plus private attachment files under `files/`

## Deploy on Vercel
1. Import this repo in Vercel (framework preset: Other, no build command).
2. Storage tab → Create → Blob (private) → connect to this project. This adds `BLOB_READ_WRITE_TOKEN`.
3. Settings → Environment Variables → add `EDIT_KEY` (your edit passcode).
4. Redeploy. Open the site, click **Unlock editing**, enter the passcode.

## Data shape
`{ topics: { <id>: { status: "not"|"prog"|"done", notes: [{id,text,source,date,attachments?:[{id,name,type,size,path}]}], videos: [{id,title,url,teacher,date,completedAt?}], updatedAt } }, days: { <YYYY-MM-DD>: { summary?, problems: [{id,title,url,platform,level}] } }, log: [{date,id,from,to,at}] }`
Topic ids: py, sql, pandas, stats, bi, ml, deploy, dl, llm, rag, agents, cloud, dsa, proj, beh.

## Security
- Every write and every file read needs the `x-edit-key` passcode. It is compared in constant time (both sides hashed first).
- Wrong guesses wait 1.5 s, and 8 wrong guesses from one address in 15 minutes block it for the rest of that window (per server instance). The real protection is a long `EDIT_KEY`: use 20+ random characters. The pages warn after unlocking if it is under 16.
- Attachment paths on saved notes can only be set by the quick-note upload flow; `/api/topic` keeps them from the stored copy, never from the browser.
- Uploads: images, PDF, text, Word, PowerPoint only, up to ~4 MB, stored privately with a sanitized name; served back with `nosniff` and a sandboxed CSP.
- All note, video and problem text is HTML-escaped when shown, and the CSP only allows this site's own scripts (plus `wasm-unsafe-eval` so the SQL test's WebAssembly engine can start).
