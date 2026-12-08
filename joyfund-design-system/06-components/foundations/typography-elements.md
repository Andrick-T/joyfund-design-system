# Typography Elements

**Status:** Approved  
**Category:** Foundational Components  
**Platforms:** Web and Native Mobile

## 1. Purpose

This specification defines reusable components for displaying structured text across JoyFund.

It covers:

- Headings
- Body text
- Labels
- Supporting text
- Numeric and financial text
- Inline text emphasis

Font families, type scales, weights, and line heights are defined in the visual foundations and design tokens.

## 2. Components

### 2.1 Heading

Displays a section or content heading and establishes its semantic hierarchy.

**Supported levels:**

- Display
- Heading 1
- Heading 2
- Heading 3
- Heading 4

**Requirements:**

- Visual size and semantic heading level must be independently configurable where necessary.
- Web headings must use the appropriate HTML heading elements.
- Heading levels must follow a logical document hierarchy.
- Native headings must expose meaningful heading semantics to assistive technologies.
- Do not select a heading level solely to obtain a desired visual size.

### 2.2 Text

Displays standard paragraphs and inline content.

**Supported roles:**

- Body
- Body Large
- Body Small

**Requirements:**

- Support regular text and inline emphasis.
- Preserve readable line wrapping.
- Accommodate variable content length and localization.
- Avoid using body text roles as substitutes for headings or labels.

### 2.3 Label

Identifies an input or a clearly defined interface value.

**Requirements:**

- Form labels must be programmatically associated with their controls.
- Labels must remain distinguishable from supporting descriptions and validation messages.
- Do not use placeholder text as a replacement for a visible form label.

### 2.4 Supporting Text

Displays supplementary information associated with a component or content section.

Typical uses:

- Input instructions.
- Additional context.
- Short explanations.
- Secondary metadata.

Supporting text must remain visually subordinate without becoming difficult to read.

### 2.5 Caption

Displays concise secondary information associated with nearby content.

Typical uses:

- Image captions.
- Timestamps.
- Attribution.
- Supplementary metadata.

Captions must not contain information essential to completing a task unless that information is also available through an accessible alternative.

### 2.6 Overline

Displays short introductory or categorical text above a heading or content group.

Use sparingly for:

- Content categories.
- Section identifiers.
- Short contextual labels.

Overlines must not replace meaningful headings or carry essential information exclusively.

### 2.7 Numeric Text

Displays numerical values that require consistent alignment or formatting.

Typical uses:

- Donation amounts.
- Campaign totals.
- Percentages.
- Counts.
- Operational metrics.

**Requirements:**

- Use the established numeric typography tokens.
- Use tabular numerals where numerical alignment is important.
- Keep the currency symbol and amount visually associated.
- Preserve locale-specific number formatting.
- Do not perform currency conversion or financial calculations inside the presentation component.

## 3. Text Emphasis

Text components may support the following semantic emphasis:

| Emphasis | Purpose                               |
| -------- | ------------------------------------- |
| Strong   | Important content or key information  |
| Emphasis | Contextual emphasis within a sentence |
| Muted    | Secondary information                 |
| Inverse  | Text on an appropriate dark surface   |

Emphasis must communicate meaningful hierarchy, not serve as arbitrary decoration.

Color changes alone must not carry essential meaning.

## 4. Content and Localization

All visible text must support the application's localization system.

Components must accommodate:

- French and English.
- Variable string length.
- Localized punctuation.
- Accented characters and special characters.
- Locale-aware dates, numbers, and currencies.
- Dynamic content without clipping or forced truncation.

Truncation is permitted only when the full content remains accessible through an appropriate interaction or alternative presentation.

## 5. Platform Behavior

### Web

- Use semantic HTML elements.
- Preserve logical heading order.
- Associate labels and descriptions with their corresponding controls.
- Support text selection and browser zoom.
- Avoid using generic containers when a semantic text element is appropriate.

### Native Mobile

- Expose heading and text roles to screen readers where appropriate.
- Support system text scaling.
- Allow text to wrap naturally.
- Avoid fixed-height text containers that clip enlarged or localized content.

The same semantic text roles may use platform-specific rendering.

## 6. Component API Contract

The implementation should support these conceptual properties where applicable:

| Property            | Description                                   |
| ------------------- | --------------------------------------------- |
| `role`              | Semantic text role                            |
| `level`             | Heading hierarchy level                       |
| `emphasis`          | Semantic emphasis treatment                   |
| `color`             | Approved semantic text color                  |
| `align`             | Text alignment                                |
| `numberOfLines`     | Optional line limit                           |
| `children`          | Text content or supported inline content      |
| `accessibilityRole` | Platform accessibility semantics where needed |

Not every property applies to every text component. Keep individual APIs minimal and specific to their responsibilities.

## 7. Exclusions

This specification does not define:

- Font families, weights, and type scales.
- Editorial content strategy.
- Localization workflows and translation management.
- Form validation behavior.
- Currency calculation or formatting business rules.
- Screen-level typography layouts.

These responsibilities remain in their respective design system documents.
