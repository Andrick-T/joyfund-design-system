# Borders and Radius

**Status:** Proposed  
**Version:** 1.0.0  
**Scope:** Web application and native mobile application  
**Platforms:** Responsive web, iOS and Android

## 1. Purpose

This document defines JoyFund's border and corner-radius system.

It establishes the rules for:

- Border widths and styles.
- Border colors and semantic usage.
- Component corner radii.
- Dividers and separators.
- Surface boundaries.
- Interactive and validation states.
- Platform-specific rendering.

The objective is to create a consistent, restrained visual structure without making every component appear enclosed or unnecessarily rounded.

## 2. Design principles

JoyFund's border and radius system follows five principles:

- **Structural clarity:** Borders must communicate boundaries, grouping, or interaction states.
- **Visual restraint:** Avoid unnecessary outlines and nested containers.
- **Functional consistency:** Similar components must use consistent border treatments.
- **Purposeful geometry:** Corner radii must reflect the component's function and scale.
- **Accessibility:** Interactive boundaries and focus indicators must remain perceivable.

Borders and rounded corners are supporting visual tools. They must not replace spacing, hierarchy, or meaningful content organization.

## 3. Border system

### 3.1 Border widths

JoyFund uses a restricted border-width scale.

| Token                 | Value | Intended use                             |
| --------------------- | ----: | ---------------------------------------- |
| `border-width-none`   |   0px | Components without visible borders       |
| `border-width-thin`   |   1px | Standard boundaries, inputs, dividers    |
| `border-width-strong` |   2px | Selected emphasis and interaction states |
| `border-width-focus`  |   2px | Keyboard focus indicators                |

A 1px border is the default.

A 2px border is reserved for states or components that require additional visual emphasis.

Decorative thick borders are not part of the standard interface language.

### 3.2 Border styles

| Style  | Usage                                                                       |
| ------ | --------------------------------------------------------------------------- |
| Solid  | Default component boundaries and dividers                                   |
| Dashed | Selected pending or incomplete boundaries where the visual meaning is clear |
| Dotted | Not used as a standard interface treatment                                  |
| Double | Not used                                                                    |

Solid borders are the default throughout the application.

Dashed borders may be used for specific empty upload areas or clearly identified pending content. They must not replace semantic status indicators.

## 4. Border colors

Border colors must use the canonical semantic tokens defined in `color-system.md`.

| Token            | Value     | Usage                                       |
| ---------------- | --------- | ------------------------------------------- |
| `border.default` | `#DCE2DC` | Standard component boundaries               |
| `border.strong`  | `#AEBBB2` | Emphasized boundaries and selected controls |
| `border.focus`   | `#236FA6` | Keyboard focus and focus-visible states     |
| `border.error`   | `#B33A3A` | Invalid fields and error boundaries         |
| `border.success` | `#237A50` | Confirmed success-related boundaries        |

Rules:

- Use `border.default` for ordinary component separation.
- Use `border.strong` when a boundary requires greater definition.
- Use semantic colors only when the component communicates the corresponding state.
- Never use brand colors as arbitrary decorative outlines.
- Do not rely on border color alone to communicate validation or status.
- Check contrast against adjacent surfaces and component states.

No additional border color values may be introduced locally when an existing semantic token is appropriate.

## 5. Corner-radius system

### 5.1 Radius tokens

JoyFund uses a restrained radius scale.

| Token         |  Value | Intended use                                  |
| ------------- | -----: | --------------------------------------------- |
| `radius-none` |    0px | Square structural elements                    |
| `radius-xs`   |    2px | Very small visual details                     |
| `radius-sm`   |    4px | Compact controls and subtle boundaries        |
| `radius-md`   |    8px | Standard buttons, inputs, and small panels    |
| `radius-lg`   |   12px | Larger panels and selected content containers |
| `radius-xl`   |   16px | Prominent feature surfaces                    |
| `radius-full` | 9999px | Circular elements and pill-shaped controls    |

### 5.2 Default radius assignments

| Component                   | Default radius                |
| --------------------------- | ----------------------------- |
| Text inputs                 | `radius-md`                   |
| Select controls             | `radius-md`                   |
| Standard buttons            | `radius-md`                   |
| Small badges                | `radius-sm` or `radius-full`  |
| Status indicators           | `radius-full`                 |
| Standard content panels     | `radius-lg`                   |
| Dialogs and modals          | `radius-lg`                   |
| Campaign feature surfaces   | `radius-lg`                   |
| Image thumbnails            | `radius-md`                   |
| Avatars                     | `radius-full`                 |
| Full-screen mobile surfaces | Platform-appropriate geometry |

These assignments establish defaults. Individual component specifications may define a justified exception.

### 5.3 Radius rules

- Use smaller radii for compact functional controls.
- Use moderate radii for larger content surfaces.
- Use full rounding only for circular or intentionally pill-shaped elements.
- Avoid applying the largest radius to every card and container.
- Do not combine several unrelated radius values within the same component.
- Keep nested component radii visually coherent.
- Do not use rounded corners to make unrelated components appear grouped.

## 6. Visual language and component treatment

JoyFund must not rely on rounded cards as its universal layout pattern.

Use the following hierarchy:

1. **Page-level composition:** Primarily defined by layout, spacing, and typography.
2. **Content sections:** Prefer spacing, headings, and subtle separators.
3. **Interactive controls:** Use consistent borders and moderate radii where appropriate.
4. **Distinct content surfaces:** Use background and border treatment only when the surface has a clear functional purpose.
5. **Status and selection:** Use explicit semantic indicators and accessible interaction states.

### 6.1 Cards and panels

A card or panel is appropriate when it:

- Groups content that belongs together.
- Represents a distinct object, such as a campaign or transaction.
- Provides a meaningful interactive boundary.
- Separates a secondary information area from the main task.

A card is not appropriate merely because a section contains text or an image.

Rules:

- Avoid unnecessary nested cards.
- Avoid borders around every dashboard metric.
- Prefer spacing and typography when they already provide sufficient separation.
- Use consistent radius and border treatment for equivalent component types.
- Do not combine strong borders, heavy shadows, and large radii without a functional reason.

### 6.2 Forms and inputs

Form controls require clear and consistent boundaries.

Requirements:

- Standard inputs use a 1px default border.
- Focused controls use the approved focus treatment.
- Invalid controls use the semantic error border.
- Disabled controls must remain distinguishable without suggesting interactivity.
- Selected options must communicate selection through more than a subtle border color change.
- Validation messages must remain visually associated with their corresponding field.

### 6.3 Tables and data regions

Tables and dense information regions should use restrained separators.

Rules:

- Prefer horizontal dividers between rows.
- Avoid enclosing every cell in a complete border grid.
- Use stronger boundaries only to distinguish meaningful table regions.
- Preserve readable separation between headers and data.
- Avoid excessive rounded containers around individual rows.

## 7. Dividers and separators

Dividers are used to separate content without creating unnecessary containers.

### 7.1 Standard divider

- Width: 1px.
- Style: solid.
- Color: `border.default`.

### 7.2 Strong divider

- Width: 1px or 2px where justified.
- Color: `border.strong`.
- Usage: Important structural separation.

### 7.3 Divider rules

- Prefer horizontal dividers for vertically arranged content.
- Use vertical dividers only when they clarify a real structural relationship.
- Do not add dividers between every element in a group.
- Use spacing instead when the relationship between elements is already clear.
- Dividers must not reduce readability or visual hierarchy.

## 8. Interactive states

Borders must communicate component states consistently.

| State         | Border treatment                                                   |
| ------------- | ------------------------------------------------------------------ |
| Default       | `border.default`, 1px                                              |
| Hover         | Stronger boundary where useful                                     |
| Focus-visible | `border.focus`, 2px                                                |
| Selected      | Strong boundary plus a visible selection indicator                 |
| Error         | `border.error`, 1px                                                |
| Success       | `border.success`, 1px where meaningful                             |
| Disabled      | Muted boundary with an appropriately disabled component appearance |

### 8.1 Focus treatment

Keyboard focus must be clearly visible.

Requirements:

- Use the approved focus color.
- Use a 2px focus indicator.
- Maintain sufficient contrast with adjacent surfaces.
- Do not remove browser or platform focus visibility without providing an equivalent.
- Ensure focus indicators are not clipped by parent containers.
- Focus must remain visible around rounded components.

The exact offset and outline behavior may be defined by the component interaction specification.

## 9. Web and native mobile consistency

The semantic border and radius system is shared across web and mobile.

However, platform implementations must respect their respective conventions.

### Web

- Use centralized CSS tokens.
- Preserve clear focus-visible states.
- Avoid browser-default inconsistencies by defining component styles explicitly.
- Maintain consistent border widths and radius assignments.

### Native mobile

- Use the same semantic border and radius roles.
- Respect platform-native controls where their use is appropriate.
- Do not force web-specific outline behavior onto native components.
- Preserve visible selected, disabled, error, and focus states where applicable.
- Account for native clipping and touch interaction behavior.

The same component role should have a consistent visual identity even when its rendering differs between platforms.

## 10. Accessibility requirements

Border and radius treatments must support accessible interaction.

Requirements:

- Essential component boundaries and state indicators must have sufficient contrast.
- Focus indicators must meet applicable WCAG 2.2 AA requirements.
- Interactive components must not depend on subtle border differences alone to communicate state.
- Error and success states must include text or another meaningful indicator.
- Selected states must remain identifiable without relying exclusively on color.
- Rounded corners must not clip focus indicators or meaningful content.
- Border treatment must not reduce the visible size of interactive targets.

For web, the focus appearance implementation must be evaluated against WCAG 2.2 focus appearance requirements where applicable.

## 11. Implementation rules

All border and radius values must be centralized in the design-token system.

Recommended token namespaces:

- `border.width.*`
- `border.style.*`
- `border.color.*`
- `radius.*`

Implementation requirements:

1. Use semantic border tokens.
2. Use the approved radius scale.
3. Keep component-specific exceptions documented.
4. Avoid arbitrary radius values.
5. Avoid duplicating semantic colors as local border values.
6. Ensure focus states remain visible.
7. Keep web and native implementations aligned by semantic role.
8. Do not introduce decorative border treatments without design-system approval.

## 12. Prohibited practices

The following are not permitted without an approved design-system change:

- Applying large rounded corners to every component.
- Enclosing every content section in a bordered card.
- Using multiple strong borders in nested components.
- Using arbitrary border colors.
- Using semantic colors for decoration.
- Using borders as the only indicator of selection or validation.
- Removing visible focus treatment.
- Applying inconsistent radii to equivalent controls.
- Using excessive table cell borders.
- Combining heavy borders, shadows, and large radii without a clear purpose.

## 13. Implementation acceptance criteria

An implementation is compliant when:

1. Border widths follow the approved scale.
2. Border colors use canonical semantic tokens.
3. Component radii follow the defined assignments.
4. Content grouping does not depend excessively on bordered cards.
5. Dividers are used consistently and purposefully.
6. Interactive states are clearly distinguishable.
7. Keyboard focus remains visible and accessible.
8. Error and success states include non-color indicators.
9. Web and native mobile preserve the same semantic component treatment.
10. No unapproved border or radius values are introduced.

## 14. Relationship to other documents

This document defines borders, separators, and corner radii.

- `visual-identity.md` defines the visual direction.
- `color-system.md` defines canonical border and semantic colors.
- `typography.md` defines text hierarchy.
- `spacing-and-layout.md` defines spatial relationships and component spacing.
- `grid-and-breakpoints.md` defines responsive composition.
- `elevation-and-shadows.md` defines depth and surface elevation.
- Component specifications define precise border and radius behavior for individual controls and surfaces.
