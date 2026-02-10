# Designer Agent Memory -- Scheduler Project

## Project: Meeting Time Picker (Scheduler, formerly Doodle Clone)

## Docs Location
- PRDs: `docs/prds/` (PRD.md, PRD-TIMEZONE.md)
- Design specs: `docs/design-specs/` (DESIGN-SPEC.md, DESIGN-SPEC-TIMEZONE.md)
- MVP: Create poll with time slots, share link, respond, view results grid
- No auth, fully anonymous, link-based access
- **Feature addition:** Timezone support (organizer sets TZ, participants see converted times)

## Design System Established
- **Color palette:** Primary blue `#2563EB`, success green `#16A34A`, text `#0F172A`, secondary `#64748B`
- **Typography:** Inter font family, 28px h1 / 20px h2 / 15px body
- **Spacing:** 4px base unit
- **Border radius:** 6/8/12px scale, pill for badges
- **Shadows:** 3-tier system (small/medium/large)
- **Max content width:** 720px (forms), 900px (results table)

## Screens (4 total)
1. Create Poll `/` -- form with title, description, time slot rows, **timezone selector**
2. Share Link `/poll/:id/created` -- success + copy link
3. Respond to Poll `/poll/:id` -- name + checkbox time slots, **auto-detect timezone, conversion banner**
4. Results `/poll/:id/results` -- grid/table with best time highlight, **timezone-converted columns**

## Responsive Strategy
- Mobile-first, breakpoints: 480px, 768px, 1024px
- Time slot inputs: stacked on mobile, horizontal on tablet+
- Results table: horizontal scroll with sticky name column on mobile
- Native date/time pickers on mobile

## Key Patterns
- Full-row clickable checkbox rows (min 52px, meets 44px touch target)
- Card-based form containers (white, bordered, shadowed)
- Toast notifications for errors (top-right, auto-dismiss 4s)
- Skeleton loading with pulse animation
- Copy-to-clipboard with "Copied!" feedback (2s)

## Timezone Feature Patterns (NEW)
- **Timezone Selector:** Searchable dropdown, IANA timezone names, grouped by region, 320px max-width
- **Timezone Badge:** Amber `#FEF3C7` background, dark amber `#92400E` text, 12px, shows abbreviation ("PST", "EST")
- **Info Banner:** Light blue `#EFF6FF` background, dismissible, "Times are shown in [TZ]. [Change]"
- **Auto-detection:** Use `Intl.DateTimeFormat().resolvedOptions().timeZone`, fallback to UTC
- **Timezone Selector Modal:** Centered overlay, 400px max-width, dropdown + Apply/Cancel buttons
- **Conversion logic:** Client-side only, all times stored in UTC on backend, converted on display
- **Date shift handling:** When time crosses midnight, update date label (e.g., "Mon, Jan 15" -> "Tue, Jan 16")
- **Session persistence:** Save manually selected timezone to local storage (keyed by poll ID)
- **Same timezone optimization:** Hide badges and banner when participant TZ matches organizer TZ (less clutter)

## Accessibility
- WCAG AA compliant contrast ratios verified (all new amber badges: 7.2:1)
- All inputs have labels (not placeholder-only)
- Icon-only buttons get aria-label
- Focus management after form submissions and modal interactions
- Results table uses proper semantic table markup with scope attributes
- Live region announces timezone changes for screen readers

## Design Principles Applied
1. **Transparent by default:** Auto-detect timezone so users don't think about it
2. **Progressive disclosure:** Only show timezone UI when conversion is happening (hide when same TZ)
3. **Clear context:** Always show which timezone is active (badges, banners)
4. **Easy override:** One-click "Change" link to manual timezone selector
5. **Consistent visual language:** Amber for timezone context (distinct from primary blue and success green)
6. **Mobile-responsive:** All new components work on mobile (modal goes full-screen, badges wrap gracefully)
