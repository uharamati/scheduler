# Product Manager Agent Memory

## Project: Scheduler (formerly "Doodle") - Meeting Time Picker
- User wants a Doodle-clone for scheduling meetings
- Core flow: create poll with time slots -> share link -> participants vote -> see results
- User's philosophy: keep it simple, no accounts, no bloat
- Tech stack: Express + SQLite (better-sqlite3) backend, React + React Router + Vite frontend
- PRDs folder: `/Users/uri/Documents/claude-code/doodle/docs/prds/`
  - Core PRD: `docs/prds/PRD.md`
  - Timezone feature PRD: `docs/prds/PRD-TIMEZONE.md`
- Design specs folder: `/Users/uri/Documents/claude-code/doodle/docs/design-specs/`
  - Core design spec: `docs/design-specs/DESIGN-SPEC.md`
  - Timezone design spec: `docs/design-specs/DESIGN-SPEC-TIMEZONE.md`
- QA report: `docs/QA-REPORT.md`

## Feature History
- v1 (core): Poll creation, sharing, responding, results grid -- all without timezone handling
- v2 (timezone): Adding organizer timezone selection, auto-detect participant timezone, UTC storage, client-side conversion

## User Preferences
- Prefers concise PRDs (not enterprise-length docs)
- MVP-first mindset -- strip to essentials
- Multi-user apps need backend persistence (not local-storage-only)
- Timezone approach: store UTC on backend, convert on display client-side using Intl API (no heavy libs)
