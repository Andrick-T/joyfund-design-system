# Icons

**Status:** Approved  
**Category:** Foundational Component  
**Platforms:** Web and Native Mobile

## 1. Purpose

This specification defines how icons are exposed and used as interface components in JoyFund.

It covers:

- The reusable Icon component.
- The Icon Button component.
- Icon sizing and rendering behavior.
- Accessibility and interaction requirements.

Icon visual style, source selection, and illustration rules are defined in `04-visual-foundations/iconography.md`.

## 2. Icon Component

The Icon component renders a single interface icon.

It must:

- Render an icon from the approved icon library.
- Accept a semantic icon identifier rather than arbitrary image content.
- Support explicit size and color properties.
- Preserve consistent alignment with adjacent text.
- Scale cleanly without distortion.
- Support decorative and meaningful usage.

### Component Properties

| Property             | Requirement | Description                                                     |
| -------------------- | ----------- | --------------------------------------------------------------- |
| `name`               | Required    | Approved icon identifier                                        |
| `size`               | Optional    | Icon size token                                                 |
| `color`              | Optional    | Semantic color token                                            |
| `decorative`         | Optional    | Indicates whether the icon is purely decorative                 |
| `accessibilityLabel` | Contextual  | Accessible name when the icon conveys information independently |

Color and size must resolve through established design tokens. Arbitrary values should not be introduced when an appropriate token exists.

## 3. Icon Sizes

The component uses the established icon size scale:

| Token      | Size | Typical use                               |
| ---------- | ---: | ----------------------------------------- |
| `icon.xs`  | 12px | Compact inline indicators                 |
| `icon.sm`  | 16px | Small supporting icons                    |
| `icon.md`  | 20px | Standard interface icons                  |
| `icon.lg`  | 24px | Primary interface controls                |
| `icon.xl`  | 32px | Prominent contextual icons                |
| `icon.2xl` | 48px | Empty states and larger visual indicators |

The rendered icon size must not be confused with its interactive target size.

## 4. Icon Button

Icon Button is an interactive control whose visible content is an icon without a persistent text label.

It is intended for compact, recognizable actions such as:

- Closing a dialog.
- Opening contextual options.
- Toggling visibility.
- Triggering search.
- Navigating backward where appropriate.
- Removing an item from a selection.

An action that is not immediately recognizable must use a text-labeled Button or provide additional contextual explanation.

### Component Properties

| Property             | Requirement | Description                                      |
| -------------------- | ----------- | ------------------------------------------------ |
| `name`               | Required    | Icon identifier                                  |
| `accessibilityLabel` | Required    | Explicit accessible action name                  |
| `variant`            | Required    | Visual treatment                                 |
| `size`               | Optional    | Control size                                     |
| `disabled`           | Optional    | Prevents activation                              |
| `loading`            | Optional    | Indicates an ongoing action                      |
| `selected`           | Contextual  | Indicates a persistent selected or toggled state |
| `onPress`            | Required    | Activation callback                              |

### Variants

| Variant     | Purpose                                    |
| ----------- | ------------------------------------------ |
| Default     | Standard icon action                       |
| Subtle      | Low-emphasis contextual action             |
| Bordered    | Action requiring clearer visual separation |
| Destructive | Action with destructive consequences       |

Icon Button variants must remain visually consistent with the corresponding button hierarchy.

## 5. Interaction States

Icon Buttons must support the applicable states:

- Default
- Hover on supported pointer devices
- Pressed
- Focused
- Disabled
- Loading
- Selected when the action represents a persistent toggle

A selected state must expose its meaning programmatically and visually.

A temporary pressed state must not be used to represent a persistent selection.

## 6. Accessibility

### Icon Component

- Decorative icons must be hidden from assistive technologies.
- Meaningful icons must expose an accessible name or equivalent text.
- Icons must not communicate essential information through color alone.
- Meaningful information must remain available when icons cannot be perceived.

### Icon Button

- Every Icon Button must have an accessible action name.
- Its accessible name must describe the action, not merely the icon.
- Toggle controls must expose their current state.
- Disabled and loading states must be programmatically identifiable.
- Focus must remain visible during keyboard navigation on Web.
- Native controls must expose appropriate accessibility roles and labels to VoiceOver and TalkBack.

## 7. Platform Behavior

### Web

- Use semantic button elements for Icon Buttons.
- Use appropriate accessible naming and state attributes.
- Decorative SVG icons must not create redundant screen-reader announcements.
- Preserve keyboard activation and visible focus.

### Native Mobile

- Use native accessible interaction semantics.
- Respect platform touch-target recommendations.
- Expose meaningful labels and toggle states to VoiceOver and TalkBack.
- Do not rely on hover behavior.

The icon identity may remain shared while rendering and interaction details adapt to each platform.

## 8. Usage Rules

1. Use Icon for visual communication, not as a replacement for text when the action or meaning is unclear.
2. Use Icon Button only for actions that can be understood through a concise accessible name and their surrounding context.
3. Do not use an Icon Button without an accessible label.
4. Do not place multiple unrelated actions inside one Icon Button.
5. Do not use icons as decorative substitutes for headings, instructions, or important messages.
6. Do not introduce new icon variants for isolated screens without a reusable need.
7. Do not use an icon's visual appearance as evidence of user permission or operation success.

## 9. Exclusions

This specification does not define:

- The approved icon library or individual icon artwork.
- Illustration assets.
- Brand marks and logos.
- General button variants and submission behavior.
- Navigation architecture.

These are governed by their respective design system documents.
