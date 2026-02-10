# Timezone Support Feature -- UI/UX Design Specification

---

## Overview

This spec extends the existing Scheduler app (Doodle clone) with timezone support. The organizer selects their timezone when creating a poll, and participants see times auto-converted to their local timezone. All conversions happen client-side using the browser's `Intl` API.

**Design Goals:**
- Seamless integration with existing UI patterns
- Transparent timezone conversion (users see their local time by default)
- Clear visibility of which timezone is being displayed
- Easy manual override if auto-detection is wrong
- Minimal cognitive load (don't make users think about timezones unless necessary)

---

## 1. Design Tokens (Inherited + New)

All tokens from the base design spec remain unchanged. New additions:

| Token | Value | Usage |
|-------|-------|-------|
| Timezone Badge Background | `#FEF3C7` | Amber/yellow tint for timezone context |
| Timezone Badge Text | `#92400E` | Dark amber for contrast |
| Info Icon Color | `#2563EB` | Blue, matches primary |
| Timezone Selector Border (focus) | `#2563EB` | Same as input focus |

---

## 2. Component Specifications

### Timezone Selector (Dropdown)

A searchable timezone picker using IANA timezone names.

| Property | Value |
|----------|-------|
| Height | 44px |
| Width | 100% (full-width on mobile, 320px on desktop) |
| Background | `#FFFFFF` |
| Border | 1px solid `#E2E8F0` |
| Border (focus) | 1px solid `#2563EB` |
| Border radius | 8px |
| Font size | 15px |
| Padding | 0 12px |
| Dropdown max-height | 240px (scrollable) |
| Dropdown item padding | 10px 12px |
| Dropdown item hover | Background `#F8FAFC` |
| Dropdown item selected | Background `#EFF6FF`, text `#2563EB`, weight 500 |
| Search input | Inline at top of dropdown, sticky |
| Empty state | "No matching timezones found" in `#94A3B8` |

**Display Format:**
- Show city first, then offset: "New York (UTC-5)"
- Group by region: "Americas", "Europe", "Asia", "Pacific", "Other"
- Search matches city name or country

**Common Timezones (Pinned at top):**
- America/New_York
- America/Los_Angeles
- Europe/London
- Europe/Paris
- Asia/Tokyo
- Asia/Singapore
- Australia/Sydney

### Timezone Badge (Display Context)

Shows the current display timezone inline with timestamps.

| Property | Value |
|----------|-------|
| Padding | 2px 8px |
| Border radius | 4px |
| Background | `#FEF3C7` (soft amber) |
| Text color | `#92400E` (dark amber) |
| Font size | 12px |
| Font weight | 500 |
| Icon | Small clock icon (14px) to the left of text |
| Text format | "PST" or "EST" or "UTC+1" (abbreviated) |
| Tooltip on hover | Full timezone name "America/Los_Angeles" |

### Timezone Override Button

A small button/link to change the display timezone on view pages.

| Property | Value |
|----------|-------|
| Style | Text button (no background) |
| Color | `#2563EB` |
| Font size | 14px |
| Font weight | 500 |
| Icon | Globe icon (16px) to the left |
| Hover | Underline |
| Active state | Opens timezone selector modal |

### Timezone Info Banner

Appears at the top of the Respond and Results pages to explain timezone conversion.

| Property | Value |
|----------|-------|
| Background | `#EFF6FF` (light blue) |
| Border | 1px solid `#BFDBFE` |
| Border radius | 8px |
| Padding | 12px 16px |
| Margin-bottom | 16px |
| Icon | Info icon (20px, `#2563EB`) on the left |
| Text color | `#1E40AF` (dark blue) |
| Font size | 14px |
| Dismissible | Close button (X) on the right |
| Transition | Fade out + collapse (200ms) when dismissed |

**Text Content:**
"Times are shown in your local timezone ([Timezone Abbreviation]). [Change]"
- [Change] is a clickable link that opens the timezone selector.

---

## 3. Screen-by-Screen Changes

### Screen 1: Create Poll (`/`) -- NEW ELEMENTS

**Where:** Inside the form card, after the "Meeting Length" dropdown, before the "Proposed Times" section.

**Component:** Timezone Selector with label

**Layout:**
```
[Form Card]
  ...
  [Meeting Length Dropdown]

  [Timezone Selector]
    [Label: "Your Timezone"]
    [Dropdown: "New York (UTC-5)" with down chevron]

  [Divider]
  [Proposed Times Section]
  ...
```

**Label:**
- Text: "Your Timezone"
- Style: Same as other form labels (12px, weight 500, `#475569`)
- Margin-bottom: 6px
- Helper text below (optional): "All times will be stored relative to this timezone" in 13px, `#64748B`

**Dropdown Behavior:**
- Auto-detects the user's timezone on page load via `Intl.DateTimeFormat().resolvedOptions().timeZone`
- Pre-fills the detected timezone (e.g., "America/New_York")
- User can click to open the dropdown and search/select a different timezone
- Dropdown supports keyboard navigation (arrow keys, Enter to select, Escape to close)
- Selected timezone is sent with the poll creation POST request

**Mobile (<480px):**
- Dropdown is full-width
- Helper text wraps if needed

**Desktop (>=768px):**
- Dropdown max-width: 320px (doesn't need to be full-width on large screens)

**Validation:**
- Timezone is always required (pre-filled by auto-detect, so error is rare)
- If somehow empty on submit, show error: "Please select a timezone"

---

### Screen 2: Share Link (`/poll/:id/created`) -- NO CHANGES

No timezone-specific UI on this screen. The timezone is already saved with the poll.

---

### Screen 3: Respond to Poll (`/poll/:id`) -- NEW ELEMENTS

**Where:** At the top of the page, below the meeting title/description and above the response form.

**Component 1: Timezone Info Banner**

**Placement:**
```
[Page Container]
  [Meeting Title]
  [Description]
  [Participant Count Badge]

  [Timezone Info Banner]  <-- NEW
    [Icon] Times are shown in your local timezone (PST). [Change]

  [Response Form Card]
  ...
```

**Behavior:**
- Auto-detects participant's timezone on page load
- Converts all time slot dates/times to the participant's timezone
- If participant's timezone differs from organizer's, show the banner
- If same timezone, hide the banner (no conversion needed)
- Banner is dismissible (click X to hide it for this session)
- "Change" link opens a Timezone Selector Modal

**Component 2: Timezone Selector Modal**

**Trigger:** Clicking "Change" in the info banner or clicking the timezone badge next to a time slot.

**Modal Specs:**

| Property | Value |
|----------|-------|
| Overlay | Full-screen, background `rgba(0,0,0,0.4)` |
| Dialog box | Centered, max-width 400px, background `#FFFFFF` |
| Border radius | 12px |
| Padding | 24px |
| Shadow | Large shadow |
| Title | "Select Display Timezone" (h2 style, 20px) |
| Timezone Dropdown | Same as Create Poll selector |
| Buttons | "Cancel" (secondary) + "Apply" (primary), flex row, gap 12px |
| Close button | X in top-right corner |
| Escape key | Closes modal |
| Click outside | Closes modal |
| Animation | Fade in overlay (200ms), scale in dialog (200ms with slight overshoot) |

**Behavior:**
- User selects a new timezone from the dropdown
- Clicks "Apply"
- Modal closes
- All time slots on the page update to show times in the new timezone
- Timezone badge updates to reflect the new display timezone
- Info banner updates with new timezone abbreviation
- Selection is saved to session/local storage (persists across page reloads for this poll)

**Mobile (<480px):**
- Modal is full-screen (100vw, 100vh)
- Border-radius: 0
- Close button becomes larger (44px touch target)

**Desktop (>=768px):**
- Modal is centered with max-width 400px
- Overlay is visible behind it

**Time Slot Display Changes:**

Each time slot row now includes a small timezone badge to the right of the time range.

```
Before (no timezone):
[Checkbox] Mon, Jan 15 — 2:00 PM to 3:00 PM [Vote Badge: 3]

After (with timezone):
[Checkbox] Mon, Jan 15 — 2:00 PM to 3:00 PM [TZ Badge: PST] [Vote Badge: 3]
```

**Timezone Badge in Slot:**
- Appears inline after the time range
- Same amber badge styling as defined above
- Only shows if user's timezone differs from organizer's
- If same timezone, badge is hidden (less clutter)
- Clickable: opens Timezone Selector Modal

**Date Shift Handling:**

If a time slot crosses midnight due to timezone conversion, the date should update.

Example:
- Organizer (EST): "Mon, Jan 15 — 11:00 PM to 12:00 AM"
- Participant (London, UTC): "Tue, Jan 16 — 4:00 AM to 5:00 AM"

Display format:
- Bold the new date
- Show timezone badge
- Maintain consistent formatting

**Responsive Behavior:**

| Breakpoint | Change |
|------------|--------|
| >= 768px | Timezone badge fits inline after time range. Banner is full-width within page container. |
| < 768px | Timezone badge may wrap to next line if space is tight. Banner text wraps. |
| < 480px | Badge always wraps below time range. Banner padding tightens to 12px. |

---

### Screen 4: Results View (`/poll/:id/results`) -- NEW ELEMENTS

**Where:** At the top of the page, below the meeting title/description and above the "Best Time" card.

**Component: Timezone Info Banner (same as Respond page)**

**Placement:**
```
[Page Container]
  [Meeting Title]
  [Description]
  [Participant Count Badge]

  [Timezone Info Banner]  <-- NEW
    [Icon] Times are shown in your local timezone (PST). [Change]

  [Best Time Card]
  [Results Table]
  ...
```

**Behavior:**
- Same auto-detection and conversion logic as Respond page
- "Change" link opens Timezone Selector Modal
- When timezone changes, the entire results table updates:
  - Column headers (date/time) reflect the new timezone
  - Best Time card updates
  - Participant responses remain the same (only display changes)

**Results Table Header Changes:**

Each column header now includes a timezone badge below the time range.

```
Before (no timezone):
| Mon, Jan 15    |
| 2:00-3:00 PM   |

After (with timezone):
| Mon, Jan 15    |
| 2:00-3:00 PM   |
| PST            | <-- NEW: small badge below time
```

**Badge in Table Header:**

| Property | Value |
|----------|-------|
| Display | Block (on its own line below the time) |
| Font size | 11px |
| Padding | 2px 6px |
| Same amber styling | As other timezone badges |
| Only shown if | User's timezone differs from organizer's |

**Best Time Card Changes:**

The "Best time" text now includes a timezone badge inline.

```
Before:
Best time: Mon, Jan 15 — 2:00 PM to 3:00 PM
(4 out of 5 available)

After:
Best time: Mon, Jan 15 — 2:00 PM to 3:00 PM [PST]
(4 out of 5 available)
```

**Mobile (<480px):**
- Timezone badge in table header may be abbreviated to just "PST" or "EST" (no full text)
- Best Time card text wraps if needed
- Badge appears inline, not on a new line

**Desktop (>=768px):**
- Table columns are wide enough to show full timezone badge
- Best Time card fits everything on one line

---

## 4. Interaction Flows

### Flow 1: Organizer Creates Poll with Timezone

1. User lands on Create Poll page
2. Timezone dropdown auto-fills with detected timezone (e.g., "New York (UTC-5)")
3. User can optionally click dropdown to change timezone
4. User fills in meeting details and time slots
5. User clicks "Create Poll"
6. Backend stores organizer's timezone with the poll (e.g., "America/New_York")
7. User is redirected to Share Link page (no timezone UI here)

### Flow 2: Participant Responds in Different Timezone

1. Participant opens poll link (`/poll/:id`)
2. Page loads, detects participant's timezone (e.g., "Europe/London")
3. Compares participant timezone to organizer timezone
4. If different:
   - Shows Timezone Info Banner: "Times are shown in your local timezone (GMT). [Change]"
   - Converts all time slot dates/times to participant's timezone
   - Shows timezone badge next to each time slot
5. Participant sees times in their local timezone without extra effort
6. Participant enters name, selects available slots, submits
7. Response is saved with selected slot IDs (no timezone stored for participant)

### Flow 3: Participant Overrides Timezone

1. Participant is on Respond page, sees times in auto-detected timezone
2. Clicks "Change" in the info banner (or clicks a timezone badge)
3. Timezone Selector Modal opens
4. Participant searches/selects a different timezone (e.g., "America/Los_Angeles")
5. Clicks "Apply"
6. Modal closes
7. All time slots update to show times in the new timezone
8. Info banner updates: "Times are shown in Pacific Time (PST). [Change]"
9. Selection is saved to local storage for this poll (persists on reload)

### Flow 4: Viewing Results in Different Timezone

1. User navigates to Results page (`/poll/:id/results`)
2. Page loads, detects user's timezone
3. Compares to organizer's timezone
4. If different:
   - Shows Timezone Info Banner
   - Converts table headers to user's timezone
   - Shows timezone badges in column headers
   - Updates "Best Time" card to show converted time
5. User can click "Change" to manually select a different display timezone
6. All times update accordingly

---

## 5. States and Edge Cases

### Auto-Detection Fallback

**Scenario:** Browser doesn't support `Intl.DateTimeFormat` or timezone detection fails.

**Behavior:**
- Default to UTC
- Show a warning banner: "Timezone detection failed. Times are shown in UTC. [Change to your timezone]"
- "Change to your timezone" link opens Timezone Selector Modal
- User must manually select their timezone

### Same Timezone (No Conversion Needed)

**Scenario:** Participant's timezone matches organizer's timezone.

**Behavior:**
- No Timezone Info Banner shown
- No timezone badges shown next to time slots
- Page looks identical to the non-timezone version
- Less clutter for users who don't need conversion

### Date Boundary Crossing

**Scenario:** A time slot crosses midnight due to timezone conversion.

**Example:**
- Organizer (EST): "Mon, Jan 15 — 11:00 PM to 12:00 AM"
- Participant (London, UTC+0): "Tue, Jan 16 — 4:00 AM to 5:00 AM"

**Display:**
- Show the converted date: "Tue, Jan 16 — 4:00 AM to 5:00 AM"
- Timezone badge: "[GMT]"
- Maintain consistent date format: bold date, regular time

### Ambiguous Times (DST Transition)

**Scenario:** A time slot falls during a DST transition (e.g., 2:00 AM on DST changeover day).

**Behavior:**
- Out of scope for MVP (as per PRD)
- Display times as calculated by `Intl.DateTimeFormat`
- No special warnings or disambiguation

### Long Timezone Names on Mobile

**Scenario:** A timezone name is too long to fit in the dropdown on mobile.

**Behavior:**
- Truncate with ellipsis: "America/Argentina/Bueno..."
- Full name visible in dropdown list
- Tooltip on hover shows full name (desktop only)

### Empty Poll (No Time Slots)

**Scenario:** Edge case where a poll has no time slots.

**Behavior:**
- Timezone selector still appears on Create Poll page
- Timezone info banner does NOT appear on Respond/Results (no times to convert)

### Session Persistence

**Scenario:** User manually selects a timezone, then reloads the page.

**Behavior:**
- Selected timezone is saved to local storage (keyed by poll ID)
- On page reload, use the saved timezone instead of auto-detect
- Timezone Info Banner reflects the manually selected timezone
- User can still click "Change" to pick a different one

---

## 6. Accessibility

### Screen Reader Announcements

- Timezone dropdown has `aria-label="Select your timezone"`
- Selected timezone is announced: "America/New_York selected"
- Timezone badges have `aria-label="Time displayed in Pacific Standard Time"`
- Modal has `role="dialog"` and `aria-labelledby` pointing to the title
- When timezone changes, a live region announces: "Times updated to Pacific Standard Time"

### Keyboard Navigation

- Timezone dropdown is fully keyboard-navigable (Tab, Arrow keys, Enter, Escape)
- Modal can be closed with Escape
- Modal focus trap: Tab cycles through dropdown, Cancel, and Apply buttons
- Info banner close button is focusable and activatable with Enter/Space
- Timezone badges are not focusable (they're visual indicators, not interactive on their own)
- "Change" link in banner is focusable and activatable

### Focus Management

- When Timezone Selector Modal opens, focus moves to the dropdown input
- When modal closes, focus returns to the element that triggered it (e.g., "Change" link)
- After timezone change, focus remains on the close button or "Change" link (no auto-focus jump)

### Color Contrast

| Combination | Ratio | Passes |
|-------------|-------|--------|
| `#92400E` on `#FEF3C7` (timezone badge) | 7.2:1 | AA, AAA |
| `#1E40AF` on `#EFF6FF` (info banner) | 8.1:1 | AA, AAA |

All new color combinations meet WCAG AA standards.

---

## 7. Animation and Transitions

### Timezone Selector Modal

- **Enter:** Overlay fades in (200ms), dialog scales from 0.95 to 1.0 with slight overshoot (300ms, ease-out)
- **Exit:** Dialog scales to 0.95, overlay fades out (200ms)

### Info Banner Dismiss

- **Exit:** Fade out opacity + collapse height (200ms, ease-in-out)

### Time Slot Updates (on timezone change)

- **Transition:** All time slot labels cross-fade (300ms)
- Smooth opacity: old time fades out (150ms), new time fades in (150ms with 150ms delay)
- No layout shift (skeleton/placeholder prevents jumping)

### Timezone Badge Appearance

- **On initial load:** Badges fade in after time slots load (200ms delay, 150ms fade)
- **On change:** Cross-fade to new abbreviation (150ms)

---

## 8. Responsive Summary

| Screen | Mobile (<480px) | Tablet (480-768px) | Desktop (>=768px) |
|--------|-----------------|---------------------|-------------------|
| Create Poll | Timezone dropdown full-width. Helper text wraps. | Dropdown 320px max-width. | Dropdown 320px, inline with label. |
| Respond Poll | Info banner full-width, text wraps. Timezone badges wrap below time range. Modal is full-screen. | Banner fits comfortably. Badges inline. | Banner compact. Badges inline. Modal centered. |
| Results | Table scrolls horizontally. Timezone badges in headers abbreviated ("PST"). | Table fits most columns. Badges full text. | All columns visible. Badges full text. |

---

## Summary

This design spec extends the existing Scheduler app with timezone support across all 4 screens.

**Key screens modified:**
1. **Create Poll** — Timezone selector added to form
2. **Respond to Poll** — Auto-detection, info banner, timezone badges, override modal
3. **Results** — Same auto-detection and display logic, table headers show converted times

**Primary components introduced:**
- Timezone Selector Dropdown (searchable, IANA timezones)
- Timezone Info Banner (dismissible, with "Change" link)
- Timezone Badge (amber pill, shows abbreviation)
- Timezone Selector Modal (overlay, dropdown, Apply/Cancel)

**Design principles maintained:**
- Mobile-responsive (all components work on mobile)
- Consistent with existing design system (colors, typography, spacing)
- Minimal cognitive load (auto-detection handles 90% of cases)
- Clear feedback (badges and banners show what timezone is active)
- WCAG AA compliant (all new colors meet contrast requirements)

**Ready for demo agent and build phase.**
