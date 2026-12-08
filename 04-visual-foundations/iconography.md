# Iconography

**Status:** Proposed  
**Version:** 1.0.0  
**Scope:** Web application and native mobile application  
**Platforms:** Responsive web, iOS and Android

## 1. Purpose

This document defines JoyFund's iconography system.

It establishes the visual style, icon library, sizing, stroke treatment, alignment, semantic usage, and implementation rules for icons across the platform.

The objective is to make icons recognizable, consistent, accessible, and useful without introducing unnecessary visual decoration.

## 2. Iconography principles

JoyFund icons must follow these principles:

- **Recognizability:** Icons must use familiar visual representations.
- **Consistency:** All interface icons must follow one coherent visual language.
- **Purpose:** Every icon must communicate an action, object, status, or navigation concept.
- **Clarity:** Icons must remain understandable at their intended display sizes.
- **Restraint:** Avoid decorative icons that do not improve comprehension.
- **Accessibility:** Essential meaning must never depend on an icon alone.
- **Cross-platform consistency:** Web and mobile must use equivalent icon semantics and visual treatment.

Icons support the interface. They must not replace clear labels when users need textual information to understand an action.

## 3. Primary icon library

**Lucide is the official icon library for JoyFund.**

Lucide provides a consistent outline-based visual language suitable for functional interfaces.

It must be used as the primary source for:

- Navigation icons.
- Action icons.
- Form and input icons.
- Status and feedback icons.
- Campaign and donation interface icons.
- Dashboard and administrative icons.
- Utility and system icons.

### 3.1 Library rules

- Use icons from the official Lucide library.
- Use the same icon semantics across web and native mobile.
- Do not mix Lucide with unrelated icon libraries.
- Do not introduce emoji as substitutes for interface icons.
- Do not use arbitrary SVG artwork as functional icons.
- Do not use brand logos as generic interface icons.
- Custom icons require explicit design-system approval.

### 3.2 Implementation consistency

The implementation must use a consistent Lucide version across the application wherever the platform's technical architecture allows it.

Icon names must be referenced through a centralized icon mapping or approved component API.

Components must not independently select visually similar icons for the same semantic action.

## 4. Visual style

JoyFund uses a clean outline icon style.

Default visual characteristics:

| Property             | Standard                    |
| -------------------- | --------------------------- |
| Style                | Outline                     |
| Default stroke width | 2px                         |
| Default line caps    | Rounded                     |
| Default line joins   | Rounded                     |
| Fill                 | None by default             |
| Geometry             | Simple and recognizable     |
| Rendering            | Consistent vector rendering |

Filled icons may be used selectively when they communicate a meaningful state, selection, or distinction and are available within the approved icon system.

Do not mix filled and outlined variants arbitrarily within the same navigation group or component.

## 5. Icon sizes

JoyFund uses a standardized icon-size scale.

| Token      | Size | Intended use                                  |
| ---------- | ---: | --------------------------------------------- |
| `icon-xs`  | 12px | Compact metadata and supplementary indicators |
| `icon-sm`  | 16px | Dense controls and secondary actions          |
| `icon-md`  | 20px | Standard interface icons                      |
| `icon-lg`  | 24px | Primary navigation and common actions         |
| `icon-xl`  | 32px | Prominent feature or status illustrations     |
| `icon-2xl` | 48px | Empty states and selected feature contexts    |

### 5.1 Default assignments

| Context                   | Default size |
| ------------------------- | -----------: |
| Inline text icon          |         16px |
| Standard button           |         20px |
| Form control              |         20px |
| Desktop navigation        |         20px |
| Mobile navigation         |         24px |
| Toolbar action            |         20px |
| Status indicator          |         16px |
| Empty state               |      32–48px |
| Prominent feature section |         32px |

The 20px size is the standard default for ordinary interface icons.

Icons must not be enlarged simply to fill available space.

## 6. Color usage

Icons must use semantic color tokens from `color-system.md`.

| Context                 | Recommended color role            |
| ----------------------- | --------------------------------- |
| Standard interface icon | `text.secondary`                  |
| High-emphasis icon      | `text.primary`                    |
| Primary action icon     | Corresponding action foreground   |
| Brand-related icon      | `text.brand` or `text.brand-blue` |
| Disabled icon           | `text.disabled`                   |
| Success icon            | Semantic success foreground       |
| Warning icon            | Semantic warning foreground       |
| Error icon              | Semantic error foreground         |
| Information icon        | Semantic information foreground   |
| Inverse icon            | `text.inverse`                    |

Rules:

- Do not assign arbitrary colors to individual icons.
- Use semantic colors according to the icon's function.
- Brand colors must not be applied to every icon.
- Status colors must only be used when the icon communicates the corresponding status.
- Ensure adequate contrast against the actual background.
- Never use color as the only way to communicate icon meaning.

## 7. Icon and text relationships

Icons must have predictable relationships with adjacent text.

### 7.1 Spacing

| Relationship              | Spacing |
| ------------------------- | ------: |
| Icon and button label     |     8px |
| Icon and navigation label |     8px |
| Icon and inline text      |   4–8px |
| Icon and form label       |     8px |
| Icon and status text      |   4–8px |

Use the shared spacing tokens defined in `spacing-and-layout.md`.

### 7.2 Placement

- Leading icons are preferred for actions and navigation.
- Trailing icons may indicate expansion, navigation, or secondary actions.
- Icons must align optically with adjacent text.
- Icons must not disrupt label reading order.
- Do not place icons between words within ordinary text.
- Avoid redundant icons when the text already provides sufficient clarity.

### 7.3 Icon-only controls

Icon-only controls are permitted when their meaning is sufficiently recognizable or established by context.

Requirements:

- Provide an accessible name.
- Provide an appropriate tooltip on web where useful.
- Preserve sufficient touch-target dimensions.
- Use a consistent visual container where the control requires a distinct interactive boundary.
- Avoid unfamiliar icons without supporting labels.

Important actions such as payment confirmation, recurring donation cancellation, or destructive operations must not rely on an icon alone.

## 8. Semantic icon conventions

Equivalent actions and concepts must use the same icon consistently across the application.

The following conventions are the canonical starting point for the icon mapping.

| Semantic meaning | Approved Lucide icon              |
| ---------------- | --------------------------------- |
| Home             | `house`                           |
| Search           | `search`                          |
| Notifications    | `bell`                            |
| User account     | `user-round`                      |
| Settings         | `settings`                        |
| Help             | `circle-help`                     |
| Information      | `info`                            |
| Back             | `arrow-left`                      |
| Forward          | `arrow-right`                     |
| External link    | `external-link`                   |
| Close            | `x`                               |
| Menu             | `menu`                            |
| Expand           | `chevron-down`                    |
| Collapse         | `chevron-up`                      |
| Next item        | `chevron-right`                   |
| Previous item    | `chevron-left`                    |
| Calendar         | `calendar-days`                   |
| Clock            | `clock`                           |
| Location         | `map-pin`                         |
| Phone            | `phone`                           |
| Email            | `mail`                            |
| Edit             | `pencil`                          |
| Delete           | `trash-2`                         |
| Download         | `download`                        |
| Upload           | `upload`                          |
| Share            | `share-2`                         |
| Copy             | `copy`                            |
| Filter           | `list-filter`                     |
| Sort             | `arrow-up-down`                   |
| Menu actions     | `more-horizontal`                 |
| Verified         | `badge-check`                     |
| Success          | `circle-check`                    |
| Warning          | `triangle-alert`                  |
| Error            | `circle-x`                        |
| Pending          | `clock-3`                         |
| Security         | `shield-check`                    |
| Lock             | `lock`                            |
| Visibility       | `eye`                             |
| Hidden content   | `eye-off`                         |
| Attachment       | `paperclip`                       |
| Document         | `file-text`                       |
| Image            | `image`                           |
| Heart or support | `heart`                           |
| Donation         | `hand-heart`                      |
| Campaign         | `flag`                            |
| Target           | `target`                          |
| Progress         | `chart-no-axes-column-increasing` |
| Analytics        | `chart-line`                      |
| Users            | `users`                           |
| Hospital         | `hospital`                        |
| Team member      | `user-round-check`                |

The implementation must verify that each icon name exists in the installed Lucide version. Where a name is unavailable, select the closest semantically equivalent Lucide icon and update the centralized mapping.

This mapping must be reused rather than independently recreated across screens.

## 9. Navigation icon rules

Navigation icons must remain consistent across equivalent navigation items.

Requirements:

- Use 20px icons for standard desktop navigation.
- Use 24px icons for primary native mobile navigation.
- Keep stroke weight consistent.
- Use the same icon for the same navigation destination across roles whenever the destination has the same meaning.
- Avoid using icons to distinguish roles when a clear label is more appropriate.
- Selected navigation states must combine icon treatment with another visible indicator, such as a label, background, or selection marker.
- Avoid mixing outline and filled icon families within the same navigation system.

Navigation hierarchy and role-specific destinations are defined in `navigation-model.md`.

## 10. Status and feedback icons

Status icons must reinforce the semantic state communicated by the interface.

| Status      | Icon             | Additional requirement                         |
| ----------- | ---------------- | ---------------------------------------------- |
| Success     | `circle-check`   | Accompany with clear confirmation text         |
| Warning     | `triangle-alert` | Explain the relevant condition                 |
| Error       | `circle-x`       | Provide an understandable error message        |
| Information | `info`           | Include useful explanatory content             |
| Pending     | `clock-3`        | Indicate that an operation is not yet complete |

Rules:

- Do not use status icons decoratively.
- Never communicate payment success through a green icon alone.
- Pending payments must not appear as successful transactions.
- Failure and cancellation must remain visually distinguishable.
- Status icons must be consistent across donor and frontline interfaces.

## 11. Brand and custom icons

JoyFund's official logo and approved brand assets are governed by `visual-identity.md`.

Brand symbols must not be recreated using generic Lucide icons.

Custom icons may be introduced only when:

- The concept has no suitable existing Lucide equivalent.
- The icon communicates a recurring product-specific concept.
- The visual treatment follows the established icon style.
- The icon has a documented semantic name and intended use.
- It is approved and added to the centralized icon inventory.

Custom icons must be delivered as optimized SVG assets and must remain visually compatible with the primary icon library.

## 12. Accessibility requirements

All icons must support accessible interaction.

Requirements:

- Decorative icons must be hidden from assistive technologies.
- Functional icons must have an accessible name through their interactive control.
- Icon-only buttons must expose an appropriate accessible label.
- Essential information must never be communicated through an icon alone.
- Icons must remain distinguishable against their background.
- Touch targets must follow the requirements defined in the interaction and accessibility specifications.
- Icon animations must respect reduced-motion preferences.
- Avoid ambiguous or unfamiliar pictograms for critical operations.

For web, decorative SVG icons should generally use `aria-hidden="true"` and must not create redundant screen-reader announcements.

For native mobile, accessible labels and traits must be provided through the platform's accessibility APIs.

## 13. Implementation rules

The icon system must be centralized.

Recommended token and implementation structure:

- `icon.size.*`
- `icon.color.*`
- `icon.stroke-width.default`
- `icon.library`
- `icon.mapping.*`

Implementation requirements:

1. Use Lucide as the primary icon source.
2. Centralize semantic icon mappings.
3. Reuse the same mapping for equivalent actions.
4. Use approved icon-size tokens.
5. Use semantic color tokens.
6. Keep stroke treatment consistent.
7. Provide accessible names for functional icons.
8. Avoid embedding arbitrary icon SVGs directly inside unrelated components.
9. Document approved custom icons.
10. Verify icon availability against the installed library version.

## 14. Prohibited practices

The following are not permitted without an approved design-system change:

- Mixing unrelated icon libraries.
- Using emoji as functional interface icons.
- Introducing decorative icons without a clear purpose.
- Using inconsistent icon variants for the same action.
- Applying arbitrary icon colors.
- Using icons without accessible names in icon-only controls.
- Using icons as the sole indicator of critical status.
- Replacing text labels with ambiguous pictograms.
- Using excessive icon sizes to fill empty space.
- Creating custom icons when a suitable approved icon already exists.

## 15. Implementation acceptance criteria

An implementation is compliant when:

1. Lucide is the primary icon library.
2. Functional icons follow the approved outline style.
3. Icon sizes use the defined scale.
4. Icon colors use semantic color tokens.
5. Equivalent actions use consistent semantic mappings.
6. Navigation and status icons follow the established conventions.
7. Icon-only controls have accessible names.
8. Decorative icons do not create redundant accessibility announcements.
9. Web and native mobile use equivalent icon semantics.
10. Custom icons are documented and approved.

## 16. Relationship to other documents

This document defines iconography rules and implementation standards.

- `visual-identity.md` defines the brand's visual expression.
- `color-system.md` defines icon color roles.
- `typography.md` defines text hierarchy and icon-label relationships.
- `spacing-and-layout.md` defines spacing around icons and controls.
- `borders-and-radius.md` defines boundaries around icon controls.
- `elevation-and-shadows.md` defines depth for floating icon controls.
- `motion-and-animation.md` defines icon animation behavior.
- `navigation-model.md` defines navigation meaning and hierarchy.
- Component specifications define the exact icon usage for individual interface elements.
