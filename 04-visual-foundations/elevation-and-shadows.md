# Elevation and Shadows

**Status:** Proposed  
**Version:** 1.0.0  
**Scope:** Web application and native mobile application  
**Platforms:** Responsive web, iOS and Android

## 1. Purpose

This document defines JoyFund's elevation system and shadow usage.

It establishes how visual depth is represented across the application, including:

- Surface elevation levels.
- Shadow tokens.
- Overlay hierarchy.
- Floating interface elements.
- Modal and dialog separation.
- Platform-specific rendering.
- Accessibility and interaction requirements.

The objective is to create a clear visual hierarchy without introducing unnecessary depth, decorative shadows, or excessive layering.

## 2. Design principles

JoyFund follows these elevation principles:

- **Elevation must communicate hierarchy:** A shadow must indicate a meaningful relationship between surfaces.
- **Minimal depth:** Most interface elements remain visually flat.
- **Functional separation:** Elevation is reserved for elements that overlap or temporarily appear above other content.
- **Consistent layering:** Elements at equivalent interaction levels must use consistent elevation.
- **Subtle rendering:** Shadows must remain restrained and must not compete with content.
- **Platform appropriateness:** Web and native mobile may use different rendering techniques while preserving the same semantic elevation hierarchy.

Elevation is not a decorative styling mechanism and must not be used to make ordinary components appear more important.

## 3. Elevation model

JoyFund uses five semantic elevation levels.

| Token         | Level | Intended use                                         |
| ------------- | ----: | ---------------------------------------------------- |
| `elevation-0` |     0 | Default page surfaces and ordinary content           |
| `elevation-1` |     1 | Subtle floating or temporarily emphasized elements   |
| `elevation-2` |     2 | Menus, popovers, and dropdown panels                 |
| `elevation-3` |     3 | Dialogs, modals, and prominent overlays              |
| `elevation-4` |     4 | Critical overlays and system-level floating surfaces |

### 3.1 Elevation rules

- `elevation-0` is the default for most interface content.
- `elevation-1` is used sparingly.
- `elevation-2` is reserved for interactive floating panels.
- `elevation-3` is used for modal surfaces.
- `elevation-4` is reserved for exceptional high-priority overlays.
- Higher elevation must correspond to a meaningful layering relationship.
- Do not assign elevation based solely on visual importance.

Elevation levels represent semantic stacking relationships. They do not require identical shadow rendering across platforms.

## 4. Shadow tokens

The following values define the canonical web shadow scale.

| Token         | CSS shadow                           | Intended use                       |
| ------------- | ------------------------------------ | ---------------------------------- |
| `shadow-none` | `none`                               | Default flat surfaces              |
| `shadow-1`    | `0 1px 2px rgba(31, 41, 38, 0.06)`   | Subtle floating separation         |
| `shadow-2`    | `0 4px 12px rgba(31, 41, 38, 0.08)`  | Menus and popovers                 |
| `shadow-3`    | `0 8px 24px rgba(31, 41, 38, 0.12)`  | Dialogs and modals                 |
| `shadow-4`    | `0 16px 40px rgba(31, 41, 38, 0.16)` | Exceptional high-priority overlays |

These values are starting implementation tokens and must remain consistent across components.

Rules:

- Use the smallest shadow that communicates the required separation.
- Avoid combining multiple shadow tokens on the same surface.
- Do not use colored shadows as a standard brand treatment.
- Do not use large blurred shadows on ordinary cards.
- Avoid permanent shadows on elements that are already clearly separated by their background or border.
- Do not create local shadow variants without an approved design-system change.

## 5. Surface elevation assignments

| Interface element              | Elevation     | Shadow        |
| ------------------------------ | ------------- | ------------- |
| Page background                | `elevation-0` | `shadow-none` |
| Standard content section       | `elevation-0` | `shadow-none` |
| Campaign listing item          | `elevation-0` | `shadow-none` |
| Standard form                  | `elevation-0` | `shadow-none` |
| Input and button               | `elevation-0` | `shadow-none` |
| Subtle floating action element | `elevation-1` | `shadow-1`    |
| Dropdown menu                  | `elevation-2` | `shadow-2`    |
| Popover                        | `elevation-2` | `shadow-2`    |
| Modal or dialog                | `elevation-3` | `shadow-3`    |
| Critical overlay               | `elevation-4` | `shadow-4`    |

A campaign card or content panel must not receive a permanent shadow simply because it is visually presented as a distinct content item.

Its separation should primarily come from layout, spacing, typography, and appropriate surface treatment.

## 6. Overlays and floating elements

Elevation is most useful when interface elements overlap the normal content flow.

### 6.1 Dropdown menus and popovers

Requirements:

- Use `elevation-2`.
- Use a clearly defined surface background.
- Apply the standard border treatment where necessary.
- Maintain adequate separation from surrounding content.
- Ensure the overlay does not obscure essential actions or information unnecessarily.

### 6.2 Dialogs and modals

Requirements:

- Use `elevation-3`.
- Use a visible backdrop to separate the dialog from the underlying interface.
- Maintain a clear focus and interaction hierarchy.
- Preserve sufficient contrast between the dialog and backdrop.
- Prevent interaction with blocked background content where modal behavior is intended.
- Ensure keyboard focus and dismissal behavior remain accessible.

### 6.3 Critical overlays

`elevation-4` is reserved for exceptional interface elements requiring the highest visual stacking priority.

It must not become a general-purpose component style.

Critical overlays must have explicit interaction, dismissal, and accessibility behavior.

## 7. Backdrop treatment

A backdrop may be used to communicate that the underlying interface is temporarily inactive or visually subordinate.

The canonical web backdrop token is:

`overlay.backdrop = rgba(31, 41, 38, 0.48)`

Rules:

- Use backdrops for modal interactions that block the underlying interface.
- Do not use backdrops for ordinary dropdowns or non-blocking popovers.
- Preserve the readability of the foreground surface.
- Do not rely on blur as the primary separation mechanism.
- Do not apply unnecessary backdrop effects to increase visual decoration.

Backdrop opacity may be adjusted only when required by a documented accessibility or platform-specific constraint.

## 8. Interaction states and elevation

Elevation may change during interaction only when it communicates a real change in layering or interaction priority.

Examples:

| State                                 | Expected behavior                 |
| ------------------------------------- | --------------------------------- |
| Default content                       | No shadow                         |
| Hover on ordinary content             | No automatic elevation change     |
| Hover on interactive floating element | Maintain its assigned elevation   |
| Open dropdown                         | Apply `elevation-2`               |
| Open modal                            | Apply `elevation-3`               |
| Critical overlay                      | Apply `elevation-4`               |
| Dismissed overlay                     | Remove its elevation and backdrop |

Hover must not be used to make every campaign card, button, or content section appear to float.

## 9. Web implementation

The web application must implement elevation through centralized CSS shadow and stacking tokens.

Requirements:

- Use semantic elevation tokens rather than arbitrary `box-shadow` declarations.
- Define a consistent overlay stacking hierarchy.
- Avoid creating unnecessary stacking contexts.
- Ensure shadows are not clipped by parent containers.
- Preserve visible focus indicators above surrounding surfaces.
- Ensure overlay positioning and stacking work with responsive layouts.
- Do not use shadow intensity as the sole indicator of interaction state.

Elevation and z-index must be managed as related but distinct concepts. A shadow communicates visual depth; z-index controls actual stacking order.

### 9.1 Recommended stacking tokens

| Token        | Z-index | Intended use                          |
| ------------ | ------: | ------------------------------------- |
| `z-base`     |       0 | Normal content                        |
| `z-sticky`   |     100 | Sticky navigation and contextual bars |
| `z-dropdown` |     200 | Dropdowns and popovers                |
| `z-overlay`  |     300 | Modal backdrops                       |
| `z-modal`    |     400 | Modal and dialog surfaces             |
| `z-toast`    |     500 | Global notifications                  |
| `z-critical` |     600 | Exceptional critical overlays         |

These values define the application-level stacking hierarchy. Components must not introduce arbitrary z-index values without a documented reason.

## 10. Native mobile implementation

Native mobile must preserve the semantic elevation model while respecting iOS and Android rendering conventions.

Requirements:

- Use native platform elevation and shadow APIs where appropriate.
- Maintain consistent visual depth between equivalent components.
- Respect system modal and navigation presentation patterns.
- Avoid unnecessary shadows on ordinary content.
- Preserve contrast and visible boundaries when native shadow rendering differs.
- Ensure shadows do not interfere with touch interaction or clipping.

The web shadow values must not be copied mechanically into native implementations.

The native implementation should reproduce the intended visual hierarchy, not necessarily the exact CSS shadow geometry.

## 11. Accessibility requirements

Elevation must not be the only way to communicate important information.

Requirements:

- Modal and overlay states must be communicated through interaction behavior and accessible semantics.
- Foreground and background content must retain sufficient contrast.
- Focus indicators must remain visible over elevated surfaces.
- Important boundaries must remain identifiable without shadows.
- Overlays must preserve keyboard and assistive-technology navigation.
- Reduced visual effects must not compromise the functional hierarchy.

Where a user or platform preference reduces transparency or motion, the interface must remain understandable without relying on visual effects.

## 12. Performance considerations

Shadows must be implemented efficiently.

Requirements:

- Avoid excessive shadow layers.
- Avoid animating large blurred shadows unnecessarily.
- Prefer opacity and transform transitions when animation is needed.
- Avoid filters and backdrop effects unless they provide a clear usability benefit.
- Ensure shadow rendering does not create unnecessary performance costs on lower-end mobile devices.

The visual system must remain lightweight and performant across supported devices.

## 13. Prohibited practices

The following are not permitted without an approved design-system change:

- Applying shadows to every card or panel.
- Using shadows as a substitute for layout hierarchy.
- Combining multiple shadows to create decorative depth.
- Using colored brand shadows as a standard treatment.
- Introducing arbitrary shadow values.
- Using excessive blur or dark shadow opacity.
- Animating shadows continuously.
- Using elevation to imply importance without a layering relationship.
- Creating inconsistent z-index values across application modules.
- Using shadows as the only indication of component boundaries.

## 14. Implementation acceptance criteria

An implementation is compliant when:

1. Most ordinary content surfaces use `elevation-0`.
2. Shadows follow the approved semantic scale.
3. Floating elements use the appropriate elevation level.
4. Dialogs and overlays maintain a clear visual hierarchy.
5. Backdrops are used only when their interaction behavior requires them.
6. Z-index values follow the centralized stacking hierarchy.
7. Web and native implementations preserve equivalent semantic depth.
8. Focus indicators remain visible on elevated surfaces.
9. Shadow rendering does not create unnecessary performance costs.
10. No unapproved shadow or elevation variants are introduced.

## 15. Relationship to other documents

This document defines visual elevation and shadow behavior.

- `visual-identity.md` defines the overall visual direction.
- `color-system.md` defines surface and semantic colors.
- `spacing-and-layout.md` defines spatial separation and layout composition.
- `grid-and-breakpoints.md` defines responsive structures.
- `borders-and-radius.md` defines boundaries, borders, and corner radii.
- `motion-and-animation.md` defines transitions and animation behavior.
- Component specifications define the exact elevation requirements of individual interface elements.
