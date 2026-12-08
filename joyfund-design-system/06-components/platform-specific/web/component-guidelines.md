# Web Component Guidelines

## 1. Purpose

These guidelines define how JoyFund components should be designed, implemented, and composed within the Web application.

The Web experience is content-rich, multipage, and information-oriented. It supports campaign discovery, donations, account management, frontline operations, and administrative workflows.

Web components must prioritize clarity, information hierarchy, efficient navigation, and predictable interaction.

## 2. Platform Principles

Web components should follow these principles:

- **Content clarity:** Present information in a structured, readable hierarchy.
- **Efficient interaction:** Support mouse, keyboard, and touch input.
- **Responsive composition:** Adapt layouts to available viewport dimensions.
- **Progressive disclosure:** Reveal complex information when relevant rather than overwhelming users.
- **Predictable behavior:** Follow established browser and Web interaction conventions.
- **Accessibility:** Use semantic HTML and accessible interaction patterns.
- **Performance:** Avoid unnecessary rendering, animation, and component complexity.

## 3. Component Architecture

Web components should be implemented using reusable, clearly scoped React components.

- Separate presentation from business logic.
- Keep data retrieval and application state outside purely presentational components.
- Prefer composition over large components with numerous conditional branches.
- Define explicit component interfaces.
- Reuse shared design tokens and semantic styles.
- Avoid unnecessary abstraction for components used in only one simple context.
- Keep domain-specific presentation separate from generic foundations.

Components must remain maintainable without introducing unnecessary architectural layers.

## 4. Layout and Composition

Web components should adapt to the content hierarchy and the surrounding page layout.

### General Rules

- Use consistent spacing and alignment.
- Establish clear relationships between headings, content, metadata, and actions.
- Allow content to determine component height when practical.
- Avoid fixed dimensions that cause clipping or unnecessary whitespace.
- Use constrained content widths for long-form reading.
- Support wider layouts for dashboards, tables, and administrative interfaces.

### Component Density

Use appropriate density according to context:

| Context               | Density                |
| --------------------- | ---------------------- |
| Public campaign pages | Comfortable            |
| Donation forms        | Focused                |
| Donor dashboards      | Balanced               |
| Frontline workspaces  | Efficient              |
| Administrative tables | Compact when necessary |

Density must not compromise readability or accessibility.

## 5. Responsive Behavior

Components must remain usable across supported desktop, tablet, and mobile Web viewports.

- Adapt layout and alignment rather than simply shrinking desktop components.
- Allow multi-column layouts to become single-column when necessary.
- Preserve essential information at narrower widths.
- Prevent horizontal overflow.
- Reposition actions when their original arrangement becomes impractical.
- Use responsive navigation patterns where appropriate.
- Do not assume that a mobile browser is equivalent to the native mobile application.

Responsive breakpoints must come from shared platform design foundations rather than being independently invented by individual components.

## 6. Interaction States

Interactive components must support relevant Web states:

- Default
- Hover
- Focus
- Active or pressed
- Selected
- Disabled
- Loading
- Error

Hover must never be the only way to discover an action or important information.

Keyboard focus must remain visible and predictable.

Avoid unnecessary animations and preserve reduced-motion preferences.

## 7. Forms and Input Behavior

Web forms must:

- Use semantic input elements.
- Associate labels with their controls.
- Support keyboard navigation and submission.
- Display validation feedback near the relevant field.
- Preserve user input when recoverable errors occur.
- Clearly distinguish required and optional fields.
- Prevent accidental duplicate submissions when appropriate.
- Use appropriate autocomplete and input attributes.

Complex forms should be divided into meaningful sections rather than presented as unnecessarily long collections of fields.

## 8. Navigation and Overlays

Use established Web interaction patterns:

- Headers for global context and primary actions.
- Side navigation for persistent workspace navigation.
- Tabs for related views within the same context.
- Breadcrumbs for hierarchical navigation.
- Dropdowns for compact action or selection menus.
- Dialogs for focused modal interactions.
- Toasts for brief non-blocking feedback.

Avoid nested overlays and unnecessary modal interruptions.

## 9. Data-Dense Interfaces

Frontline and administrative interfaces may contain substantial operational information.

- Use tables when comparing structured records is important.
- Keep column labels meaningful.
- Support readable alignment of dates, amounts, and numerical values.
- Use consistent status indicators.
- Provide filters and sorting through explicit controls.
- Avoid displaying unnecessary metadata.
- Support empty, loading, and error states.
- Preserve important context during pagination or navigation.

Data density must never justify exposing information beyond the user's authorization.

## 10. Accessibility and Semantics

- Prefer semantic HTML elements.
- Use appropriate heading hierarchy.
- Support keyboard-only interaction.
- Provide visible focus indicators.
- Associate descriptions and errors with their inputs.
- Use accessible names for icon-only controls.
- Support screen readers and browser zoom.
- Maintain sufficient contrast.
- Respect reduced-motion preferences.
- Do not communicate information through color alone.

Custom interactive elements must reproduce the accessibility behavior expected from their native semantic equivalents.

## 11. Localization

Web components must support French and English from the beginning.

- Use the shared localization system.
- Never hardcode visible interface strings.
- Support text expansion and different word lengths.
- Use locale-aware formatting for dates, numbers, and monetary amounts.
- Avoid layouts that assume one language's text length.
- Preserve consistent terminology across Web workflows.

## 12. Security and Trust

- Render only data authorized by the application.
- Treat client-side visibility as presentation, not authorization.
- Avoid exposing sensitive information in URLs or browser-visible metadata.
- Do not rely on disabled or hidden controls to enforce permissions.
- Keep authentication and authorization logic outside reusable presentation components.
- Provide clear feedback when an operation is restricted or unavailable.

## 13. Implementation Quality

- Reuse shared tokens rather than hardcoding visual values.
- Keep components focused and composable.
- Avoid unnecessary dependencies.
- Avoid duplicating business rules in presentation code.
- Provide stable component interfaces.
- Test responsive behavior and interaction states.
- Ensure consistent rendering across supported browsers.
- Prefer maintainable implementations over premature abstraction.

Web components should be independently testable wherever practical.

## 14. Boundaries

These guidelines do not define:

- Global application routing.
- Backend architecture or business rules.
- Authorization policies.
- Web page layouts and complete screen specifications.
- The native mobile component implementation.
- Independent design tokens or visual systems.

Those concerns are defined in their respective documentation sections.
