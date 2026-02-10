# Timezone Support -- Feature PRD

## Problem & Context

The Scheduler app currently displays all times exactly as the organizer entered them, with no timezone context. When participants are in different timezones, they have to mentally convert times themselves -- which is error-prone and frustrating. This is especially common for remote teams and cross-timezone scheduling, which is arguably the hardest part of group scheduling.

## User Persona

Same as the core app: anyone coordinating a meeting across a group. This feature is most valuable when participants span multiple timezones (remote teams, friends in different cities, etc.).

## User Stories

1. As an organizer, I want to select my timezone when creating a poll so that the proposed times have clear timezone context.
2. As a participant, I want to see the proposed times automatically converted to my local timezone so that I know exactly when each slot is in my own time.
3. As a participant, I want to see which timezone the times are being displayed in so that I can confirm the conversion is correct.
4. As a participant, I want to manually change my display timezone so that I can override auto-detection if it gets it wrong.
5. As a participant or organizer viewing results, I want the times on the results grid to reflect my selected timezone so that the "best time" makes sense to me.

## MVP Scope Notes

### In scope
- Timezone selector on the Create Poll form (organizer picks their timezone)
- Auto-detect the participant's timezone via browser (Intl API)
- Display all times converted to the viewer's timezone on the Respond and Results screens
- Show the current display timezone clearly, with an option to change it
- Store the organizer's timezone with the poll (all times stored relative to organizer's timezone or as UTC)
- Handle date shifts correctly (e.g., 11 PM ET becomes 4 AM next day in London)

### Out of scope
- DST edge-case warnings (e.g., "this time falls during a DST transition") -- keep it simple
- Per-participant timezone storage on the backend (timezone selection is client-side only)
- Timezone abbreviation disambiguation (just use IANA timezone names, e.g., "America/New_York")
- Calendar file exports with timezone info (.ics)
- Recurring/repeating time slots across timezone boundaries

## Tech Constraints
- Web app, responsive for mobile web
- Must use IANA timezone database identifiers (e.g., "America/New_York", "Europe/London")
- Browser's `Intl.DateTimeFormat().resolvedOptions().timeZone` for auto-detection
- All times should be stored in UTC on the backend; convert on display
- No new backend dependencies required -- JS `Intl` API handles conversion natively
