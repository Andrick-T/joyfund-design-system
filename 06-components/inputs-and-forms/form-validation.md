# Form Validation

## 1. Purpose

Form Validation defines how validation feedback is visually presented and communicated across form components.

Its purpose is to help users identify invalid or incomplete inputs, understand what needs to be corrected, and recover without losing previously entered information.

This specification covers the presentation and interaction of validation feedback. It does not define business validation rules or form submission workflows.

## 2. Validation Feedback Structure

Validation feedback may include:

1. **Field state:** Visually communicates the current validation status.
2. **Error message:** Explains why a value is invalid and, when possible, how to correct it.
3. **Supporting guidance:** Provides additional information about expected input.
4. **Group-level message:** Communicates errors affecting a group of related fields.
5. **Form-level message:** Communicates errors that cannot be attributed to one field.

Feedback must appear close to the relevant input whenever possible.

## 3. Visual Specification

Validation feedback must remain consistent with the component's standard visual structure.

### Error State

- Apply the semantic error border treatment to the affected input.
- Display a concise error message immediately below the field.
- An error icon may accompany the message when it improves recognition.
- Use the semantic error text and icon tokens.
- Preserve the field label and entered value.

### Success State

- Use positive feedback only when successful validation is meaningful to the user.
- Avoid displaying success indicators on every correctly completed field.
- Keep success feedback visually restrained.
- Do not confuse local field validity with successful form submission.

### Warning State

- Use warnings for values that are acceptable but require attention.
- Clearly distinguish warnings from blocking errors.
- Explain the potential consequence or recommended correction.

Validation feedback must not rely on color alone.

## 4. Validation States

| State    | Purpose                                                             |
| -------- | ------------------------------------------------------------------- |
| Pristine | Field has not yet undergone relevant validation                     |
| Valid    | Current value satisfies the applicable validation rules             |
| Invalid  | Current value does not satisfy the applicable validation rules      |
| Warning  | Value is accepted but requires attention                            |
| Pending  | Validation is awaiting an asynchronous result                       |
| Disabled | Validation interaction is unavailable because the field is disabled |

A field should not display an error merely because it is initially empty.

The parent form determines when validation occurs and which state should be displayed.

## 5. Validation Timing

Validation feedback must appear at an appropriate point in the interaction.

Supported validation triggers include:

- **On blur:** Validate after the user leaves a field.
- **On change:** Validate as the value changes, when immediate feedback is useful.
- **On submit:** Validate relevant fields when the user attempts to submit the form.
- **On asynchronous completion:** Display the result of a server-dependent validation.

Rules:

- Avoid showing errors before users have had a reasonable opportunity to enter a value.
- Do not repeatedly interrupt users with premature validation messages.
- Clear or update an error when the underlying value changes and the previous error is no longer applicable.
- Preserve relevant validation feedback when the user navigates between fields.
- Avoid unnecessary duplicate validation messages.

## 6. Error Message Guidelines

Error messages must be concise, specific, and actionable.

They should:

- Identify what is wrong.
- Explain what the user needs to correct.
- Use clear, non-technical language.
- Avoid exposing internal system details.
- Avoid blaming or criticizing the user.
- Use the active application locale.

Prefer:

- "Enter a valid email address."
- "This field is required."
- "The amount must be greater than zero."
- "The selected date is unavailable."

Avoid vague messages such as:

- "Invalid input."
- "Something went wrong."
- "Error 400."

When the issue affects several fields, communicate it at the appropriate group or form level instead of repeating the same message under every input.

## 7. Layout and Responsiveness

- Place field-level feedback immediately below its associated field.
- Preserve consistent spacing between the input, message, and following field.
- Allow messages to wrap naturally across multiple lines.
- Avoid fixed-height validation areas that clip longer translations.
- Prevent validation messages from overlapping adjacent controls.
- Keep group-level and form-level feedback visually distinct from field-level errors.

On mobile, validation messages must remain visible and readable without requiring horizontal scrolling.

## 8. Form-Level Validation Feedback

Some validation errors cannot be attributed to an individual input.

Examples include:

- An expired session.
- A failed server-side operation.
- A conflicting combination of values.
- A submission that cannot be completed because of an application-level constraint.

These errors must be presented in an appropriate form-level feedback component.

Where possible, provide a clear indication of the affected field or action and preserve the user's entered information.

## 9. Asynchronous Validation

Some fields require validation through an external service or backend operation.

Examples include checking whether a value is already registered or whether a selected option remains available.

Rules:

- Display a pending state only while validation is genuinely in progress.
- Prevent stale responses from replacing feedback for newer input values.
- Do not treat an unavailable validation service as proof that a value is invalid.
- Distinguish validation failure from temporary network or server failure.
- Allow users to retry when appropriate.
- Preserve the entered value when asynchronous validation fails.

Asynchronous validation must not create unnecessary blocking interactions.

## 10. Accessibility

- Associate validation messages with their corresponding fields.
- Expose invalid states programmatically.
- Announce important validation feedback through appropriate assistive technology mechanisms.
- Avoid repeatedly announcing unchanged errors.
- Preserve visible keyboard focus.
- Ensure error messages remain understandable without visual indicators.
- Support screen readers and dynamic text scaling.
- Maintain logical reading and navigation order.

Form-level errors must be announced without unexpectedly moving focus away from the user's current context.

## 11. Localization

All validation feedback must support JoyFund's French and English interfaces.

- Validation messages must use the application's localization system.
- Avoid hardcoded messages inside input components.
- Allow translated messages to expand naturally.
- Preserve meaning and actionable guidance across translations.
- Use locale-aware formatting for dates, amounts, and other formatted values included in messages.

Validation content must not depend on concatenating translated fragments in ways that produce incorrect grammar.

## 12. Component API

Validation feedback is primarily controlled by the parent form and passed to individual components.

The conceptual properties include:

| Property             | Purpose                                                 |
| -------------------- | ------------------------------------------------------- |
| `error`              | Current field-level error message                       |
| `warning`            | Optional warning message                                |
| `success`            | Optional positive validation feedback                   |
| `invalid`            | Indicates an invalid field state                        |
| `pending`            | Indicates asynchronous validation in progress           |
| `required`           | Indicates that the field is required                    |
| `validationMessage`  | Accessible description of the current validation result |
| `onValidationChange` | Optional callback for validation-state changes          |

Implementations may adapt property names to platform conventions while preserving the component contract.

## 13. Boundaries

Form Validation does not:

- Define business eligibility rules.
- Determine payment validity.
- Implement authentication or authorization.
- Define backend validation requirements.
- Own form submission or persistence.
- Replace application-level error handling.
- Guarantee that client-side validation is sufficient for data integrity or security.

All authoritative validation must be enforced by the backend where required. Client-side validation exists to improve usability, not to replace server-side verification.
