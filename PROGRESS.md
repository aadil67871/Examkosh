# Build and launch checklist

This release is a private pilot. It covers the central MCQ workflow. The original brief is included as SPEC.md for further development.

## Milestones

1. Next.js, TypeScript, responsive homepage, local sign-up, login, server sessions, student/admin roles and SQLite demo work. PostgreSQL adapter and migration included. Custom CSS and native charts replace Tailwind, shadcn and Recharts. Supabase Auth and Storage are pending.
2. Five sample tests, 25 original practice questions, server scoring, strict deadline, autosave, reconnect, palette, flags, answer review, bookmarks and revision are implemented. The remaining catalogue is upcoming. No official exam pattern or recruitment date has been validated.
3. Studio supports immutable pattern copies, JSON question exchange, batch moderation, issue reports, approved-only assembly, shortage errors, preview and timed batch release. Reports quarantine future use only.
4. PDF and OCR extraction, local arithmetic drafts, optional OpenAI structured drafting and a separate blind solution pass are included. This uses the same provider twice. Lexical duplicate screening and human review remain necessary. Model agreement does not verify a fact.
5. Results, printable report, actual first-attempt rankings, topic history, retry and optional tutor included.
6. Plans use fixed prepaid durations. Local simulation plus test-only gateway order, verification and webhook code included. A batch can be scheduled with fixed day intervals. No live transactions.
7. Local build and the checks below passed. No external deployment or paid calls.

## Tests performed

- Fresh npm ci and demo startup on Linux with Node 24. Demo home API responded successfully. The Windows command file has not been run on Windows.
- TypeScript check, Prettier check, production Next build and seven unit tests passed.
- Chromium desktop and mobile tests passed. Student flow, answer recovery on reload, flagging, submission, retry, saving, simulated plan activation, admin generation, import, approval, preview and publication were exercised. A small mobile viewport was tested offline, reconnected and reloaded.
- API checks passed for registration and sign-in, student role denial, hidden solutions, rejected stale revisions, persisted answers, server expiry, repeat submission, rejected bogus payment, duplicate question rejection, invalid pattern and batch rejection, scheduled access and insufficient nonrepeating supply.
- Text PDF extraction and scanned English OCR passed on two synthetic one-page PDFs.
- PostgreSQL, hosted AI, Razorpay sandbox, provider outages, real notifications, accessibility audit, multi-user load, backups and deployment remain unverified.

## Before public use

- First verify every notification and question with subject experts. Expand format support for variable scoring, sectional timers, grouped passages, multi-select, numeric and descriptive exams. Add per-question timing and deeper revision scheduling.
- Implement complete role permissions, email verification, recovery, MFA, distributed throttling, document isolation, privacy controls, deletion/export workflows, consent, independent security review and database access policies. Keep public data APIs disabled. The current SQL implementation serialises transactions and is intended for light private use. Replace the global lock, add background workers, concurrency and restore tests, observability and safe schema upgrades before scaling.
- Add authoritative source validation, semantic duplication checks, general numerical validation, dispute resolution with rescoring, corrections and immutable editorial histories, full syllabus mapping, question bank Excel/CSV, recurring jobs, retry alerts, spend accounting and hard cost ceilings. The current AI and PDF actions run on request. The jobs table is reserved for future work.
- Add catalogue maintenance, editable plans and packages, support workflows, refunds, receipts, coupons, referrals, verified payment reconciliation, notifications, blogs, legal documents, richer analytics, offline study material and full PWA support. Evaluate compliant business operation and content rights before launch.
