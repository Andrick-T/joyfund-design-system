# Text Fields

## 1. Purpose

The Text Field component provides a consistent interface for entering and editing short text values.

It supports common form inputs such as names, email addresses, addresses, titles, and other non-specialized text values.

Specialized inputs, including phone numbers, monetary amounts, passwords, and search queries, are defined in their respective component specifications.

## 2. Anatomy

A standard Text Field consists of:

1. **Label:** Identifies the information requested.
2. **Input container:** Defines the interactive input area.
3. **Placeholder:** Optionally provides a short example or input hint.
4. **Leading or trailing element:** Optional icon or contextual control.
5. **Supporting text:** Provides additional guidance when necessary.
6. **Validation message:** Displays an input-related error when applicable.

The label must remain visible independently of the placeholder.

## 3. Visual Specification

The standard Text Field must use the following visual structure:

- Label positioned above the input container.
- Input container displayed as a horizontal, vertically centered layout.
- Text aligned consistently with the container's internal padding.
- Placeholder visually secondary to entered text.
- Supporting text positioned immediately below the input.
- Leading and trailing elements aligned with the input text.

The input container must use the semantic surface, border, typography, and radius tokens defined in the design system.

The standard field must have a clear, restrained appearance. Avoid decorative backgrounds, unnecessary shadows, and excessive visual emphasis.

### Dimensions

- Minimum interactive height: 44px.
- Use a consistent internal horizontal padding across equivalent fields.
- Maintain sufficient vertical padding for readable text and comfortable interaction.
- Allow the field to expand to the available container width.
- Do not impose a fixed width unless required by the surrounding layout.

## 4. Variants

| Variant               | Purpose                                                                                  |
| --------------------- | ---------------------------------------------------------------------------------------- |
| Default               | Standard text entry                                                                      |
| With leading element  | Displays contextual information or an icon before the value                              |
| With trailing element | Displays supplementary information or an action                                          |
| Read-only             | Displays a value that cannot be edited                                                   |
| Multiline             | Supports longer text through the Text Area component rather than the standard Text Field |

Leading and trailing elements must have a clear functional or informational purpose.

A read-only field must remain visually distinguishable from an editable field without relying exclusively on color.

## 5. Interaction States

| State     | Visual and behavioral requirements                                |
| --------- | ----------------------------------------------------------------- |
| Default   | Neutral border, standard input surface and placeholder when empty |
| Hover     | Subtle border or surface feedback on hover-capable platforms      |
| Focused   | Clearly visible focus indicator using accessibility tokens        |
| Filled    | Displays entered text with the standard text color                |
| Disabled  | Reduced emphasis and no editing interaction                       |
| Read-only | Displays its value without accepting modifications                |
| Error     | Uses the error border treatment and displays a validation message |
| Success   | Optional positive validation feedback when explicitly useful      |

The focused state must remain distinguishable from hover and error states.

Error and success states must not depend on color alone.

## 6. Interaction Behavior

- Accept text through standard platform input mechanisms.
- Preserve the entered value while the field remains mounted and controlled by its parent.
- Support keyboard navigation and text selection.
- Allow the parent form to control the field value and validation lifecycle.
- Do not automatically clear a value when focus changes.
- Do not display validation errors before the applicable validation event.
- Support appropriate browser and native keyboard behavior.

The component must not independently submit forms or perform business-level validation.

## 7. Layout and Responsiveness

### Web

- Expand to the width defined by the parent layout.
- Preserve label and supporting-text alignment.
- Display focus indicators clearly for keyboard and pointer interaction.
- Support browser autofill where applicable.

### Mobile

- Use the available screen width while respecting page gutters.
- Display the appropriate native keyboard according to the expected input.
- Keep labels, values, and supporting messages readable at increased system text sizes.
- Ensure the field remains usable with touch interaction.

The component must not cause horizontal overflow when displayed in narrow layouts.

## 8. Accessibility

- Every editable field must have an accessible name.
- Associate the visible label with the input.
- Associate supporting and validation messages with the relevant field.
- Preserve visible keyboard focus.
- Do not use placeholder text as the only field label.
- Expose disabled and read-only states programmatically.
- Ensure error messages are available to assistive technologies.

## 9. Component API

The conceptual component API includes:

| Property          | Purpose                                                 |
| ----------------- | ------------------------------------------------------- |
| `value`           | Current input value                                     |
| `label`           | Visible field label                                     |
| `placeholder`     | Optional input hint                                     |
| `supportingText`  | Optional explanatory text                               |
| `error`           | Current validation message                              |
| `leadingElement`  | Optional leading icon or element                        |
| `trailingElement` | Optional trailing icon or element                       |
| `type`            | Input type                                              |
| `disabled`        | Prevents interaction                                    |
| `readOnly`        | Prevents modification while preserving value visibility |
| `required`        | Indicates that the field is required                    |
| `onChange`        | Reports value changes                                   |

Implementations may adapt property names to platform conventions while preserving the component contract.

## 10. Boundaries

The Text Field component does not:

- Define specialized phone, password, amount, or search input behavior.
- Own form submission.
- Determine business validation rules.
- Manage form-level errors or submission states.
- Persist input values independently of the parent form.

These responsibilities belong to the relevant specialized components and form logic.
