# Design Tokens

**Status:** Proposed  
**Version:** 1.0.0  
**Scope:** Web Application and Native Mobile Application

## 1. Purpose

This section defines the structured design tokens used to implement JoyFund's visual system across web and native mobile applications.

Design tokens are the shared source of truth for visual values such as colors, typography, spacing, borders, elevation, and motion.

They translate the decisions established in `04-visual-foundations/` into reusable values that can be consumed by design tools, frontend components, and platform-specific implementations.

The objective is to ensure that the visual system remains consistent, maintainable, accessible, and adaptable as JoyFund evolves.

## 2. Directory Structure

```text
05-design-tokens/
│
├── README.md
├── token-architecture.md
│
├── primitives/
│   ├── colors.json
│   ├── typography.json
│   ├── spacing.json
│   ├── sizing.json
│   ├── borders.json
│   ├── elevation.json
│   ├── breakpoints.json
│   └── motion.json
│
├── semantic/
│   ├── colors.json
│   ├── typography.json
│   ├── spacing.json
│   ├── borders.json
│   ├── elevation.json
│   └── motion.json
│
└── platform/
    ├── web.json
    └── mobile.json
```

This structure separates foundational values, interface meaning, and platform-specific adaptations.

Additional files may be introduced when they represent a distinct token category or a justified implementation requirement. Avoid creating files that merely duplicate existing definitions.

## 3. Token Layers

### 3.1 Primitive tokens

Primitive tokens define raw visual values without assigning them a specific interface role.

Examples:

- `color.green.500`
- `color.blue.500`
- `spacing.4`
- `spacing.8`
- `radius.md`
- `shadow.2`
- `duration.standard`

Primitive tokens must not encode assumptions about a particular component or screen.

### 3.2 Semantic tokens

Semantic tokens describe the intended purpose of a value in the interface.

Examples:

- `color.text.primary`
- `color.surface.page`
- `color.border.default`
- `color.action.primary`
- `spacing.form.field-gap`
- `motion.transition.standard`

Semantic tokens should reference primitives wherever possible rather than introducing independent values.

They are the preferred token layer for ordinary interface implementation.

### 3.3 Platform tokens

Platform tokens define justified adaptations for the web application and native mobile application.

Examples include:

- Platform-specific typography rendering.
- Native control dimensions.
- Platform-specific interaction spacing.
- Native elevation behavior.
- Platform-specific motion implementation.

Platform tokens must preserve the meaning of shared semantic tokens.

A platform adaptation must not create a separate visual identity or contradict an approved product decision.

## 4. Source of Truth

The following documents are the authoritative sources for token definitions:

| Token category         | Foundation document                              |
| ---------------------- | ------------------------------------------------ |
| Colors                 | `04-visual-foundations/color-system.md`          |
| Typography             | `04-visual-foundations/typography.md`            |
| Spacing and layout     | `04-visual-foundations/spacing-and-layout.md`    |
| Sizing and breakpoints | `04-visual-foundations/grid-and-breakpoints.md`  |
| Borders and radius     | `04-visual-foundations/borders-and-radius.md`    |
| Elevation and shadows  | `04-visual-foundations/elevation-and-shadows.md` |
| Motion                 | `04-visual-foundations/motion-and-animation.md`  |

The foundation documents define visual decisions. The token files encode those decisions into structured, machine-readable values.

If a conflict exists, do not silently introduce a new value. Resolve the conflict through the design governance process and update the affected documentation.

## 5. Naming Convention

Token names must be:

- Descriptive.
- Consistent.
- Lowercase.
- Written in a predictable hierarchy.
- Independent of individual screen names whenever possible.

Use dot-separated names in documentation and logical token paths.

Examples:

```text
color.green.500
color.text.primary
spacing.16
radius.md
typography.body.font-size
motion.duration.standard
```

Avoid:

- Unclear abbreviations.
- Arbitrary names such as `color1` or `spaceA`.
- Component-specific names for values that are genuinely shared.
- Names that describe only a visual appearance when a semantic purpose exists.

Platform-specific tokens must include a clear platform namespace or remain inside their respective platform files.

## 6. Token Consumption Rules

Implementation must follow these rules:

1. Prefer semantic tokens in application components.
2. Use primitive tokens when defining semantic tokens or when a low-level value is genuinely required.
3. Use platform tokens only for documented platform-specific adaptations.
4. Do not introduce arbitrary visual values when an approved token already exists.
5. Do not duplicate token values across unrelated files.
6. Do not redefine business or transaction states through visual tokens.
7. Do not use a color token as a substitute for semantic status or application logic.
8. Do not hardcode visual values in reusable components when a token is appropriate.

A component should express its visual intent through semantic tokens rather than depend directly on a specific primitive value.

## 7. Relationship with Components

Tokens define visual values; components define how those values are applied.

For example:

- A button component consumes action, typography, border, spacing, and motion tokens.
- A campaign card consumes surface, text, border, spacing, and elevation tokens.
- A form field consumes typography, spacing, border, focus, and semantic state tokens.

Component-specific exceptions must be documented in the relevant component specification.

Do not create a new global token for every individual component variation.

## 8. Cross-Platform Consistency

Web and native mobile must share:

- Brand identity.
- Core color values.
- Semantic color meanings.
- Typography principles.
- Core spacing relationships.
- Accessibility requirements.
- Motion principles.

Platform-specific differences may exist in:

- Control dimensions.
- Typography rendering.
- Navigation behavior.
- Elevation implementation.
- Touch interaction requirements.
- Native component conventions.

These differences must be intentional and documented.

The goal is consistency of experience, not identical rendering across different platforms.

## 9. Accessibility Requirements

Tokens must support the accessibility requirements established by the design system.

In particular:

- Text and background combinations must meet approved contrast requirements.
- Focus indicators must remain clearly visible.
- Interactive elements must preserve sufficient target dimensions.
- Disabled states must remain distinguishable without relying on color alone.
- Motion tokens must support reduced-motion behavior.
- Typography tokens must support readable content across supported languages and screen sizes.

Accessibility must be considered when defining and changing tokens, not added as a final styling step.

## 10. Machine-Readable Format

Token source files must use valid JSON.

Requirements:

- Use consistent token paths.
- Keep values explicit and predictable.
- Use references for shared values where the chosen token format supports them.
- Avoid comments and trailing commas.
- Avoid embedding application logic in token files.
- Keep platform-specific overrides separate from shared definitions.

The exact reference syntax and transformation strategy are defined in `token-architecture.md`.

## 11. Change Management

Changes to tokens must follow the design governance and versioning rules.

A token change must be evaluated for:

- Impact on existing components.
- Web and mobile consistency.
- Accessibility.
- Existing screen specifications.
- Potential breaking changes.
- Required implementation updates.

Do not silently rename or remove a token that may already be consumed by the application.

Deprecated tokens must have a documented replacement and migration path.

## 12. Implementation Readiness

This section is considered ready for implementation when:

- The token architecture is defined.
- Primitive values match approved visual foundations.
- Semantic tokens provide meaningful interface roles.
- Platform adaptations are explicitly documented.
- Token names are consistent.
- JSON files are valid and machine-readable.
- Components can consume tokens without introducing arbitrary visual values.
- Accessibility requirements are represented in the token system.
- Token changes can be reviewed and versioned.

---

**Document ownership:** JoyFund Product and Design  
**Related documents:** `00-governance/design-governance.md`, `00-governance/versioning-and-change-management.md`, `04-visual-foundations/`, `06-components/`, `12-platform-implementation/`.
