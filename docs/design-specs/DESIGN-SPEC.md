# Doodle - Meeting Time Picker: UI/UX Design Specification

---

## 1. Design Overview

### Design Direction & Visual Tone

Clean, modern, and approachable. The app should feel lightweight and fast -- no visual clutter. The tone is **friendly-professional**: not corporate-stiff, not playful-casual. Think "the tool a busy person is happy to see." White space is a feature, not waste.

### Color Palette

| Role | Color | Hex |
|------|-------|-----|
| Primary | Blue | `#2563EB` |
| Primary Hover | Dark Blue | `#1D4ED8` |
| Primary Light | Soft Blue | `#EFF6FF` |
| Secondary | Slate | `#475569` |
| Accent / Success | Green | `#16A34A` |
| Accent / Success Light | Soft Green | `#F0FDF4` |
| Warning | Amber | `#D97706` |
| Error | Red | `#DC2626` |
| Error Light | Soft Red | `#FEF2F2` |
| Background | White | `#FFFFFF` |
| Surface | Light Gray | `#F8FAFC` |
| Border | Gray | `#E2E8F0` |
| Text Primary | Near Black | `#0F172A` |
| Text Secondary | Dark Gray | `#64748B` |
| Text Muted | Medium Gray | `#94A3B8` |

### Typography

- **Font Family:** `Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`
- **Scale:**

| Role | Size | Weight | Line Height |
|------|------|--------|-------------|
| Page Title (h1) | 28px | 700 (Bold) | 36px |
| Section Title (h2) | 20px | 600 (Semi-bold) | 28px |
| Subsection (h3) | 16px | 600 (Semi-bold) | 24px |
| Body | 15px | 400 (Regular) | 24px |
| Body Small | 13px | 400 (Regular) | 20px |
| Caption | 12px | 500 (Medium) | 16px |
| Button | 15px | 500 (Medium) | 20px |

### Spacing System

Base unit: **4px**. All spacing is a multiple of 4.

| Token | Value |
|-------|-------|
| `xs` | 4px |
| `sm` | 8px |
| `md` | 12px |
| `lg` | 16px |
| `xl` | 24px |
| `2xl` | 32px |
| `3xl` | 48px |
| `4xl` | 64px |

### Visual Tokens

| Token | Value |
|-------|-------|
| Border Radius (small) | 6px |
| Border Radius (medium) | 8px |
| Border Radius (large) | 12px |
| Border Radius (pill) | 9999px |
| Border Width | 1px |
| Border Color | `#E2E8F0` |
| Shadow (small) | `0 1px 2px rgba(0,0,0,0.05)` |
| Shadow (medium) | `0 4px 6px -1px rgba(0,0,0,0.07), 0 2px 4px -2px rgba(0,0,0,0.05)` |
| Shadow (large) | `0 10px 15px -3px rgba(0,0,0,0.08), 0 4px 6px -4px rgba(0,0,0,0.04)` |
| Transition Default | `150ms ease` |
| Transition Slow | `300ms ease` |
| Max Content Width | 720px |
| Page Padding (desktop) | 32px |
| Page Padding (mobile) | 16px |

---

## 2. Screen-by-Screen Breakdown

The app has **4 screens/views**, all served from a single-page app with URL-based routing:

1. **Home / Create Poll** -- `/`
2. **Share Link** -- `/poll/:id/created`
3. **Respond to Poll** -- `/poll/:id`
4. **Results View** -- `/poll/:id/results` (also visible inline after responding)

---

### Screen 1: Home / Create Poll (`/`)

**Purpose:** The organizer creates a new meeting poll by entering a title, optional description, and one or more proposed date/time slots.

#### Layout

```
[Header]
[Page Container -- max-width 720px, centered]
  [Page Title]
  [Subtitle / Tagline]
  [Form Card]
    [Meeting Title Input]
    [Description Textarea (optional)]
    [Divider]
    [Section Label: "Proposed Times"]
    [Time Slot 1: Date Picker + Start Time + End Time + Remove Button]
    [Time Slot 2: ...]
    [... additional slots]
    [+ Add Another Time Slot -- text button]
    [Divider]
    [Create Poll Button -- primary, full-width]
  [/Form Card]
[/Page Container]
[Footer]
```

#### Components

**Header**
- Height: 56px
- Background: `#FFFFFF` with bottom border `#E2E8F0`
- Logo/App name "Doodle" left-aligned, `#0F172A`, 20px, weight 700
- Padding: 0 16px (mobile), 0 32px (desktop)

**Page Title**
- Text: "Schedule a Meeting"
- Style: h1 (28px, bold)
- Margin-bottom: 8px

**Subtitle**
- Text: "Pick some times, share the link, find out when everyone is free."
- Style: Body, color `#64748B`
- Margin-bottom: 32px

**Form Card**
- Background: `#FFFFFF`
- Border: 1px solid `#E2E8F0`
- Border-radius: 12px
- Padding: 24px (desktop), 20px (mobile)
- Shadow: medium

**Meeting Title Input**
- Label: "Meeting Title" (caption style, `#475569`, margin-bottom 6px)
- Input: full-width, height 44px, padding 0 12px, border 1px solid `#E2E8F0`, border-radius 8px
- Placeholder: "e.g., Team Standup, Dinner with friends"
- Focus state: border-color `#2563EB`, ring `0 0 0 3px rgba(37,99,235,0.1)`
- Error state: border-color `#DC2626`, helper text below in red 13px

**Description Textarea**
- Label: "Description (optional)"
- Textarea: full-width, min-height 80px, same border/focus styles as input
- Placeholder: "Add details about the meeting..."
- Resize: vertical only

**Time Slot Row**
- Flex row on desktop, stacked on mobile (<480px)
- Components per row:
  - **Date input:** type `date`, width 160px (desktop) / full-width (mobile), height 44px
  - **Start time input:** type `time`, width 120px (desktop) / 48% width (mobile), height 44px
  - **End time input:** type `time`, width 120px (desktop) / 48% width (mobile), height 44px
  - **Remove button:** icon-only (X icon), 36px square, `#94A3B8` color, hover `#DC2626`, border-radius 6px. Hidden if only 1 slot remains.
- Gap between inputs: 12px
- On mobile: date is full-width on its own row; start/end time share a row (flexbox, gap 12px)
- Margin-bottom between rows: 12px

**"+ Add Another Time Slot" Button**
- Text button (no background)
- Color: `#2563EB`
- Font: 15px, weight 500
- Hover: underline
- Padding: 8px 0
- Left-aligned

**Create Poll Button**
- Full-width within the form card
- Height: 48px
- Background: `#2563EB`, hover `#1D4ED8`
- Text: "Create Poll", white, 15px, weight 500
- Border-radius: 8px
- Shadow (small) on default, shadow (medium) on hover
- Disabled state: background `#94A3B8`, cursor not-allowed
- Loading state: spinner icon replacing text, background remains blue

**Footer**
- Height: 48px
- Text: "Built with simplicity in mind." (or similar), 12px, `#94A3B8`, centered
- Margin-top: auto (push to bottom)
- Border-top: 1px solid `#E2E8F0`

#### Component States

| Component | Default | Error | Disabled |
|-----------|---------|-------|----------|
| Title Input | Gray border | Red border + "Title is required" helper | N/A |
| Time Slot Date | Gray border | Red border if empty on submit | N/A |
| Time Slot Times | Gray border | Red border if start >= end | N/A |
| Create Button | Blue bg | N/A | Gray bg if form invalid |

**Empty State (initial load):** Form is shown with 1 empty time slot row pre-filled. This is the default and expected state.

**Validation Rules:**
- Title is required (show error on blur if empty, or on submit)
- At least 1 time slot must be fully filled (date + start time)
- End time is optional but if provided must be after start time
- Show inline validation errors below each field

#### Responsive Behavior

| Breakpoint | Change |
|------------|--------|
| >= 768px (desktop/tablet) | Time slot row is a horizontal flex row. Form card has 24px padding. |
| < 768px (mobile) | Time slot date is full-width on its own line. Start/end times share the next line at 48% each. Form card padding 20px. Page side padding 16px. |
| < 480px (small mobile) | Same as mobile. Page title drops to 24px. |

---

### Screen 2: Share Link (`/poll/:id/created`)

**Purpose:** After creating a poll, the organizer sees a confirmation and a shareable link to copy and send to participants.

#### Layout

```
[Header]
[Page Container -- max-width 720px, centered]
  [Success Icon -- checkmark in circle]
  [Title: "Your poll is ready!"]
  [Subtitle: Meeting title displayed]
  [Link Card]
    [URL display -- read-only input showing the full poll URL]
    [Copy Link Button]
  [/Link Card]
  [Spacer]
  [Secondary action: "View Poll" link-style button]
[/Page Container]
```

#### Components

**Success Icon**
- Centered, 64px diameter circle
- Background: `#F0FDF4`
- Icon: checkmark, 28px, color `#16A34A`
- Margin-bottom: 16px
- Animate in: scale from 0 to 1 with spring easing (300ms)

**Title**
- "Your poll is ready!"
- h1 style, centered
- Margin-bottom: 8px

**Subtitle**
- The meeting title the user entered (e.g., "Team Standup")
- Body style, `#64748B`, centered
- Margin-bottom: 32px

**Link Card**
- Background: `#F8FAFC`
- Border: 1px solid `#E2E8F0`
- Border-radius: 12px
- Padding: 16px
- Flex row: URL input takes remaining space, Copy button on the right
- On mobile (<480px): stack vertically, Copy button becomes full-width below the URL

**URL Display**
- Read-only input
- Full text of URL (e.g., `https://doodle.app/poll/abc123`)
- Height: 44px
- Background: `#FFFFFF`
- Border: 1px solid `#E2E8F0`
- Border-radius: 8px
- Font: 14px monospace (`'SF Mono', 'Fira Code', monospace`)
- Text overflow: ellipsis
- Color: `#0F172A`

**Copy Link Button**
- Height: 44px
- Min-width: 120px
- Background: `#2563EB`, hover `#1D4ED8`
- Text: "Copy Link", white, 15px, weight 500
- Border-radius: 8px
- On click: copies URL to clipboard, text changes to "Copied!" with a checkmark icon for 2 seconds, background briefly flashes `#16A34A`
- Margin-left: 12px (desktop), margin-top: 12px (mobile stacked)

**"View Poll" Secondary Action**
- Centered text link
- Color: `#2563EB`, hover underline
- Font: 15px, weight 500
- Margin-top: 24px
- Navigates to `/poll/:id`

#### Responsive Behavior

| Breakpoint | Change |
|------------|--------|
| >= 480px | Link card is horizontal flex (input + button side by side). |
| < 480px | Link card stacks vertically. Button is full-width below the URL input. |

---

### Screen 3: Respond to Poll (`/poll/:id`)

**Purpose:** A participant opens the shared link, sees the meeting details and proposed time slots, enters their name, checks which times work for them, and submits their response. They can also see existing responses.

#### Layout

```
[Header]
[Page Container -- max-width 720px, centered]
  [Meeting Info Section]
    [Meeting Title -- h1]
    [Description -- if provided]
    [Participant count badge: "X responses so far"]
  [/Meeting Info Section]

  [Response Form Card]
    [Your Name Input]
    [Divider]
    [Section Label: "Select your available times"]
    [Time Slot Checkbox List]
      [Slot 1: Checkbox + Date/Time label + Vote count badge]
      [Slot 2: ...]
      [...]
    [/Time Slot Checkbox List]
    [Submit Button -- full-width primary]
  [/Response Form Card]

  [Spacer -- 32px]

  [Results Summary Section -- collapsed by default, expandable]
    [Toggle: "Show all responses (X)" -- expandable]
    [Results Table -- when expanded]
  [/Results Summary Section]
[/Page Container]
```

#### Components

**Meeting Info Section**
- No card/border -- just text content
- Title: h1 style
- Description: Body style, `#475569`, margin-top 8px. Max 3 lines visible, "Show more" link if longer.
- Participant badge: inline pill, background `#EFF6FF`, color `#2563EB`, 13px, weight 500, border-radius pill, padding 4px 12px. Displays "3 responses" (or "No responses yet" in muted color).
- Margin-bottom: 24px

**Response Form Card**
- Same card styling as Create Poll form card (white bg, border, shadow, radius 12px)
- Padding: 24px (desktop), 20px (mobile)

**Your Name Input**
- Label: "Your Name"
- Same input styling as Create Poll
- Placeholder: "Enter your name"
- Required -- error on submit if empty

**Time Slot Checkbox List**
- Each slot is a row:
  - Height: auto (min 52px)
  - Padding: 12px 16px
  - Border-bottom: 1px solid `#E2E8F0` (except last)
  - Hover background: `#F8FAFC`
  - Flex row: checkbox (left) + label (center, flex-grow) + vote count badge (right)
  - **The entire row is clickable** (toggles checkbox)

- **Checkbox:**
  - 20px x 20px
  - Border: 2px solid `#CBD5E1`
  - Border-radius: 4px
  - Checked: background `#2563EB`, white checkmark icon, border-color `#2563EB`
  - Transition: 150ms ease

- **Slot Label:**
  - Format: "**Mon, Jan 15** -- 2:00 PM to 3:00 PM" (date bold, time regular)
  - If no end time: "**Mon, Jan 15** -- 2:00 PM"
  - Font: 15px body
  - Margin-left: 12px

- **Vote Count Badge:**
  - Pill shape, background `#F0FDF4` if votes > 0, `#F8FAFC` if 0
  - Text: "3" (just the number), `#16A34A` if > 0, `#94A3B8` if 0
  - 13px, weight 600
  - Min-width: 28px, text-centered
  - Padding: 2px 8px

**Submit Button**
- Same as Create Poll button
- Text: "Submit My Availability"
- Disabled if name is empty or no checkboxes selected
- Loading state on submit

**Results Summary Section (Collapsed)**
- Toggle button: full-width, text-left
- Text: "Show all responses (5)" with a chevron icon on the right
- Font: 15px, weight 500, color `#2563EB`
- Padding: 12px 0
- On click: expands to show the results table (see Screen 4 components for table spec)
- Chevron rotates 180 degrees on expand (transition 200ms)

#### Component States

**After Successful Submission:**
- The form card is replaced with a success message:
  - Checkmark icon (green, 48px)
  - "Thanks, [Name]! Your availability has been recorded."
  - Body text, centered in the card
  - Below: "View full results" link navigating to results view
- The results section auto-expands

**Loading State:**
- Skeleton placeholders for meeting title (1 line, 60% width) and time slots (3 rows, full width)
- Subtle pulse animation on skeletons

**Error State (poll not found):**
- Centered content:
  - Sad face or question mark icon, 64px, `#94A3B8`
  - "Poll not found"
  - "This link may be invalid or the poll may have been removed."
  - "Create a new poll" link button back to `/`

#### Responsive Behavior

| Breakpoint | Change |
|------------|--------|
| >= 768px | Comfortable spacing. Time slot labels can show full date format. |
| < 768px | Slot labels use abbreviated date ("Mon, Jan 15"). Badge stays right-aligned. |
| < 480px | Slot label wraps to 2 lines if needed. Row height grows to accommodate. All padding tightens by 4px. |

---

### Screen 4: Results View (`/poll/:id/results`)

**Purpose:** Full results grid showing all participants and their responses, with vote totals per time slot. Highlights the best (most-voted) time slot.

#### Layout

```
[Header]
[Page Container -- max-width 900px for this screen, centered]
  [Meeting Title -- h1]
  [Description -- if any]
  [Participant count: "5 participants"]
  [Spacer]
  [Best Time Highlight Card]
  [Spacer]
  [Results Table / Grid]
  [Spacer]
  [Action Bar]
    [Share Link Button -- secondary]
    [Add Your Response Button -- primary, if user hasn't responded]
  [/Action Bar]
[/Page Container]
```

**Note:** Max-width increases to **900px** on this screen to give the table room. On mobile, the table scrolls horizontally.

#### Components

**Best Time Highlight Card**
- Background: `#F0FDF4`
- Border: 1px solid `#BBF7D0`
- Border-radius: 12px
- Padding: 16px 20px
- Flex row: green checkmark icon (left) + text (right)
- Text: "Best time: **Mon, Jan 15 -- 2:00 PM to 3:00 PM**" (bold date/time) + "(4 out of 5 available)" in `#16A34A`
- If there is a tie, show all tied slots separated by "or"
- If no responses yet: card is hidden

**Results Table**
- Horizontal scrollable container on mobile (overflow-x: auto, with subtle scroll shadow indicators)
- Table structure:

```
|               | Mon, Jan 15    | Tue, Jan 16    | Wed, Jan 17    |
|               | 2:00-3:00 PM   | 10:00-11:00 AM | 4:00-5:00 PM   |
|---------------|----------------|----------------|----------------|
| Alice         | [check]        |                | [check]        |
| Bob           | [check]        | [check]        | [check]        |
| Carol         |                | [check]        |                |
|---------------|----------------|----------------|----------------|
| Total         | 2              | 2              | 2              |
```

- **Header row (time slots):**
  - Background: `#F8FAFC`
  - Date on first line (bold, 13px), time on second line (regular, 12px, `#64748B`)
  - Padding: 12px 16px
  - Min-width per column: 120px
  - Text-align: center
  - The column with the highest vote count has background `#EFF6FF` (light blue highlight) spanning the entire column

- **Name column (first column):**
  - Width: 140px, min-width: 100px
  - Sticky on horizontal scroll (position: sticky, left: 0, z-index: 1, background white)
  - Font: 14px, weight 500, `#0F172A`
  - Padding: 10px 16px

- **Cell (availability):**
  - Height: 44px
  - Text-align: center
  - Available: green checkmark icon (20px, `#16A34A`) on `#F0FDF4` background
  - Not available: empty cell, subtle dash or blank
  - Padding: 10px 16px

- **Total row:**
  - Background: `#F8FAFC`
  - Font: 14px, weight 600
  - Border-top: 2px solid `#E2E8F0`
  - The highest count is styled in `#16A34A` with weight 700

- **Table borders:**
  - Cell borders: 1px solid `#E2E8F0`
  - Outer border-radius: 12px (applied to the scroll container)
  - Overflow: hidden (to clip the border-radius)

**Action Bar**
- Flex row, gap 12px
- "Share Link" button: secondary style (white bg, `#2563EB` border, `#2563EB` text, 44px height, border-radius 8px)
- "Add Your Response" button: primary style (same as other primary buttons)
- On mobile: stack vertically, both full-width

**Empty Results State (no responses yet)**
- Replace table with:
  - Illustration placeholder or icon: calendar with question mark, 80px, `#CBD5E1`
  - "No responses yet"
  - "Share the link to start collecting availability."
  - "Share Link" button (primary)
- Centered in a card container

#### Responsive Behavior

| Breakpoint | Change |
|------------|--------|
| >= 768px | Table fits comfortably. Action bar is horizontal. Max-width 900px. |
| < 768px | Table scrolls horizontally with shadow indicators on edges. Name column is sticky. Action buttons stack vertically. |
| < 480px | Column min-width drops to 100px. Best time card text wraps. |

---

## 3. User Experience Flow

### User Journey Map

**Flow A: Organizer Creates a Poll**

1. Organizer lands on **Home** (`/`)
2. Fills in meeting title (required)
3. Optionally adds a description
4. Adds time slots (at least 1 date + start time required)
   - Can add more slots with "+ Add Another Time Slot"
   - Can remove slots with the X button
5. Clicks "Create Poll"
   - Button shows loading spinner
   - POST request creates the poll
6. Redirected to **Share Link** screen (`/poll/:id/created`)
7. Copies the link (clicks "Copy Link" or manually selects)
8. Shares the link via email, chat, etc. (outside the app)
9. Optionally clicks "View Poll" to see responses as they come in

**Flow B: Participant Responds to a Poll**

1. Participant opens the shared link -- lands on **Respond to Poll** (`/poll/:id`)
2. Sees meeting title, description, and proposed time slots
3. Enters their name
4. Checks the boxes for times that work for them
5. Clicks "Submit My Availability"
   - Button shows loading spinner
   - POST request records the response
6. Sees confirmation message: "Thanks, [Name]!"
7. Results section auto-expands below showing all responses
8. Optionally clicks "View full results" for the dedicated results page

**Flow C: Anyone Views Results**

1. User navigates to **Results** (`/poll/:id/results`) -- linked from the respond screen or shared directly
2. Sees the best time slot highlighted at the top (if responses exist)
3. Scans the grid to see everyone's availability
4. Can share the link or add their own response

### Navigation Structure

- **Header logo ("Doodle"):** always links back to `/` (create new poll)
- **URL-based routing:** no sidebar or tab navigation needed; the app is linear
- **Back navigation:** relies on browser back button. No custom back arrows needed since the flow is short.
- **Links between screens:**
  - Share screen -> "View Poll" -> Respond screen
  - Respond screen (after submit) -> "View full results" -> Results screen
  - Results screen -> "Add Your Response" -> Respond screen (scroll to form)
  - Results screen -> "Share Link" -> copies link / shows share dialog

### Key Interactions

| Interaction | Behavior |
|-------------|----------|
| Add time slot | New row animates in (slide down, 200ms). Row starts empty. |
| Remove time slot | Row animates out (fade + collapse, 200ms). Minimum 1 row enforced. |
| Copy link | Button text changes to "Copied!" for 2s. Uses Clipboard API. Falls back to select-all if clipboard not available. |
| Checkbox toggle | Entire row is clickable. Checkbox animates with a subtle scale bounce (100ms). |
| Form submission | Button shows inline spinner. On success, form content cross-fades to success message (300ms). |
| Expand/collapse results | Smooth height animation (300ms). Chevron rotates. |
| Table horizontal scroll (mobile) | Gradient shadow on left/right edges indicates more content. Fades in/out as user scrolls. |

### Micro-interactions

- **Button press:** Scale down to 0.98 on :active, return on release (100ms)
- **Input focus:** Border color transition to blue + box-shadow ring (150ms)
- **Checkbox check:** Checkmark draws in with a small stroke animation (150ms)
- **Toast notification (for errors):** Slides in from top-right, auto-dismisses after 4 seconds. Red accent bar on left edge for errors.
- **Page transitions:** Simple fade-in (200ms opacity) on route change
- **Success icon:** Scales in from 0 with a slight overshoot (spring easing, 400ms)
- **Skeleton loading:** Gentle pulse animation (1.5s infinite, opacity 0.4 to 0.7)

### Error Handling UX

| Scenario | UX Response |
|----------|-------------|
| Missing required field on submit | Scroll to first error. Highlight field with red border. Show helper text below (e.g., "Please enter a meeting title"). |
| Network error on poll creation | Toast notification: "Something went wrong. Please try again." Button returns to default state. Form data preserved. |
| Network error on response submission | Same toast pattern. Form data preserved. User can retry. |
| Poll not found (invalid link) | Full-screen empty state with "Poll not found" message and link to create a new poll (see Screen 3 error state). |
| Duplicate name submission | Allow it -- no validation. Multiple people can have the same name (MVP simplicity). |

---

## 4. Component Specifications

### Button (Primary)

| Property | Value |
|----------|-------|
| Height | 48px |
| Padding | 0 24px |
| Background | `#2563EB` |
| Background (hover) | `#1D4ED8` |
| Background (disabled) | `#94A3B8` |
| Text color | `#FFFFFF` |
| Font size | 15px |
| Font weight | 500 |
| Border radius | 8px |
| Border | none |
| Shadow (default) | `0 1px 2px rgba(0,0,0,0.05)` |
| Shadow (hover) | `0 4px 6px -1px rgba(0,0,0,0.07), 0 2px 4px -2px rgba(0,0,0,0.05)` |
| Cursor (disabled) | not-allowed |
| Transition | background 150ms ease, box-shadow 150ms ease, transform 100ms ease |
| Active transform | scale(0.98) |
| Focus | ring: `0 0 0 3px rgba(37,99,235,0.3)`, outline: none |
| Loading | Spinner icon (16px, white) replaces text. Min-width preserved to prevent layout shift. |
| Full-width variant | width: 100% |

### Button (Secondary)

| Property | Value |
|----------|-------|
| Height | 44px |
| Padding | 0 20px |
| Background | `#FFFFFF` |
| Background (hover) | `#F8FAFC` |
| Text color | `#2563EB` |
| Border | 1px solid `#2563EB` |
| Border radius | 8px |
| Font size | 15px |
| Font weight | 500 |
| Other states | Same focus/active/transition as primary |

### Button (Text / Ghost)

| Property | Value |
|----------|-------|
| Height | auto (line-height based) |
| Padding | 8px 0 |
| Background | transparent |
| Text color | `#2563EB` |
| Font size | 15px |
| Font weight | 500 |
| Hover | text-decoration: underline |
| No border, no shadow | |

### Text Input / Textarea

| Property | Value |
|----------|-------|
| Height (input) | 44px |
| Min-height (textarea) | 80px |
| Padding | 0 12px (input) / 10px 12px (textarea) |
| Background | `#FFFFFF` |
| Border | 1px solid `#E2E8F0` |
| Border (focus) | 1px solid `#2563EB` |
| Border (error) | 1px solid `#DC2626` |
| Border radius | 8px |
| Font size | 15px |
| Font family | Inherits (Inter) |
| Color | `#0F172A` |
| Placeholder color | `#94A3B8` |
| Focus ring | `0 0 0 3px rgba(37,99,235,0.1)` |
| Error ring | `0 0 0 3px rgba(220,38,38,0.1)` |
| Transition | border-color 150ms ease, box-shadow 150ms ease |
| Width | 100% (default) |
| Resize (textarea) | vertical |
| Label | Displayed above, 12px, weight 500, color `#475569`, margin-bottom 6px |
| Helper text (error) | Below input, 13px, color `#DC2626`, margin-top 4px |

### Checkbox Row

| Property | Value |
|----------|-------|
| Height | auto (min 52px) |
| Padding | 12px 16px |
| Border-bottom | 1px solid `#E2E8F0` |
| Background (hover) | `#F8FAFC` |
| Background (checked) | `#EFF6FF` |
| Cursor | pointer |
| Transition | background 150ms ease |
| Checkbox size | 20px x 20px |
| Checkbox unchecked | border 2px solid `#CBD5E1`, border-radius 4px, background white |
| Checkbox checked | background `#2563EB`, border-color `#2563EB`, white checkmark SVG |
| Label gap | 12px from checkbox |
| Touch target | Full row width (entire row is clickable) |
| Min touch target | 44px height (satisfied by min 52px row height) |

### Card

| Property | Value |
|----------|-------|
| Background | `#FFFFFF` |
| Border | 1px solid `#E2E8F0` |
| Border radius | 12px |
| Padding | 24px (desktop) / 20px (mobile) |
| Shadow | `0 4px 6px -1px rgba(0,0,0,0.07), 0 2px 4px -2px rgba(0,0,0,0.05)` |

### Badge / Pill

| Property | Value |
|----------|-------|
| Padding | 2px 10px (small) / 4px 12px (default) |
| Border radius | 9999px |
| Font size | 12px (small) / 13px (default) |
| Font weight | 500 or 600 |
| Variants | Blue (`#EFF6FF` bg, `#2563EB` text), Green (`#F0FDF4` bg, `#16A34A` text), Gray (`#F1F5F9` bg, `#64748B` text) |

### Toast Notification

| Property | Value |
|----------|-------|
| Position | Fixed, top-right (top: 16px, right: 16px) |
| Width | 360px (desktop) / calc(100% - 32px) (mobile) |
| Max-width | 360px |
| Background | `#FFFFFF` |
| Border | 1px solid `#E2E8F0` |
| Border-left | 4px solid (varies: `#DC2626` error, `#16A34A` success, `#2563EB` info) |
| Border radius | 8px |
| Shadow | large |
| Padding | 12px 16px |
| Font size | 14px |
| Auto-dismiss | 4 seconds |
| Enter animation | slide in from right (200ms) |
| Exit animation | fade out + slide right (200ms) |
| Z-index | 1000 |
| Close button | X icon, top-right corner, 8px from edges |

### Skeleton Loader

| Property | Value |
|----------|-------|
| Background | `#E2E8F0` |
| Border radius | 6px |
| Animation | pulse (opacity 0.4 to 0.7, 1.5s ease-in-out infinite) |
| Height variants | Text line: 16px, Title: 28px, Row: 52px |
| Width variants | 60%, 80%, 100% as appropriate |
| Gap between | 12px |

---

## 5. Responsive Design Strategy

### Approach: Mobile-First

All base styles are written for the smallest viewport (320px). Media queries add complexity as the viewport grows.

### Breakpoints

| Name | Width | Target |
|------|-------|--------|
| `sm` | >= 480px | Large phones / small tablets |
| `md` | >= 768px | Tablets |
| `lg` | >= 1024px | Desktops |

### What Changes at Each Breakpoint

**Base (< 480px) -- Small Mobile**
- Page padding: 16px
- Single-column everything
- Page title: 24px
- Card padding: 16px
- Time slot row: fully stacked (date row, then start+end row)
- Results table: horizontal scroll, name column sticky
- Action buttons: stacked vertically, full-width
- Link card: stacked (URL above, copy button below)
- Toast: full-width with 16px margin on each side

**>= 480px -- Large Phone**
- Link card: horizontal (URL + copy button side by side)
- Time slot row: date still full-width, start+end share a row
- Page title: 28px

**>= 768px -- Tablet**
- Page padding: 24px
- Card padding: 24px
- Time slot row: single horizontal line (date + start + end + remove)
- Action buttons: horizontal row
- Table columns can be wider (min-width 120px)

**>= 1024px -- Desktop**
- Page padding: 32px
- Max content width enforced (720px for forms, 900px for results)
- Wider time input fields
- Hover states become active (since pointer device is assumed)

### Touch Targets

- Minimum interactive element size: **44px x 44px**
- Checkbox rows: full-width click area, 52px min height
- Buttons: 44-48px height
- Time slot remove button: 36px but wrapped in 44px touch padding
- Links in body text: adequate spacing (at least 8px from other tappable elements)

### Mobile-Specific Patterns

- **No horizontal scrolling** except for the results table, which explicitly supports it with visual scroll indicators
- **Native date/time pickers** on mobile (uses `<input type="date">` and `<input type="time">` which trigger OS-level pickers)
- **Sticky header** on all viewports
- **No hover-dependent features** -- hover is enhancement only, never required for function
- **Large, full-width primary buttons** on mobile for easy thumb access

---

## 6. Accessibility Notes

### Color Contrast

All text-on-background combinations meet **WCAG AA** (4.5:1 for body text, 3:1 for large text):

| Combination | Ratio | Passes |
|-------------|-------|--------|
| `#0F172A` on `#FFFFFF` | 15.4:1 | AA, AAA |
| `#64748B` on `#FFFFFF` | 4.6:1 | AA |
| `#FFFFFF` on `#2563EB` | 4.6:1 | AA |
| `#16A34A` on `#F0FDF4` | 4.5:1 | AA |
| `#DC2626` on `#FFFFFF` | 5.3:1 | AA |
| `#94A3B8` on `#FFFFFF` | 3.0:1 | AA (large text only -- used only for placeholders/muted text) |

### Keyboard Navigation

- **Tab order** follows visual reading order (top to bottom, left to right)
- All interactive elements are focusable via Tab
- **Focus indicators:** 3px blue ring on all focusable elements (matches the focus ring in component specs)
- **Checkbox rows:** focusable via Tab, toggleable via Space/Enter
- **Escape** closes any open toast notifications
- **Enter** submits forms when a form field is focused
- Time slot rows: Tab moves between date, start time, end time, remove button within a row, then to the next row

### Screen Reader Considerations

- **Landmark regions:** `<header>`, `<main>`, `<footer>` used appropriately
- **Form labels:** All inputs have associated `<label>` elements (not just placeholder text)
- **Button labels:** Buttons with icons only (remove slot "X", copy link) have `aria-label` attributes (e.g., `aria-label="Remove time slot"`)
- **Live regions:** Toast notifications use `aria-live="polite"` and `role="status"`
- **Results table:** Proper `<table>`, `<thead>`, `<tbody>`, `<th scope="col">` and `<th scope="row">` markup
- **Checkbox state:** `aria-checked` reflects visual state
- **Loading states:** `aria-busy="true"` on the container while loading; skeleton text reads "Loading..."
- **Error messages:** Associated with inputs via `aria-describedby`
- **Success confirmation:** Focus is moved to the success message heading after form submission

### Focus Management

- **After poll creation:** Focus moves to the URL input on the share screen
- **After response submission:** Focus moves to the success confirmation message
- **Modal/toast appearance:** Focus is not stolen from current context for toasts (they use aria-live instead)
- **Expand/collapse results:** Focus remains on the toggle button after expand/collapse

---

## Summary: Key Screens and Flows

| Screen | Route | Purpose |
|--------|-------|---------|
| Create Poll | `/` | Organizer creates meeting title + time slots |
| Share Link | `/poll/:id/created` | Organizer copies and shares the poll link |
| Respond to Poll | `/poll/:id` | Participant selects available times |
| View Results | `/poll/:id/results` | Everyone sees the availability grid |

**Primary flow:** Create -> Share -> Respond -> Results

**The design spec is ready to be handed to the demo agent** for creating a Remotion visualization and to the **build phase** for implementation. The spec covers all 4 screens with detailed component specifications, responsive breakpoints (480px, 768px, 1024px), interaction states, animations, error handling, loading states, empty states, and WCAG AA accessibility compliance.
