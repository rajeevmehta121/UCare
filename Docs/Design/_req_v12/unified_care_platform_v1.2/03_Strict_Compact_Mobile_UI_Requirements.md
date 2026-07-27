# Unified Care Operations Platform
## Strict Compact, Professional ERP, and Mobile UI Requirements

**Purpose:** Establish non-negotiable visual, interaction, responsive, accessibility, and density rules for all authenticated employee, family, participant, and partner experiences.

---

## 1. UI Constitution

The Platform is a professional daily-use care ERP, not a marketing website and not a decorative SaaS dashboard.

The UI shall prioritize:

- Information density
- Rapid task completion
- Minimum navigation
- Context preservation
- Clear exception visibility
- Consistent actions
- Mobile task completion
- Accessibility
- Calm visual hierarchy

The following are considered usability defects unless a documented exception applies:

- Giant typography
- Oversized KPI cards
- Excessive padding
- Huge rounded containers
- Large permanent navigation
- Mobile-style one-column desktop forms
- Record cards replacing useful tables
- Multiple pages for minor actions
- Decorative hero sections in authenticated pages
- Excessive color, gradients, shadows, or illustrations
- Five or fewer visible simple records on a normal 1080p desktop screen

---

## 2. FormuLabz Reference Principles

Use FormuLabz as a conceptual reference for:

- One connected operational flow rather than disconnected tools
- Role-based multi-user work in a shared source of truth
- Calm, direct navigation through a complex lifecycle
- Keeping planning, execution, quality, partners, and fulfillment connected
- AI embedded into work rather than presented as an unrelated chatbot

Do not copy cosmetic-manufacturing terminology or any specific protected visual design. The care platform must be denser, mobile-operable, multi-organization, consent-aware, and suited to safety-critical workflows.

---

## 3. Design Tokens

All sizing shall come from design tokens. Feature components may not introduce arbitrary font sizes, spacing, radii, shadows, or control heights.

### 3.1 Typography tokens

```scss
:root {
  --font-family-ui: Inter, "Segoe UI", Roboto, Arial, sans-serif;
  --font-family-mono: "SFMono-Regular", Consolas, "Liberation Mono", monospace;

  --font-size-2xs: 0.6875rem; // 11px
  --font-size-xs: 0.75rem;    // 12px
  --font-size-sm: 0.8125rem;  // 13px
  --font-size-md: 0.875rem;   // 14px
  --font-size-lg: 1rem;       // 16px
  --font-size-xl: 1.125rem;   // 18px
  --font-size-2xl: 1.375rem;  // 22px
  --font-size-3xl: 1.625rem;  // 26px - exceptional authenticated use only

  --line-height-tight: 1.2;
  --line-height-normal: 1.4;
  --line-height-relaxed: 1.55;

  --font-weight-regular: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;
}
```

Rules:

- Default employee desktop text: 13–14 px.
- Default table text: 12.5–13.5 px equivalent.
- Page title: normally 20–24 px.
- Section title: 15–18 px.
- Authenticated page title may never exceed 28 px without design-system approval.
- Do not use uppercase for paragraphs or long labels.
- Numeric KPIs use tabular numbers.
- Do not reduce critical safety text below 14 px.

### 3.2 Spacing tokens

Use a 4 px base scale.

```scss
:root {
  --space-0: 0;
  --space-1: 0.25rem;  // 4px
  --space-2: 0.5rem;   // 8px
  --space-3: 0.75rem;  // 12px
  --space-4: 1rem;     // 16px
  --space-5: 1.25rem;  // 20px
  --space-6: 1.5rem;   // 24px
  --space-8: 2rem;     // 32px
}
```

Rules:

- Standard page padding: 16–24 px desktop; 12–16 px tablet; 10–14 px phone.
- Standard compact panel padding: 10–12 px.
- Standard form row gap: 8–12 px.
- Major section gap: 16–20 px.
- 24+ px internal card padding requires explicit justification.
- Do not stack multiple padded containers around the same content.

### 3.3 Radius tokens

```scss
:root {
  --radius-xs: 2px;
  --radius-sm: 4px;
  --radius-md: 6px;
  --radius-lg: 8px;
  --radius-pill: 999px;
}
```

Rules:

- Default panel/input/button radius: 4–6 px.
- 12–24 px “soft SaaS” radii are prohibited for core ERP surfaces.
- Pill shape reserved for statuses, compact filters, and small segmented controls.

### 3.4 Control-height tokens

```scss
:root {
  --control-height-dense: 28px;
  --control-height-compact: 32px;
  --control-height-standard: 36px;
  --control-height-touch: 44px;
  --icon-button-dense: 28px;
  --icon-button-compact: 32px;
}
```

Rules:

- Employee desktop default: compact 32 px.
- Dense tables/toolbars may use 28 px.
- Phone and touch-critical actions: minimum 44 px touch target, even if visual element appears smaller through surrounding hit area.
- Inputs over 44 px on desktop require justification.

### 3.5 Table-height tokens

```scss
:root {
  --table-header-dense: 30px;
  --table-header-compact: 34px;
  --table-row-dense: 28px;
  --table-row-compact: 34px;
  --table-row-comfortable: 42px;
}
```

Two-line rows may be 40–46 px but must contain meaningful secondary information.

### 3.6 Shadow tokens

- Use borders and backgrounds before shadows.
- Default panels: no shadow or one subtle elevation.
- Only overlays/drawers/menus may use clear shadow.
- Prohibit multiple nested shadows.

---

## 4. Color and Status

### 4.1 Visual direction

- Neutral light base for initial theme.
- Application accent used sparingly for active state and primary actions.
- Most screens remain visually neutral.
- Status color shall communicate exception meaning, not decoration.

### 4.2 Semantic statuses

Maintain standardized semantic tokens:

- Neutral/inactive
- Informational
- Active/in progress
- Success/completed
- Warning
- Urgent/error
- Critical

Do not hard-code product colors in feature SCSS.

### 4.3 Color usage rules

- Never rely on color alone; include text/icon/pattern.
- Do not color entire tables or large backgrounds for normal statuses.
- Use small badges, left indicators, icons, or emphasized values.
- Red reserved for error/urgent/critical; do not use for decorative accents.
- Green shall not be the only indicator of success.

---

## 5. Density Modes

The design system shall support:

- Comfortable
- Compact
- Dense

### 5.1 Defaults

- Desktop operational users: Compact.
- Schedulers, billers, dispatchers: Compact or Dense.
- Family/participant portal: Comfortable.
- Medication and safety-critical mobile screens: Comfortable.
- Driver/RBT/DSP mobile: role-optimized touch layout.

### 5.2 What density changes

Density may change:

- Row height
- Vertical field gap
- Control height
- Toolbar spacing
- Secondary text visibility thresholds

Density shall not change:

- Information permissions
- Required labels
- Safety warnings
- Accessible focus
- Minimum touch targets on touch devices

---

## 6. Responsive Breakpoints and Layout Behavior

Use design-system breakpoints rather than component-specific arbitrary media queries.

```scss
$breakpoint-phone: 0;
$breakpoint-phone-large: 480px;
$breakpoint-tablet: 768px;
$breakpoint-desktop: 1024px;
$breakpoint-desktop-wide: 1440px;
$breakpoint-desktop-xl: 1920px;
```

### 6.1 Phone

- No persistent left navigation.
- One primary content column.
- Cards/list items limited to compact operational content, not decorative whitespace.
- Sticky bottom actions for active tasks/forms.
- Bottom sheets for short quick actions.
- Full-screen routes for meaningful forms.
- At least 5 meaningful routine records visible at approximately 390×844 where content permits.

### 6.2 Tablet

- Overlay/collapsible navigation.
- Split list/detail permitted.
- Two-column forms where fields fit.
- Side panel may occupy 35–45% width.
- Touch targets remain at least 44 px.

### 6.3 Desktop

- Collapsible contextual navigation.
- Full available content width.
- Master/detail and resizable panels.
- Two/three-column forms.
- Dense tables with sticky headers.
- Standard 1080p view should normally display 15–25 simple rows.

### 6.4 Wide desktop

Do not center the ERP in a narrow marketing-style max-width container. Use width for additional columns, split views, and comparison while maintaining readable narrative widths.

---

## 7. Application Shell Requirements

### 7.1 Top bar

- Height target: 44–52 px desktop; 44–48 px mobile.
- Contains only product/context/search/quick create/notifications/help/user.
- No oversized logo block.
- Context selector may not consume more than necessary width.
- Global search expands on demand.

### 7.2 Contextual left navigation

- Expanded width: approximately 200–232 px.
- Collapsed icon width: 48–56 px.
- No profile card or decorative tenant branding inside the nav.
- Only active workspace destinations appear.
- Sections use compact labels and separators.
- Navigation state remembered per user/workspace.
- Fully collapsible on operational screens.

### 7.3 Breadcrumbs

- Use only when hierarchy adds orientation.
- Keep one compact line.
- Do not repeat the same page title in breadcrumbs and subtitle unnecessarily.

### 7.4 Page header

Standard desktop target height: 44–64 px excluding optional summary strip.

Contains:

- Title
- Optional concise subtitle/context
- Status where needed
- Primary actions right-aligned
- Overflow for secondary actions

Do not create a hero section.

---

## 8. Summary Strips and Dashboards

### 8.1 Summary strip

Use compact horizontal metrics:

```text
Expected 86 | Arrived 71 | In Transit 9 | Absent 4 | Exceptions 2
```

Requirements:

- Height normally 48–72 px.
- Metrics clickable where drill-down exists.
- Use small label, number, optional trend/warning.
- Wrap responsibly on tablet; horizontally scroll only as a last resort on phone.

### 8.2 Dashboard rules

- Dashboard is an operational entry point, not a wall of decorative widgets.
- Prioritize queues and actions over charts.
- Maximum 3–5 primary dashboard regions before scrolling.
- No more than one dominant chart per analytical section.
- Large standalone KPI cards require explicit decision value.
- Every chart must have a supporting table or accessible text summary.
- Show last refresh and data completeness.

---

## 9. Tables and Operational Lists

### 9.1 Table capabilities

Approved enterprise table component must support:

- Sticky header
- Server/mock-server filtering/sorting
- Column resize/reorder
- Column visibility
- Frozen columns
- Saved views
- Grouping where approved
- Bulk selection/actions
- Inline/quick edit
- Expandable rows
- Keyboard navigation
- Virtual scroll or pagination
- Density preference
- Loading/empty/error states

### 9.2 Row design

- Prefer one or controlled two-line cells.
- Combine primary and secondary context in the same cell.
- Do not create a separate column for every low-value attribute.
- Primary action may be inline; secondary actions in overflow.
- Do not use large avatars unless identity recognition materially helps.

### 9.3 Mobile adaptation

A desktop table shall declare column priorities and a mobile record template.

Desktop:

```text
Time | Client | Staff | Service | Location | Auth | Status | Action
```

Mobile:

```text
9:00 AM · Emily Carter
97153 · North Clinic
Sarah Patel, RBT
42/60 units · Note pending
[Open Note] [More]
```

Routine mobile lists may not require horizontal scrolling.

### 9.4 Table acceptance

At 1920×1080:

- Title/summary/filter combined should normally use no more than 150 px vertical space.
- At least 15 standard rows visible in a routine list.
- Sorting/filtering must not reset scroll unnecessarily.
- Quick detail opens without leaving the list.

---

## 10. Forms

### 10.1 Desktop layout

- Two columns default for ordinary fields.
- Three columns for short related values.
- Full width for narrative, tables, complex selectors, and attachments.
- Section headers small and clear.
- Avoid placing every section inside a card.

### 10.2 Labels

- Labels above controls by default.
- Concise required indicator.
- Help text only when needed.
- Tooltips for specialized terms, not obvious fields.
- Placeholder is never a substitute for a label.

### 10.3 Progressive disclosure

Show fields only when applicable. Conditional sections shall animate minimally and preserve entered values if temporarily hidden unless policy says otherwise.

### 10.4 Validation

- Inline near field.
- Summary at top for long form after submit/review.
- Draft save not blocked by missing required fields.
- Error text describes correction.
- Preserve entered data.
- Focus first invalid field after explicit submit, not during ordinary typing.

### 10.5 Sticky actions

Long forms shall have a sticky footer/header containing:

- Save state
- Save Draft/manual reassurance
- Review/Submit
- Cancel/Close
- More actions

The footer shall not obscure content on phone.

---

## 11. Drawers, Modals, Popovers, and Panels

### 11.1 Right detail drawer

Use for:

- Record preview
- Quick assignment
- Status change
- Authorization summary
- Credential review
- Audit summary
- Message/thread

Desktop width: 360–520 px, resizable for complex quick detail.

### 11.2 Modal restrictions

Modal dialogs allowed for:

- Short confirmation
- Simple selection
- Short reason capture
- Low-complexity settings

Do not use small modals for long forms, incidents, care plans, workflows, complex filters, or multi-section editing.

### 11.3 Bottom sheets

Phone bottom sheets may contain short actions and simple selectors. Forms requiring a keyboard and multiple sections use full-screen pages.

---

## 12. Record Workspaces

### 12.1 Header

Compact identity, context, important status, safety indicators, and primary actions.

### 12.2 Tabs

- 5–7 top-level tabs maximum.
- Secondary navigation inside the active tab.
- Tabs remain visible/sticky on long desktop records where helpful.
- Phone uses segmented tabs, horizontal scroll, or section menu without hiding the current section.

### 12.3 Related information

Use contextual side panels and timelines rather than forcing module navigation.

### 12.4 Alerts

Critical alerts appear in a compact persistent banner, not a huge colored card.

---

## 13. My Work and Exception Design

### 13.1 Work item anatomy

Every work item shows:

- Severity
- Plain-language title
- Context/person/location
- Why it matters
- Due/age
- Owner
- Primary action
- Status

### 13.2 Grouping

Group related items and deduplicate multi-role reasons. A grouped item shall reveal count and scope without hiding individual records.

### 13.3 Recommendation anatomy

Clearly separate:

- Fact
- Impact
- Statistical signal
- AI suggestion

Do not style AI suggestion as an authoritative alert.

---

## 14. Notifications

### 14.1 In-app

Compact notification panel and full center. Severity and task status visible. Direct action opens relevant resolution screen.

### 14.2 Push/SMS/email

Lock-screen content contains minimum necessary information. Full content after authentication.

### 14.3 Critical alert

Critical notification must be unmistakable but not rely solely on red. Include icon, text, acknowledgment state, owner, and escalation.

### 14.4 Fatigue prevention

- Group duplicates.
- Suppress resolved items.
- Use digests for routine categories.
- Show why user received the alert.
- Allow nonmandatory preferences.

---

## 15. Draft and Autosave UI

### 15.1 Save states

Approved text:

- Saving…
- Saved as draft at 10:42 AM
- Saved securely on this device
- Waiting to sync
- Synced
- Save failed — retrying
- Conflict requires review

Never show a generic green success toast for every autosave.

### 15.2 AI draft indicators

AI-populated fields use a subtle indicator and tooltip/label. Do not color the entire form. A review panel lists AI-filled and unconfirmed fields.

### 15.3 Resume

Returning users see a clear resume prompt without blocking access to other work.

---

## 16. Mobile Role Experiences

### 16.1 RBT

- Next session and quick start
- Current targets/data entry
- Protocol changes
- Session note/draft
- Supervisor message
- Offline state

### 16.2 DSP/caregiver

- Current shift/visit
- Participant tasks/goals
- Health/safety alerts
- Medication tasks if authorized
- Community activity
- Handoff

### 16.3 Driver

- Vehicle check
- Route/next stop
- Boarding/no-show
- Delay
- Handoff
- Incident
- Read-aloud/navigation

### 16.4 Nurse/medication staff

- Medication pass
- Identity and order verification
- Refusal/exception
- Controlled count
- Review queue

### 16.5 Manager

- My Work
- Staffing gaps
- Incident approvals
- Transport exceptions
- Authorization risk
- Family messages
- Quick reassignment

### 16.6 Owner

- Company brief
- Critical risks
- Location comparison
- Revenue readiness
- Staff/transport/compliance exceptions

---

## 17. Family and Partner UI

### 17.1 Family/participant portal

- Comfortable density.
- Plain language.
- Limited primary destinations.
- No internal ERP terminology.
- Large enough touch targets.
- Dependent switcher always clear.

### 17.2 Partner portal

- Compact business-operational style.
- Requests, assignments, messages, documents, invoices, incidents/CAPA.
- Transaction-scoped details.
- Mobile templates for drivers/delivery users.

---

## 18. Voice UI

- Microphone appears only where licensed and permitted.
- Persistent visible Listening/Processing/Draft/Confirmation states.
- User can cancel recording immediately.
- Show transcript before material command confirmation.
- While driving/moving, block unsafe editing interactions.
- Voice is never the only way to perform a task.

---

## 19. Loading, Empty, Error, and Offline States

### 19.1 Loading

Use skeletons matching final layout. Avoid large centered spinners for page-level load.

### 19.2 Empty

Every empty state answers:

- What this area contains
- Why it may be empty
- What action is available

Keep empty states compact on operational screens.

### 19.3 Error

State:

- What failed
- What succeeded/preserved
- What will retry automatically
- Available action
- Support correlation ID when useful

### 19.4 Offline

A persistent but compact status indicates offline/local changes. Do not use disruptive modal dialogs for routine connectivity loss.

---

## 20. Accessibility

Target WCAG 2.2 AA.

Requirements:

- Complete keyboard navigation
- Logical focus order
- Visible focus ring
- Semantic headings/landmarks
- Screen-reader labels and live regions
- Sufficient contrast
- No color-only status
- Scalable text
- Reduced motion
- Accessible validation summaries
- Accessible chart tables/descriptions
- Touch targets
- High-risk action confirmation

Compact mode may not remove labels, focus, contrast, or safe targets.

---

## 21. UI Performance

- Lazy-load workspace/edition routes.
- Use server/mock-server filtering and virtualized rows.
- Avoid rendering hidden tab contents until selected.
- Avoid large component trees inside every row.
- Use OnPush/signals and stable track keys.
- Limit dashboard requests with aggregated view models.
- Preserve scroll and view state without keeping excessive DOM alive.
- Defer charts/editors/preview libraries.

---

## 22. Approved Page Archetypes

Every authenticated page shall map to one of:

1. My Work
2. Operational List
3. Daily Command Center
4. Record Workspace
5. Data Entry Workspace
6. Mobile Task Workspace
7. Configuration Editor
8. Analytical Workspace
9. Family Self-Service
10. Partner Transaction Workspace

A new archetype requires design-system review.

---

## 23. Prohibited AI-Generated Patterns

Coding agents shall not generate:

- 48 px+ authenticated page headings
- 48 px+ desktop table rows by default
- 24 px+ card padding by default
- Giant metric cards for ordinary counts
- A card for every table row
- Nested cards inside cards
- Permanent 280–320 px sidebars
- Large illustrations on work screens
- Mobile single-column forms used unchanged on desktop
- Full-screen pages for simple preview/status change
- Unexplained floating action buttons
- Excessive gradients/glassmorphism
- Random per-page colors/radii/spacing
- Horizontal-scroll mobile tables for routine work
- Icon-only actions without accessible labels/tooltips

---

## 24. Automated UI Enforcement

### 24.1 Lint/design checks

Create checks for:

- Non-token spacing/color/font/radius values
- Page title over maximum
- Table row/control heights outside allowed range
- Cards with excessive padding
- Unauthorized component-library components used directly
- Missing accessible name
- Missing mobile template for operational tables

### 24.2 Visual regression

Capture at:

- 390×844
- 768×1024
- 1366×768
- 1920×1080

### 24.3 Density tests

At 1920×1080 routine list:

- 15+ rows visible.
- Header/summary/filter vertical consumption within defined budget.

At 390×844 routine mobile list:

- 5+ meaningful records visible where row content is ordinary.
- Primary action visible without menu for active task screens.

### 24.4 Interaction tests

- Quick detail opens without route loss.
- Filter/sort/scroll preserved.
- Common assignment/edit within two interactions.
- Draft survives navigation/app restart simulation.
- Offline/sync state visible.

---

## 25. Final Strict Rule

When a design tradeoff exists, choose the option that lets a trained daily user see more relevant information and complete the task with fewer interactions—provided accessibility, safety, and clarity are preserved.

The design system shall reject decorative size, whitespace, and navigation that do not materially improve comprehension or safety.
