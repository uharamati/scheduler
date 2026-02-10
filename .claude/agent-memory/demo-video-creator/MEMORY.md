# Demo Video Creator - Agent Memory

## Project Context
- Project: Scheduler (formerly Doodle) meeting scheduler app
- PRDs: `docs/prds/` (PRD.md, PRD-TIMEZONE.md)
- Design specs: `docs/design-specs/` (DESIGN-SPEC.md, DESIGN-SPEC-TIMEZONE.md)
- Tech stack: Remotion 4.0, React 18, TypeScript
- Video specs: 1920x1080, 30fps, ~15 seconds total

## Key Learnings

### Remotion Project Structure
- Entry point: `src/index.ts` with `registerRoot()`
- Root component: `src/Root.tsx` with `<Composition>` registration
- Main composition: `src/Composition.tsx` orchestrating scenes with `<Sequence>`
- Scenes: Individual scene components in `src/scenes/`
- Components: Reusable UI components in `src/components/`

### Design Implementation
- Created design token system matching DESIGN-SPEC.md exactly
- Colors, typography, spacing, shadows all extracted to `DesignTokens.tsx`
- Built reusable components: Header, Card, Button, Input, Checkbox
- All styles inline (required for Remotion) but well-organized

### Animation Patterns That Worked Well
- `spring()` for natural-feeling entrances (damping: 200 for gentle, 10 for bouncy)
- Staggered opacity animations for form elements (10-15 frame delays)
- Cross-fade transitions between scenes (15 frames / 0.5 seconds)
- `interpolate()` for annotations and button state changes
- Scale animations for success icons with spring overshoot

### Scene Timing (at 30fps)
- Scene 1 (Create Poll): 130 frames (~4.3s)
- Scene 2 (Share Link): 100 frames (~3.3s)
- Scene 3 (Respond): 140 frames (~4.7s)
- Scene 4 (Results): 110 frames (~3.7s)
- Total: 450 frames (15 seconds) with overlapping cross-fades

### Rendering
- Command: `npx remotion render src/index.ts MainComposition out/demo.mp4`
- First render downloads Chrome Headless Shell (~90MB)
- Bundle caching speeds up subsequent renders significantly
- Output: ~1.1MB MP4 for 15-second video at 1080p

## Design Patterns Used

### Component Styling
- All inline styles (Remotion requirement)
- Design tokens imported and applied consistently
- Responsive sizing not needed (fixed 1920x1080 canvas)
- Show mobile/desktop views within the frame when needed

### Scene Transitions
- Used `<Sequence>` with overlapping start times
- Cross-fade opacity controlled by `interpolate()` in parent composition
- Each scene self-contained with own animation timing

### Realistic Data
- Used plausible names: Alice, Bob, Carol
- Meeting title: "Team Standup"
- Dates: Mon Jan 15, Tue Jan 16, Wed Jan 17
- Times: Business hours (10AM, 2PM, 4PM)
- Vote counts that tell a story (showing tied "best times")

## Common Issues & Solutions

### Issue: Entry point not found
- Solution: Create `src/index.ts` with `registerRoot()` call
- Must register the root component that contains `<Composition>` definitions

### Issue: Scenes not transitioning smoothly
- Solution: Use overlapping sequences with opacity-based cross-fades
- Calculate scene start times accounting for transition duration
- Use `interpolate()` for fade-in and fade-out in parent composition

## Scope Rule
- **Only demo the new feature being added**, not the entire app flow
- Show the feature in context but don't re-demo existing screens/flows that haven't changed
- Keep videos short and focused on what's new

## What to Highlight in Demos

### Annotations
- Used blue callout box with arrow for "No login required!" feature
- Appears near end of Scene 1 after form is visible
- Helps emphasize key selling points

### Interactive Moments
- Checkbox checking animation (spring-based scale)
- Button state changes (Copy Link → Copied!)
- Form submission → success message transition
- These show the app "in action" not just static screens

### Results Table
- Highlighted best time columns with light blue background
- Used green checkmarks in success-colored backgrounds
- Bold vote totals for winning slots
- Shows the "aha moment" of the app's value

## File Locations Reference
```
/demo/
  /src/
    index.ts              # Entry point with registerRoot()
    Root.tsx              # Composition registration
    Composition.tsx       # Main video with scene sequences
    /scenes/              # One file per screen (4 screens)
    /components/          # Reusable UI (tokens, header, card, button, input, checkbox)
  /out/
    demo.mp4              # Rendered output
  package.json
  remotion.config.ts
  tsconfig.json
```

## Success Metrics for This Demo
- All 4 key screens shown (Create, Share, Respond, Results)
- Design spec colors and typography matched exactly
- Smooth animations that feel professional
- Realistic placeholder data throughout
- Video demonstrates the complete user flow organically
- 15 seconds total - concise but complete

## Next Steps After Approval
- If approved → signal ready for build phase
- If changes needed → categorize as demo tweaks vs. scope changes
- Scope changes require PM agent to update PRD first

## Timezone Feature Demo (Feb 2026)

### New Components Created
- **TimezoneSelector** - Dropdown showing "New York (UTC-5)" with helper text
- **TimezoneBadge** - Amber pill badge (bg: #FEF3C7, text: #92400E) showing abbreviations like "GMT", "EST"
- **TimezoneInfoBanner** - Info banner with blue background, "Change" link, dismissible
- **TimezoneModal** - Modal overlay for selecting timezone with spring animation

### Scene Updates
- **Scene1 (Create Poll)**: Added timezone selector after meeting title, before time slots
- **Scene3 (Respond)**: Added info banner, timezone badges on all time slots, modal appears briefly (frames 65-100)
- **Scene4 (Results)**: Added info banner, timezone badges in table headers and best time card

### Time Conversions Shown
- Organizer timezone: New York (UTC-5)
- Participant timezone: London (GMT/UTC+0)
- Times converted: 10AM EST → 3PM GMT, 2PM EST → 7PM GMT, 4PM EST → 9PM GMT

### Component Integration
- Updated Checkbox component to accept React.ReactNode for label (was string only)
- Timezone badges integrated inline with time slot text
- Modal timing: 35 frames (1.2 seconds) with spring animation

### App Name Update
- Changed "Doodle" → "Scheduler" across all components
