# Spacing and Layout

**Status:** Proposed  
**Version:** 1.0.0  
**Scope:** Web application and native mobile application  
**Platforms:** Responsive web, iOS and Android

## 1. Purpose

This document defines JoyFund's spatial system and layout principles.

It establishes the spacing scale, content dimensions, container behavior, alignment rules, component spacing, and layout composition required to build consistent interfaces.

The objective is not to make every screen look identical. It is to establish predictable spatial rules while allowing layouts to respond to their content, platform, and user tasks.

## 2. Layout principles

JoyFund layouts must follow these principles:

- **Purposeful spacing:** Every spacing value must support hierarchy, grouping, readability, or interaction.
- **Content-first composition:** Layouts must accommodate actual content rather than force content into decorative structures.
- **Consistent rhythm:** Related components must use predictable spacing relationships.
- **Responsive behavior:** Layouts must adapt to available space without losing structure or functionality.
- **Platform appropriateness:** Web and mobile must share spatial foundations without sharing inappropriate layout constraints.
- **Functional density:** Information density must reflect the task and user role.
- **Structural simplicity:** Avoid unnecessary nested containers, wrappers, and decorative spacing.

## 3. Spacing scale

JoyFund uses a 4px-based spacing scale.

All spacing values must come from this scale unless a documented exception is required for a specific layout or platform constraint.

### 3.1 Core spacing tokens

| Token      | Value | Typical use                         |
| ---------- | ----: | ----------------------------------- |
| `space-0`  |   0px | No spacing                          |
| `space-1`  |   4px | Minimal separation, icon alignment  |
| `space-2`  |   8px | Tight component spacing             |
| `space-3`  |  12px | Compact internal spacing            |
| `space-4`  |  16px | Standard component spacing          |
| `space-5`  |  20px | Moderate grouping                   |
| `space-6`  |  24px | Standard section spacing            |
| `space-8`  |  32px | Large component separation          |
| `space-10` |  40px | Major content separation            |
| `space-12` |  48px | Section separation                  |
| `space-16` |  64px | Large editorial separation          |
| `space-20` |  80px | Major page-level separation         |
| `space-24` |  96px | Exceptional large-screen separation |

Values are expressed in CSS pixels for web implementation and density-independent units for native mobile implementation.

### 3.2 Spacing rules

- Use 4px increments as the foundation of the system.
- Prefer the smallest value that preserves clear visual grouping.
- Use larger spacing to separate distinct content sections.
- Do not add spacing simply to make a component appear more decorative.
- Do not introduce arbitrary values when an existing token is suitable.
- Avoid excessive spacing that pushes essential actions below the visible area.

## 4. Spacing relationships

Spacing must communicate the relationship between interface elements.

| Relationship                     | Recommended spacing |
| -------------------------------- | ------------------- |
| Icon and adjacent label          | 4–8px               |
| Related inline elements          | 8px                 |
| Form label and input             | 8px                 |
| Form field groups                | 16–24px             |
| Related content within a section | 16–24px             |
| Separate content groups          | 24–32px             |
| Major page sections              | 40–64px             |
| Large editorial sections         | 64–96px             |

These are default relationships, not mandatory values for every component. Component-specific specifications may define tighter or wider spacing when justified.

## 5. Web layout system

### 5.1 Page structure

The web application must use a consistent page structure:

1. Global application shell.
2. Primary navigation or role-specific navigation.
3. Main content region.
4. Optional secondary content region.
5. Contextual actions or supporting information where required.

Public pages and authenticated application screens may use different compositions, but they must follow the same spacing foundations.

### 5.2 Content width

Recommended maximum content widths:

| Token                | Maximum width | Intended use                                |
| -------------------- | ------------: | ------------------------------------------- |
| `container-reading`  |         720px | Long-form content and informational pages   |
| `container-form`     |         560px | Donation, authentication, and focused forms |
| `container-standard` |        1200px | Standard application pages                  |
| `container-wide`     |        1440px | Dashboards and content-rich layouts         |

These are maximum widths, not fixed widths. Containers must shrink naturally on smaller viewports.

The application must not stretch ordinary reading content across the entire available desktop width.

### 5.3 Horizontal page gutters

| Viewport      | Recommended gutter |
| ------------- | -----------------: |
| Small mobile  |               16px |
| Large mobile  |               20px |
| Tablet        |               24px |
| Desktop       |               32px |
| Large desktop |               40px |

Page gutters must preserve a consistent relationship between the viewport edge and primary content.

They may be adjusted for platform conventions, persistent navigation, or specific screen requirements, but must remain within the approved spacing system.

### 5.4 Desktop composition

Desktop layouts may use multiple columns when doing so improves information access or task completion.

Guidelines:

- Use a primary content column for the main task.
- Introduce secondary columns only when they provide useful supporting information.
- Keep forms and payment actions visually focused.
- Use wider layouts for dashboards, campaign management, and data-heavy screens.
- Avoid filling available space with unnecessary cards or panels.
- Preserve clear alignment across page headings, content sections, and primary actions.

Two-column layouts should not be used automatically. Their value must come from the relationship between the content areas.

## 6. Native mobile layout system

### 6.1 General structure

Mobile layouts must prioritize a clear, vertically organized content flow.

Typical structure:

1. Native status and system areas.
2. Screen header or navigation context.
3. Main task or content region.
4. Primary action region.
5. Native navigation controls where applicable.

Layouts must account for system safe areas, device insets, and platform navigation behavior.

### 6.2 Mobile gutters

- Default horizontal content gutter: 16px.
- Wider content gutter: 20px when the screen width allows it.
- Minimum spacing from essential interactive controls to the screen edge must preserve comfortable touch interaction.
- Full-width actions may extend to the content gutter, but must not overlap system safe areas.

### 6.3 Vertical composition

Mobile screens must prioritize the current task.

Guidelines:

- Place the most important information near the beginning of the screen.
- Keep the primary action close to the content it affects.
- Avoid unnecessary vertical gaps between related controls.
- Use scrolling for content that cannot reasonably fit in the viewport.
- Avoid compressing text or controls merely to prevent scrolling.
- Preserve visibility of essential payment and confirmation information.

Sticky bottom actions may be used when they materially improve task completion. They must account for keyboard visibility, safe areas, and available viewport height.

### 6.4 Platform conventions

The native application must respect iOS and Android layout conventions.

Shared design tokens define spacing values, but native implementations must account for:

- Safe area insets.
- System navigation and gesture areas.
- Dynamic text scaling.
- Keyboard and input behavior.
- Platform-specific navigation patterns.
- Device orientation and available viewport dimensions.

The web application's header, navigation, and container measurements must not be copied mechanically into native screens.

## 7. Layout density

JoyFund uses three layout density levels.

| Density     | Description                                  | Typical use                                                     |
| ----------- | -------------------------------------------- | --------------------------------------------------------------- |
| Comfortable | Generous spacing and clear separation        | Public pages, campaign storytelling, donor-facing content       |
| Standard    | Balanced spacing and information visibility  | Forms, account screens, general application pages               |
| Compact     | Reduced spacing while preserving readability | Administrative tables, operational dashboards, dense data views |

Rules:

- Comfortable is the default for public-facing and donor-oriented experiences.
- Standard is the default for transactional and account workflows.
- Compact is restricted to interfaces where information density is operationally necessary.
- Compact density must not reduce essential touch targets or make text difficult to read.
- Density must not be used as a substitute for responsive layout decisions.

Density must be assigned intentionally at the screen or component level. It must not change arbitrarily between adjacent sections.

## 8. Component spacing and internal padding

Component specifications must define their own internal spacing using the shared scale.

Recommended defaults:

| Component                   | Recommended internal spacing         |
| --------------------------- | ------------------------------------ |
| Standard button             | 12–16px horizontal, 8–12px vertical  |
| Form field                  | 12–16px internal padding             |
| Input group                 | 8px between label and input          |
| Standard content panel      | 16–24px                              |
| Large content panel         | 24–32px                              |
| Navigation item             | 8–16px                               |
| Modal or dialog             | 24px                                 |
| Mobile bottom action region | 16px plus applicable safe-area inset |

These values are starting points. The relevant component specification takes precedence when it establishes a more precise requirement.

Do not wrap every component in a panel merely to create internal spacing.

## 9. Alignment and grouping

Alignment must reinforce information hierarchy and reduce visual noise.

Rules:

- Align related content to a shared visual axis.
- Use consistent left alignment for most reading and form content.
- Use centered alignment only when the content and interaction justify it.
- Align numerical values consistently in financial summaries and tables.
- Group related fields through spacing rather than unnecessary borders.
- Keep labels, values, and supporting descriptions visually connected.
- Avoid inconsistent horizontal alignment across adjacent sections.

Centered layouts are appropriate for focused authentication, empty states, selected confirmation screens, and concise introductory content. They are not the default for dense application pages.

## 10. Responsive layout behavior

Layouts must adapt continuously to available space.

Required behavior:

- Containers use fluid widths with defined maximum widths.
- Multi-column layouts collapse when their content no longer fits comfortably.
- Side-by-side content may become vertically stacked on smaller screens.
- Navigation changes according to the platform's navigation model.
- Text and components must not overflow their containers.
- Primary actions must remain accessible after layout changes.
- Fixed-width elements must be limited to cases with a clear functional reason.

Responsive breakpoints and exact grid behavior are defined in `grid-and-breakpoints.md`.

This document establishes spacing and composition rules, not breakpoint values.

## 11. Forms and transactional layouts

Donation and payment workflows require a focused layout.

Requirements:

- Keep the active step visually distinct.
- Avoid unrelated secondary content during payment.
- Group fields according to their meaning.
- Maintain predictable spacing between fields and validation messages.
- Keep payment summaries close to the payment action.
- Ensure that amounts, contribution frequency, and payment method remain easy to review.
- Preserve visible access to the primary action without hiding important information.
- Allow the layout to expand when validation messages or translated content require additional space.

The layout must support the established maximum four-step donation experience without adding unnecessary visual or spatial complexity.

## 12. Scrolling and fixed positioning

Scrolling must remain predictable.

Rules:

- Prefer natural document scrolling.
- Avoid nested scroll containers unless the interaction requires them.
- Avoid fixed-height content areas that conceal important information.
- Sticky elements must not cover content or keyboard-focused controls.
- Fixed bottom actions must respect mobile safe areas.
- Sticky headers must not obscure section headings or keyboard navigation targets.
- Scrollable tables and other dense data regions must remain understandable on smaller screens.

Fixed positioning is a functional decision, not a decorative layout technique.

## 13. Accessibility requirements

Layout and spacing must support accessible interaction.

Requirements:

- Interactive targets must satisfy the applicable WCAG 2.2 AA target-size requirements.
- The minimum target size is 24 × 24 CSS pixels where WCAG exceptions do not apply.
- JoyFund's preferred touch target is at least 44 × 44 CSS pixels.
- Native controls must follow applicable iOS and Android touch-target guidance.
- Interactive elements must have sufficient separation to reduce accidental activation.
- Text resizing must not cause overlapping or clipped content.
- Content must reflow at narrow viewport widths.
- Essential content must remain accessible when users zoom or increase text size.
- Keyboard focus must not be hidden behind sticky or fixed elements.

Spacing must improve usability rather than merely create visual balance.

## 14. Implementation rules

All spacing and layout values must be centralized in the design-token system.

Recommended token namespaces:

- `spacing.*`
- `container.*`
- `layout.gutter.*`
- `layout.density.*`
- `layout.content-width.*`
- `component.padding.*`

Implementation requirements:

1. Use shared spacing tokens rather than arbitrary values.
2. Use fluid containers with defined maximum widths.
3. Separate web and native layout values where platform behavior differs.
4. Avoid hardcoded heights for content-driven components.
5. Keep spacing decisions within component specifications when they are component-specific.
6. Do not duplicate global layout rules inside individual screens.
7. Document exceptions that cannot be represented by existing tokens.

## 15. Prohibited practices

The following are not permitted without an approved design-system change:

- Arbitrary spacing values when an existing token is appropriate.
- Excessive whitespace without a clear hierarchy or usability purpose.
- Dense layouts that compromise readability or touch interaction.
- Unnecessary nested cards and containers.
- Fixed dimensions that cause text clipping or content overflow.
- Desktop-first layouts forced onto mobile screens.
- Fixed bottom actions that obscure content or keyboard controls.
- Inconsistent page gutters across equivalent screens.
- Using borders and panels where spacing alone provides sufficient grouping.

## 16. Implementation acceptance criteria

A layout implementation is compliant when:

1. The 4px-based spacing scale is used consistently.
2. Web containers follow the defined maximum content widths.
3. Web and mobile use appropriate horizontal gutters.
4. Layout density matches the screen's purpose.
5. Related elements use consistent spacing relationships.
6. Responsive layouts adapt without clipping or horizontal overflow.
7. Donation and payment screens maintain a focused content hierarchy.
8. Fixed and sticky elements respect viewport, keyboard, and safe-area constraints.
9. Interactive controls preserve accessible target dimensions and separation.
10. Layout values are centralized and reusable.

## 17. Relationship to other documents

This document defines spacing and layout foundations.

- `visual-identity.md` defines the overall visual direction.
- `color-system.md` defines color roles and usage.
- `typography.md` defines font families, sizes, weights, and text hierarchy.
- `grid-and-breakpoints.md` defines responsive grid structures and breakpoint behavior.
- `borders-and-radius.md` defines border and corner treatment.
- `token-architecture.md` defines the structure and implementation of design tokens.
- Component and screen specifications define precise layout requirements for individual interface elements and screens.
