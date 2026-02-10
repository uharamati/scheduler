# QA Playwright Tester Memory

## Project: Scheduler (formerly Doodle) Meeting Scheduler

### Docs Location
- PRDs: `docs/prds/` (PRD.md, PRD-TIMEZONE.md)
- Design specs: `docs/design-specs/` (DESIGN-SPEC.md, DESIGN-SPEC-TIMEZONE.md)
- QA report: `docs/QA-REPORT.md`

### App Implementation Details

**Checkbox Pattern:**
- App uses custom checkboxes with `role="checkbox"` on divs, NOT `<input type="checkbox">`
- Select with: `page.getByRole('checkbox')` or click the checkbox row directly
- Rows have class `.checkbox-row` and are clickable

**Form Validation:**
- Client-side validation exists but may not show inline errors immediately
- Some validation happens only on submit attempt

**API Endpoints:**
- GET `/api/polls/:id` - fetch poll data
- POST `/api/polls/:id/responses` - submit response
- POST `/api/polls` - create poll

### Test Patterns

**Creating a poll (with date grouping):**
```javascript
await page.goto('/');
await page.getByLabel('Meeting Title').fill('Test Meeting');

// Fill first date and time
const dateInputs = page.locator('input[type="date"]');
await dateInputs.first().fill('2026-02-15');
const timeInputs = page.locator('input[type="time"]');
await timeInputs.first().fill('14:00');

// Add second time to same date
await page.getByRole('button', { name: '+ Add time' }).first().click();
await timeInputs.nth(1).fill('16:00');

// Add another date
await page.getByRole('button', { name: '+ Add Another Date' }).click();
await dateInputs.nth(1).fill('2026-02-16');
await timeInputs.nth(2).fill('10:00');

await page.getByRole('button', { name: /create poll/i }).click();
```

**Selecting time slots (IMPORTANT):**
```javascript
// Use role="checkbox", not input[type="checkbox"]
const checkboxes = page.getByRole('checkbox');
await checkboxes.first().click();
```

**Timezone bar interaction (NEW UI):**
```javascript
// Timezone bar is a persistent bar at the top of Respond and Results pages
// Has class .tz-bar with inline dropdown (no modal)
await page.locator('.tz-selector__trigger').click();
// Search for timezone (use city name with spaces, not underscores)
await page.locator('.tz-selector__search').fill('New York');
await page.waitForTimeout(300); // Wait for search filter
// Select timezone (use .first() to avoid strict mode violations)
await page.locator('.tz-selector__item:has-text("New York")').first().click();
// Dropdown closes automatically after selection
```

**Day grouping on Respond page:**
```javascript
// Time slots are grouped by day with day headers
const dayGroups = page.locator('.day-group');
const dayHeader = dayGroups.first().locator('.day-group__header');
const slotsInDay = dayGroups.first().locator('.checkbox-row');
```

**Timezone abbreviations:**
- Browser may return different abbreviations (e.g., "JST" vs "GMT+9" for Tokyo)
- Tests should be flexible and accept multiple valid abbreviations

### Issues Found and Fixed

**Core App (v1):**
1. ✅ FIXED: Meeting title not displayed on share link page
2. ✅ FIXED: End time validation not blocking submission
3. ✅ FIXED: End time input missing error styling
4. ✅ All core tests passing (43/43)

**Timezone Feature (Updated UI - Feb 2026):**
1. ✅ All timezone tests passing (8/8)
2. ✅ Persistent timezone bar at top of Respond and Results pages
3. ✅ Inline dropdown selector (no modal)
4. ✅ Time slots grouped by day with day headers
5. ✅ Timezone conversion working correctly across all pages
6. ✅ Date boundary crossing handled correctly (e.g., NYC 11 PM becomes Tokyo next day)
7. ✅ Timezone persistence in localStorage working

**Date Grouping Feature (Feb 2026):**
1. ✅ All 5 tests passing
2. ✅ Create Poll page now uses `.date-group-card` containers
3. ✅ Each date card has multiple time inputs
4. ✅ "+ Add time" button adds time to same date
5. ✅ "+ Add Another Date" button adds new date card
6. ✅ Remove buttons work correctly (class `.time-slot-row__remove`)
7. ✅ Data flattening on submit works (dateGroups → timeSlots)

### Testing Philosophy
- **Minimal flow testing only**: Only test the new/changed feature and anything that may break because of it
- Do NOT re-test the entire app — only paths affected by the new feature
- Keep test count low and focused
- **Failure reports**: When tests fail, save a short report to `docs/qa-reports/` with a timestamped filename (e.g., `2026-02-10-timezone-failures.md`). Include: what failed, why, and what needs fixing.

### Test Infrastructure

- Playwright config: `/Users/uri/Documents/claude-code/doodle/playwright.config.js`
- Base URL: `http://localhost:5173`
- Web server auto-starts with tests
- Tests in: `/Users/uri/Documents/claude-code/doodle/tests/`
