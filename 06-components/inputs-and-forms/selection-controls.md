# Selection Controls

## 1. Purpose

Selection Controls allow users to choose, enable, disable, or change values within forms and interface settings.

This specification covers four control types:

- Checkbox
- Radio Button
- Switch
- Select

Each control must communicate its selection behavior clearly and provide predictable interaction across Web and native mobile platforms.

## 2. Checkbox

### Purpose

Checkboxes allow users to select one or more independent options.

They are appropriate for multiple-choice questions, consent options, and independent preferences.

### Visual Structure

A checkbox consists of:

- A square selection indicator.
- An associated text label.
- An optional supporting description.

The selection indicator must be visually distinct from its label and aligned with the first line of text.

### States

| State         | Appearance and behavior                                  |
| ------------- | -------------------------------------------------------- |
| Unchecked     | Empty indicator                                          |
| Checked       | Selected indicator with a checkmark                      |
| Indeterminate | Partially selected indicator for hierarchical selections |
| Hovered       | Subtle interaction feedback on supported platforms       |
| Focused       | Visible accessibility focus indicator                    |
| Disabled      | Prevents selection changes                               |
| Error         | Displays an associated validation state when applicable  |

The indeterminate state must not be treated as a third submitted value. Its underlying selection meaning must be defined by the parent context.

### Interaction

- Clicking or tapping the control or its associated label toggles its state.
- Multiple checkboxes may be selected independently.
- The checked state must be exposed programmatically.
- The control must not change its value when disabled.

## 3. Radio Button

### Purpose

Radio buttons allow users to select exactly one option from a group of mutually exclusive choices.

They are appropriate when all relevant options should remain visible and users benefit from comparing them directly.

### Visual Structure

A radio button consists of:

- A circular selection indicator.
- An associated option label.
- Optional supporting text.

The selected state must use a visible inner indicator.

### States

| State      | Appearance and behavior                                             |
| ---------- | ------------------------------------------------------------------- |
| Unselected | Empty circular indicator                                            |
| Selected   | Visible inner selection indicator                                   |
| Hovered    | Subtle interaction feedback on supported platforms                  |
| Focused    | Visible accessibility focus indicator                               |
| Disabled   | Prevents selection changes                                          |
| Error      | Displays an associated group-level validation state when applicable |

### Interaction

- Selecting an option deselects the previously selected option in the same group.
- Only one option may be selected at a time.
- The group must expose its selected value.
- Keyboard navigation must follow platform conventions.
- A radio group must have an accessible group label.

## 4. Switch

### Purpose

Switches represent binary settings that can be enabled or disabled.

They are appropriate for preferences and settings where the change takes effect immediately or is clearly associated with an enabled/disabled state.

They must not replace checkboxes in ordinary multi-selection forms.

### Visual Structure

A switch consists of:

- A horizontal track.
- A movable thumb.
- An associated label.
- Optional supporting text.

The thumb must move visibly between the two positions.

The enabled and disabled states must remain distinguishable without relying exclusively on color.

### States

| State    | Appearance and behavior                                                   |
| -------- | ------------------------------------------------------------------------- |
| Off      | Thumb positioned at the disabled end                                      |
| On       | Thumb positioned at the enabled end                                       |
| Hovered  | Subtle interaction feedback on supported platforms                        |
| Focused  | Visible accessibility focus indicator                                     |
| Disabled | Prevents state changes                                                    |
| Loading  | Indicates that an asynchronous setting update is pending, when applicable |

### Interaction

- Activating the switch toggles its value.
- The current state must always be visually and programmatically available.
- A switch must not change state when disabled.
- If a setting requires confirmation or a lengthy workflow, use an appropriate action or form instead of implying an immediate switch.

## 5. Select

### Purpose

The Select component allows users to choose one option from a predefined list.

It is appropriate when displaying all options directly would create unnecessary visual density.

### Visual Structure

The component consists of:

- A visible label.
- A selection container.
- The current value or placeholder.
- A dropdown indicator.
- An optional supporting or validation message.

The selection container must follow the standard Text Field visual language.

### States

| State    | Appearance and behavior                       |
| -------- | --------------------------------------------- |
| Closed   | Displays the current selection or placeholder |
| Open     | Displays the available options                |
| Focused  | Clearly highlights the active control         |
| Selected | Identifies the current option                 |
| Disabled | Prevents interaction                          |
| Error    | Displays the associated validation message    |
| Loading  | Indicates that options are being retrieved    |

### Interaction

- Activating the control opens the available options.
- Selecting an option updates the displayed value.
- The list must clearly identify the selected option.
- Users must be able to dismiss the list without changing the current value.
- Long option lists should support search when this materially improves selection.
- The component must support keyboard and screen-reader navigation.

A Select must not be used when users need to select multiple options. Use checkboxes or a dedicated multi-select component instead.

## 6. Visual and Layout Consistency

All selection controls must use the established design tokens for:

- Typography and label hierarchy.
- Interactive dimensions.
- Border and focus treatments.
- Semantic feedback colors.
- Spacing and alignment.

The clickable area must be sufficiently large for comfortable interaction, even when the visual indicator itself is smaller.

Labels must remain readable and must not be separated unnecessarily from their associated controls.

For option groups, maintain consistent vertical spacing and alignment between items.

## 7. Platform Behavior

### Web

- Use appropriate semantic HTML elements and native form behavior.
- Support keyboard interaction and visible focus.
- Ensure labels are correctly associated with their controls.
- Use an accessible listbox or native select behavior where appropriate.
- Preserve form submission semantics.

### Mobile

- Respect native control conventions and touch interaction.
- Use platform-appropriate selection interfaces.
- Preserve accessible labels and selected states.
- Support system text scaling.
- Keep option groups readable and usable on narrow screens.

The Select component may use a native picker or a custom selection interface depending on the platform and context. Both must preserve the same selection semantics.

## 8. Accessibility

- Every control must have an accessible name.
- Checkbox and radio labels must be associated with their respective controls.
- Radio groups must expose a meaningful group label.
- Switches must expose their current checked state.
- Select controls must expose their selected value and available options.
- Disabled states must be programmatically identifiable.
- Validation messages must be associated with the relevant control or group.
- Focus indicators must remain visible.
- Selection must never be communicated through color alone.

## 9. Component API

The conceptual API varies by control type.

| Control     | Properties                                                                             |
| ----------- | -------------------------------------------------------------------------------------- |
| Checkbox    | `checked`, `indeterminate`, `label`, `description`, `disabled`, `onChange`             |
| Radio Group | `value`, `options`, `label`, `disabled`, `required`, `onChange`                        |
| Switch      | `checked`, `label`, `description`, `disabled`, `loading`, `onChange`                   |
| Select      | `value`, `options`, `label`, `placeholder`, `disabled`, `error`, `loading`, `onChange` |

Option objects should provide a stable value and a localized display label.

Implementations may adapt property names to platform conventions while preserving the component contracts.

## 10. Boundaries

Selection Controls do not:

- Define business eligibility rules.
- Determine user permissions.
- Persist application settings independently.
- Perform form submission.
- Define complex validation rules.
- Execute workflows triggered by selected values.

These responsibilities belong to the parent form, application state, and relevant business workflows.
