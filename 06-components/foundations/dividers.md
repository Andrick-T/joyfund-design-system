# Dividers

## 1. Purpose

The Divider component creates a visual separation between adjacent content elements or sections.

Its purpose is to improve content organization and readability without introducing unnecessary visual weight.

A divider must communicate a meaningful separation, not serve as decoration.

## 2. Variants

The component supports two variants:

| Variant    | Purpose                                                                         |
| ---------- | ------------------------------------------------------------------------------- |
| Full-width | Separates content across the available container width                          |
| Inset      | Separates content while preserving the surrounding horizontal content alignment |

The variant must be selected according to the structure of the surrounding content.

## 3. Orientation

The component supports two orientations:

- **Horizontal:** Separates vertically arranged content. This is the default orientation.
- **Vertical:** Separates horizontally arranged elements, such as adjacent navigation items or toolbar sections.

Vertical dividers must be used sparingly and only when they improve structural clarity.

## 4. Visual Appearance

Dividers must use semantic border color and width tokens.

Rules:

- Use the default subtle border treatment for ordinary content separation.
- Maintain sufficient contrast to remain perceivable without competing with content.
- Keep thickness consistent across equivalent contexts.
- Do not use shadows, gradients, or decorative effects.
- Do not use different colors merely to create visual variety.

Dividers must adapt to their available container dimensions without causing overflow.

## 5. Spacing

Dividers must respect the spacing system and the layout of their parent container.

- Preserve consistent spacing before and after the divider.
- Avoid adding redundant spacing when the parent layout already provides sufficient separation.
- Inset dividers must align with the relevant content boundary, not necessarily the outer container edge.
- Vertical dividers must respect the height and alignment of adjacent elements.

Spacing belongs to the surrounding layout or an explicitly defined component variant, not arbitrary local styling.

## 6. Usage Guidelines

Use dividers when:

- Separating consecutive items in a list.
- Distinguishing related sections within a larger content region.
- Separating groups of controls in a toolbar or navigation context.
- Improving scanability in dense information layouts.

Avoid dividers when:

- Spacing and typography already establish sufficient hierarchy.
- A new section heading provides a clearer separation.
- The divider would create unnecessary visual fragmentation.
- Repeated separators make a page or interface feel excessively dense.

Do not use dividers as substitutes for headings, labels, or meaningful content grouping.

## 7. Accessibility

Dividers are generally decorative and must not create unnecessary announcements for assistive technologies.

- Horizontal visual separators should use semantic separator behavior only when they represent a meaningful structural division.
- Decorative separators must be hidden from assistive technologies.
- Vertical separators must not imply an interaction or navigation action.
- Content relationships must remain understandable without relying exclusively on divider visibility.

## 8. Platform Behavior

### Web

- Use semantic HTML separators when the division has structural meaning.
- Use decorative elements for purely visual separation.
- Preserve alignment with the surrounding content container.
- Avoid unnecessary nested separator elements.

### Mobile

- Respect native layout and list-separation conventions.
- Maintain consistent inset alignment within native list structures.
- Avoid redundant separators when the platform component already provides them.
- Preserve sufficient visual distinction without increasing interface density.

Both implementations must communicate the same structural meaning while respecting platform conventions.

## 9. Component API

The conceptual component API includes:

| Property      | Purpose                                        |
| ------------- | ---------------------------------------------- |
| `orientation` | Horizontal or vertical                         |
| `variant`     | Full-width or inset                            |
| `decorative`  | Indicates whether the divider is purely visual |

The implementation may expose additional internal layout properties where required, but must not introduce unnecessary styling options.

## 10. Boundaries

The Divider component does not:

- Define section hierarchy or content structure.
- Control spacing across an entire page.
- Replace card boundaries or container styling.
- Provide interactive behavior.
- Define border tokens or visual design primitives.

These responsibilities belong to the relevant layout, content, and visual foundation specifications.
