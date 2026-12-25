# ExamKosh 0.1 | Local pilot

A working, single-answer competitive exam platform for evaluation on a private computer. Start with the included demo. Read PROGRESS.md before considering public deployment. No official notification, real candidate data, API key or payment credentials are bundled.

## First run

Install Node.js 24 with npm. Extract the archive into a writable folder. On Windows double-click Start-ExamKosh.cmd and keep the window open. Alternatively open a terminal in the extracted folder and run these two commands.

```sh
npm ci
npm run demo
```

Open http://127.0.0.1:3000 in a browser. The first installation needs internet. Use Ctrl+C to stop. The local launcher binds to loopback, forces local SQLite, disables AI billing and disables gateway checkout. Do not expose a demo server on a network. For a faster second start run npm run build before npm run demo.

### Take a test

1. Click Sign in, then Student demo. Alternatively register a local account with a password of at least ten characters.
2. Open a mock, read its instructions and begin. Each illustrative paper contains eight questions across two subjects. The ten-minute timer continues after leaving. Correct answers earn one mark, incorrect answers lose 0.25, skips earn zero. These values are examples.
3. Choose answers, flag questions, then submit. Wait for Saved before closing or changing devices. While offline, the same tab keeps retrying and retains a local copy. Reconnect before the deadline. The server ignores late answers. Avoid multiple tabs on one attempt.
4. Review each explanation. Save questions, report issues, retry mistakes and print to PDF. My progress lists earlier attempts and orders topics by performance. The leaderboard counts each student's first submission per paper. Demo identities are shared on that computer.
5. Plans simulates purchases with no real payment in local mode. Restarting preserves demo data. To start clean, stop the server and move exam-demo.db to a backup folder.

### Create a mock

1. Choose Admin demo on the home page. Open Studio → Patterns. Copy an existing pattern or enter a new one. Name each title with its post, recruitment year and stage. Exact topic spelling links sections with approved questions.
2. Paste authorised syllabus passages. Optional PDF input needs Poppler tools pdftotext and pdftoppm plus Tesseract English on PATH. Use trusted local PDFs only. Limits are 3 MB, 12 pages, OCR for sparse pages among the first four and 24,000 characters. Split longer documents and check the text. The files are processed temporarily. Preserve originals separately.
3. With paid AI explicitly enabled, extract a draft and compare every field to the notification, page references and corrigenda. Otherwise enter fields manually. Use the positive magnitude for minus. Only approve single-answer papers with four choices, one duration, uniform scoring and exact integer topic counts. Leave unsupported papers unpublished. The source field is visible to students. Never paste private information there.
4. In Generate choose the pattern, topic and reference text. Local mode produces arithmetic examples for Quantitative aptitude. In AI mode request one to five questions at a time. Independently solve them and verify sources even when both model passes agree. Edit the JSON and import as drafts. The same panel accepts a JSON array exported from Question bank. Key 0 means the first option. Use dollar delimiters for inline mathematics.
5. In Question bank inspect each source, solution and option. Select only verified items and set approved. Reported questions leave the pool for new papers. Previously published snapshots stay unchanged. Do not rely on automatic regrading.
6. In Publish pick the blueprint. Use Draft more for missing subjects. Specify one to ten papers, choose whether to allow reuse between them, and preview. Open each preview to inspect the paper and key. Enter a series title, release in Indian time, interval in days and optional premium access. Assemble and publish. Access is checked against server time. No scheduler daemon is needed for this release gate.
7. To try weekly releases with the small seed bank, enable reuse or add enough questions first. Use a separate student account to check access.

## Private staging

The following steps describe an isolated evaluation environment. Public deployment requires the hardening work in PROGRESS.md.

- Use a Node 24 Linux server with HTTPS, a single trusted reverse proxy that preserves Host and supplies the client IP, and a private PostgreSQL database. Copy .env.example to .env.local, set DEMO_MODE=false and configure DATABASE_URL, ADMIN_EMAIL and a unique long ADMIN_PASSWORD. Use an empty dedicated database with encrypted connections. Keep it outside public data APIs. A private schema is necessary if using Supabase PostgreSQL. The app uses direct SQL with server-managed sessions.
- Run npm ci, npm run build and npm start -- -H 127.0.0.1 behind the proxy. Run in the project directory with migration.sql present. At first request the idempotent schema is applied and the initial administrator created. Tables in a nonempty installation need controlled migrations. No sample questions are installed in PostgreSQL mode. Take encrypted backups before changes and rehearse restoring to an isolated database.
- For optional PDF extraction set ALLOW_PDF=yes only with isolated resource limits and the OCR dependencies. Paste text when these tools are unavailable. Never upload sensitive office records or unlicensed papers.
- To test paid AI in a private setup configure OPENAI_API_KEY, a compatible AI_MODEL and ALLOW_PAID_AI=yes. Use npm run dev -- -H 127.0.0.1 or the staging start command, not the demo launcher. Authorised passages and tutor inputs are sent to the provider. AI_DAILY_LIMIT is a rolling platform request count, not a currency cap. A generation may use two API calls. The tutor allows five per account per rolling day. Set provider limits and monitor usage before enabling. Set ALLOW_PAID_AI=no and restart to disable. Prompts are in lib/assist.ts.
- For Razorpay use test credentials only. Set RAZORPAY_KEY_ID starting with rzp_test_, RAZORPAY_KEY_SECRET and RAZORPAY_WEBHOOK_SECRET. In isolated HTTPS staging the webhook path is /api for payment.captured. Configure automatic capture in the sandbox. Verify activation, retries, pending payments and duplicate events using test data. Live keys are intentionally unsupported.
- Local demo service spend is ₹0 with existing equipment and internet. For a small private pilot, use an illustrative planning reserve of ₹1,000–3,000/month for hosting and storage plus a separate ₹500–2,000/month AI allowance. These are unverified budgeting assumptions, not vendor quotes or automatic limits. Domain, content review, communications, taxes, payment fees and support are additional. Estimate AI spend from actual input and output token counts multiplied by the provider's applicable rates. Assemble exams from existing approved questions to avoid generation costs on each attempt.

## Developer checks

Run npm test, npm run check, npm run lint and npm run build. The lint command checks Prettier formatting. For integration tests start a fresh disposable demo on port 3000 and in another terminal set CHROMIUM to a compatible Chromium executable and run npm run integration. The browser scripts use /tmp on Linux. Tests change local data and simulate expiry by editing a demo attempt. Never target real data. Optional OCR test uses node tests/pdf.mjs followed by paths to test PDFs containing the word Sample.
