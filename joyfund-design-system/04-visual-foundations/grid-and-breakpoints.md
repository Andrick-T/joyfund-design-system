# Grid and Breakpoints

**Status:** Proposed  
**Version:** 1.0.0  
**Scope:** Web application and native mobile application  
**Platforms:** Responsive web, iOS and Android

## 1. Purpose

This document defines JoyFund's responsive grid system, viewport breakpoints, column behavior, and layout adaptation rules.

It establishes how interface structures respond to different screen sizes while preserving content hierarchy, usability, accessibility, and visual consistency.

The responsive system must support:

- Small and large mobile screens.
- Tablets and intermediate viewports.
- Standard desktop screens.
- Large desktop displays.
- Different content densities and user roles.

The objective is not to scale desktop layouts down to mobile dimensions. Each platform must use an appropriate layout structure.

## 2. Responsive principles

JoyFund's responsive system follows these principles:

- **Content-driven breakpoints:** Layout changes must respond to available space and content requirements.
- **Progressive adaptation:** Components should reorganize naturally rather than simply shrink.
- **Mobile task priority:** Essential actions and information must remain accessible on small screens.
- **Desktop information efficiency:** Larger screens may expose more information without creating unnecessary complexity.
- **Consistent hierarchy:** Responsive changes must preserve the meaning and priority of content.
- **No forced uniformity:** Different screen types may require different grid structures.
- **Accessible reflow:** Content must remain usable under zoom and text scaling.

Breakpoints define layout transitions. They must not be used as a substitute for component-level responsive behavior.

## 3. Web breakpoint system

JoyFund uses the following canonical web breakpoints.

| Breakpoint token | Minimum width | Layout category |
| ---------------- | ------------: | --------------- |
| `bp-mobile`      |           0px | Small mobile    |
| `bp-mobile-lg`   |         480px | Large mobile    |
| `bp-tablet`      |         768px | Tablet          |
| `bp-desktop`     |        1024px | Desktop         |
| `bp-desktop-lg`  |        1280px | Large desktop   |
| `bp-wide`        |        1536px | Wide desktop    |

These values are CSS viewport widths.

The breakpoint marks the beginning of a layout range, not a fixed device classification. Actual layout behavior must be determined by the available content width.

### 3.1 Breakpoint usage

| Viewport width   | Expected layout behavior                                       |
| ---------------- | -------------------------------------------------------------- |
| Below 480px      | Single-column layouts, compact navigation, prioritized actions |
| 480–767px        | Single-column layouts with more available internal space       |
| 768–1023px       | Tablet layouts, selective two-column compositions              |
| 1024–1279px      | Standard desktop application layouts                           |
| 1280–1535px      | Expanded desktop content and dashboard layouts                 |
| 1536px and above | Wide layouts with controlled maximum content widths            |

A layout must not automatically introduce additional columns merely because a breakpoint has been crossed.

## 4. Web grid system

### 4.1 Standard grid

The web application uses a 12-column grid for desktop and larger tablet compositions.

| Property                 |                          Value |
| ------------------------ | -----------------------------: |
| Desktop columns          |                             12 |
| Tablet columns           |                              8 |
| Mobile columns           |                              4 |
| Base column gap          |                           24px |
| Mobile column gap        |                           16px |
| Large desktop column gap |                           24px |
| Grid alignment           | Centered within page container |

The grid must remain fluid within the available container width.

Column widths must be calculated from the available space rather than assigned fixed pixel widths.

### 4.2 Column behavior

- Desktop layouts use 12 columns when a multi-column composition is justified.
- Tablet layouts use 8 columns when content requires structured alignment.
- Mobile layouts use 4 columns for internal alignment, even when the visible composition is a single column.
- Components may span multiple columns.
- Content must not be forced into grid divisions when a simpler natural layout is more appropriate.

### 4.3 Common grid compositions

| Composition          | Desktop       | Tablet           | Mobile    |
| -------------------- | ------------- | ---------------- | --------- |
| Main content         | 8 columns     | 8 columns        | 4 columns |
| Main + sidebar       | 8 + 4         | 5 + 3 or stacked | Stacked   |
| Two equal sections   | 6 + 6         | 4 + 4            | Stacked   |
| Three equal sections | 4 + 4 + 4     | 4 + 4 or stacked | Stacked   |
| Four equal items     | 3 + 3 + 3 + 3 | 4 + 4            | 2 + 2     |
| Full-width content   | 12            | 8                | 4         |

These compositions are approved layout patterns, not mandatory structures for every screen.

## 5. Container and grid relationship

The grid must operate inside the content containers defined in `spacing-and-layout.md`.

The maximum content widths remain:

- `container-reading`: 720px.
- `container-form`: 560px.
- `container-standard`: 1200px.
- `container-wide`: 1440px.

Rules:

- Grid width must not exceed the active container width.
- Containers must remain fluid below their maximum width.
- Grid gutters and page gutters must work together without double-padding.
- Reading and form containers may use simpler layouts without exposing the full 12-column grid.
- Wide dashboards may use the full desktop grid while preserving readable content widths.

## 6. Public website responsiveness

Public pages include campaign discovery, campaign details, institutional information, and donation entry points.

### 6.1 Campaign discovery

- Desktop: use a multi-column campaign listing when content density supports it.
- Tablet: reduce the number of visible columns.
- Mobile: use a single-column campaign listing.
- Campaign content must remain readable without excessive truncation.
- Important campaign information and contribution actions must remain accessible.

### 6.2 Campaign detail

- Desktop: campaign information may use a primary content region and a supporting donation or summary region.
- Tablet: retain two columns only when both remain usable.
- Mobile: stack campaign information and contribution actions vertically.
- Any sticky contribution action must not obscure campaign content or system navigation.

### 6.3 Editorial and institutional pages

- Use controlled reading widths.
- Avoid excessively wide text columns on desktop.
- Reduce decorative multi-column compositions on mobile.
- Preserve image and text relationships when changing layout direction.
- Do not force mobile users to navigate horizontally through editorial content.

## 7. Donation and payment responsiveness

Donation and payment flows must prioritize task completion over visual density.

Requirements:

- Mobile uses a single-column transactional layout.
- Desktop may use a main form area with a supporting contribution summary.
- Tablet layouts may use either composition depending on available space.
- The primary action must remain clearly identifiable at every breakpoint.
- Amount selection must adapt to available width without reducing touch-target usability.
- Payment methods must remain individually identifiable and accessible.
- Validation messages must expand the layout naturally.
- Payment summaries must not become detached from the action they explain.

A desktop two-column donation layout must not be reproduced as two compressed columns on mobile.

## 8. Authenticated web application layouts

Authenticated areas include donor, frontline, hospital, and system administration experiences.

### 8.1 Navigation adaptation

| Viewport         | Navigation behavior                                                   |
| ---------------- | --------------------------------------------------------------------- |
| Below 768px      | Compact mobile navigation appropriate to the application architecture |
| 768–1023px       | Compact navigation or collapsible sidebar                             |
| 1024px and above | Desktop navigation with sidebar where applicable                      |
| 1280px and above | Expanded desktop navigation where content justifies it                |

The exact navigation structures are defined in `navigation-model.md`.

The grid system only defines how navigation occupies available space. It does not redefine navigation hierarchy or role permissions.

### 8.2 Dashboard layouts

- Desktop: use multi-column dashboard compositions where information relationships justify them.
- Tablet: reduce column count and prioritize critical operational information.
- Mobile: reorganize dashboard content into a vertically ordered task-oriented view.
- Dense data tables must use a suitable mobile presentation, such as controlled horizontal scrolling or a simplified list representation.
- Important actions must not become inaccessible when secondary panels are removed.

### 8.3 Role-specific behavior

Responsive layouts must preserve role-specific task priorities.

- Donor interfaces prioritize campaigns, contributions, and account information.
- Frontline interfaces prioritize assigned operational tasks and beneficiary-related workflows.
- Hospital administration interfaces prioritize operational oversight and relevant reporting.
- System administration interfaces prioritize management, configuration, and monitoring.

A responsive layout must never expose information or actions that the authenticated role is not authorized to access.

## 9. Native mobile layout

The native mobile application does not use the web breakpoint system as its primary layout mechanism.

It uses adaptive native layout principles based on available screen dimensions, safe areas, and platform conventions.

### 9.1 Standard native behavior

- Use flexible width constraints.
- Prefer vertically organized task flows.
- Respect device safe areas and system navigation.
- Support dynamic text scaling.
- Allow content to scroll naturally.
- Avoid fixed-width desktop-style columns.
- Preserve access to primary actions.
- Adapt to keyboard visibility and orientation changes.

### 9.2 iOS and Android

The implementation must respect platform-specific conventions for:

- Navigation and back behavior.
- System bars and safe areas.
- Touch interactions.
- Keyboard and input handling.
- Text scaling and accessibility.
- Device orientation.

Shared visual tokens may be used, but native platform behavior must not be overridden simply to reproduce the web layout.

### 9.3 Tablet considerations

If tablet support is enabled for the native application, layouts may use additional horizontal space for supporting information.

However:

- The mobile task hierarchy remains the reference.
- Additional columns must improve usability.
- Donor and frontline workflows must remain focused.
- Tablet layouts must not introduce unnecessary administrative complexity into donor-facing screens.

## 10. Responsive component behavior

Components must define their own responsive behavior when their structure changes across viewport sizes.

Examples:

| Component          | Responsive behavior                                                        |
| ------------------ | -------------------------------------------------------------------------- |
| Campaign listing   | Multi-column web grid, single-column mobile                                |
| Campaign summary   | Side-by-side on wide screens, stacked on narrow screens                    |
| Donation form      | Focused single column on mobile                                            |
| Dashboard metrics  | Multiple columns on desktop, fewer columns on mobile                       |
| Data table         | Responsive table or simplified mobile representation                       |
| Modal/dialog       | Constrained desktop dialog, suitable mobile presentation                   |
| Navigation sidebar | Expanded or collapsible on desktop, platform-appropriate mobile navigation |
| Action group       | Inline when space permits, stacked when necessary                          |

A component must not rely on a parent breakpoint if its own content requires an earlier or later adaptation.

## 11. Content reflow and overflow

All responsive layouts must satisfy the following:

- No unintended horizontal page overflow.
- No clipped essential text.
- No overlapping controls.
- No inaccessible primary actions.
- No forced fixed-height text containers.
- No loss of content when columns collapse.
- Long campaign titles and translated strings must wrap safely.
- Images must preserve their intended aspect ratio unless a documented responsive crop is required.
- Tables and complex data must have an explicit narrow-screen behavior.

At narrow viewport widths, content must reflow rather than require two-dimensional scrolling, except where the content itself requires it, such as certain data tables.

## 12. Accessibility and zoom

Responsive layouts must support WCAG 2.2 AA reflow requirements.

Requirements:

- Web content must remain usable at a viewport width equivalent to 320 CSS pixels for ordinary content.
- Text zoom up to 200% must not cause loss of functionality or content.
- At 400% browser zoom, ordinary web content must reflow to a 320 CSS-pixel equivalent viewport without unnecessary horizontal scrolling, subject to WCAG exceptions.
- Keyboard navigation must remain functional after responsive layout changes.
- Focus indicators must remain visible.
- Sticky and fixed elements must not conceal focused controls.
- Native applications must respect supported operating-system text scaling and accessibility settings.

## 13. Implementation rules

Responsive behavior must be implemented through centralized breakpoint and grid tokens.

Recommended token structure:

- `breakpoint.mobile`
- `breakpoint.mobile-lg`
- `breakpoint.tablet`
- `breakpoint.desktop`
- `breakpoint.desktop-lg`
- `breakpoint.wide`
- `grid.columns.mobile`
- `grid.columns.tablet`
- `grid.columns.desktop`
- `grid.gap.mobile`
- `grid.gap.desktop`
- `container.*`

Implementation requirements:

1. Use centralized breakpoint definitions.
2. Prefer content-driven layout transitions.
3. Use CSS Grid and Flexbox according to the actual layout relationship.
4. Avoid device-specific user-agent detection for ordinary responsive behavior.
5. Do not duplicate breakpoint values across unrelated components.
6. Define component-specific responsive behavior when necessary.
7. Keep native mobile adaptation separate from web CSS breakpoint logic.
8. Test intermediate viewport widths, not only the named breakpoint values.

## 14. Prohibited practices

The following are not permitted without an approved design-system change:

- Treating breakpoints as fixed device categories.
- Shrinking desktop layouts until they fit mobile screens.
- Introducing columns without a clear content or task justification.
- Using fixed-width page layouts that overflow narrow screens.
- Hiding essential information solely to simplify responsive layouts.
- Creating horizontal page scrolling for ordinary content.
- Duplicating web navigation structures mechanically in native mobile.
- Using different breakpoint definitions across components without justification.
- Allowing sticky or fixed elements to obstruct essential content.
- Using responsive changes to bypass role-based permissions.

## 15. Implementation acceptance criteria

A responsive implementation is compliant when:

1. The approved web breakpoint scale is used consistently.
2. Desktop, tablet, and mobile layouts follow the defined grid system.
3. Container widths respect the spacing and layout specifications.
4. Multi-column compositions collapse appropriately.
5. Public campaign and donation experiences remain usable at narrow widths.
6. Authenticated dashboards reorganize according to task priority.
7. Native mobile layouts respect iOS and Android conventions.
8. No unintended horizontal overflow, clipping, or overlapping occurs.
9. Zoom and text scaling preserve access to essential content.
10. Responsive behavior is tested at breakpoint boundaries and intermediate widths.

## 16. Relationship to other documents

This document defines responsive grid and breakpoint behavior.

- `visual-identity.md` defines the visual direction.
- `color-system.md` defines color usage.
- `typography.md` defines type hierarchy and responsive text roles.
- `spacing-and-layout.md` defines spacing, content widths, and layout density.
- `navigation-model.md` defines navigation hierarchy and role-specific navigation.
- `screen-inventory.md` identifies the screens requiring responsive implementation.
- `token-architecture.md` defines how breakpoint and grid tokens are structured.
- Component and screen specifications define detailed responsive behavior for individual interfaces.
