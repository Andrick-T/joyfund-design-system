# Phone Input

## 1. Purpose

The Phone Input component provides a standardized interface for entering telephone numbers.

It combines country selection, international dialing codes, and national number entry into a single input component.

It is intended for donor contact information, account registration, and other workflows requiring a phone number.

## 2. Anatomy

The component consists of:

1. **Country selector:** Displays the selected country and its international dialing code.
2. **Country indicator:** Displays the country name and optionally its flag.
3. **Phone number field:** Accepts the national portion of the telephone number.
4. **Supporting text:** Optionally explains the expected format.
5. **Validation message:** Displays a field-specific error when applicable.

The country selector and phone number field must appear visually connected and operate as one logical input.

## 3. Visual Specification

The component follows the standard Text Field visual language.

Its default layout is horizontal:

- Country selector positioned on the left.
- National number input positioned on the right.
- Both elements share a consistent container height and vertical alignment.
- A subtle divider may separate the country selector from the number field.
- The international dialing code remains visible independently of the entered number.

The country selector must be sufficiently wide to display the dialing code without truncation.

The complete component must respect the standard minimum interaction height of 44px and expand to the available container width.

Use semantic surface, border, typography, spacing, and focus tokens. Do not introduce a separate visual style for phone inputs.

## 4. Country Selection

The component must support international dialing codes.

- Cameroon (+237) is the initial default country for JoyFund's primary market.
- Users must be able to select another supported country.
- The selector must display a searchable country list when the available list is extensive.
- Each option must display the country name and international dialing code.
- Country flags may supplement country names but must never be the only identifier.
- Selecting a country updates the dialing code without silently discarding the entered number.
- Country selection must not depend on device geolocation or inferred user location.

The country list must be sourced from a maintained international telephone numbering dataset rather than manually duplicated across components.

## 5. Input Behavior

- Accept numeric telephone input using the appropriate native telephone keyboard.
- Support international number lengths and country-specific formatting.
- Allow users to paste complete phone numbers.
- Handle spaces, parentheses, and common formatting characters without treating them as part of the canonical number.
- Apply country-appropriate visual formatting where possible.
- Preserve the user's entered digits when the display format changes.
- Do not prevent users from correcting or editing any portion of the number.

The displayed number may be formatted for readability, but the underlying value must be normalized consistently.

## 6. Interaction States

| State             | Requirements                                                                          |
| ----------------- | ------------------------------------------------------------------------------------- |
| Default           | Displays the selected country and an appropriate input hint                           |
| Focused           | Clearly highlights the active component                                               |
| Country selection | Opens the country selection interface                                                 |
| Filled            | Displays the entered number using the selected country's formatting                   |
| Disabled          | Prevents country selection and number editing                                         |
| Read-only         | Displays the complete number without allowing modifications                           |
| Error             | Highlights the component and displays the associated validation message               |
| Loading           | Used only when country data or a required asynchronous operation is genuinely loading |

The country selector must have its own visible interaction feedback while remaining visually integrated with the input.

## 7. Data Representation

The component must distinguish between the formatted display value and the normalized telephone number.

The canonical representation should use the international E.164 format, including the country calling code.

Example:

| Representation   | Value         |
| ---------------- | ------------- |
| Selected country | Cameroon      |
| Calling code     | +237          |
| National number  | 6XXXXXXXX     |
| Normalized value | +2376XXXXXXXX |

The normalized value must be suitable for API submission and downstream telephone-number processing.

The component must not assume that every country follows the same national number length or formatting rules.

## 8. Platform Behavior

### Web

- Use an appropriate telephone input type.
- Support keyboard navigation and accessible country selection.
- Allow the country list to be searched using country names and dialing codes.
- Prevent the country selector from causing horizontal overflow in narrow layouts.
- Support browser autofill where applicable.

### Mobile

- Use the native telephone keyboard.
- Present country selection through a platform-appropriate native selection interface.
- Preserve entered digits when switching between countries.
- Respect safe areas, touch targets, and system text scaling.
- Keep the country selector and number field usable on narrow screens.

Both platforms must preserve the same data contract while respecting native interaction conventions.

## 9. Accessibility

- Provide an accessible name for the complete phone input.
- Give the country selector an explicit accessible label.
- Announce the selected country and dialing code.
- Ensure country selection is keyboard-accessible on Web and screen-reader accessible on both platforms.
- Do not rely on flags or colors alone to communicate country identity or validation status.
- Associate supporting and validation messages with the input.
- Preserve visible focus indicators.

## 10. Component API

The conceptual component API includes:

| Property          | Purpose                                      |
| ----------------- | -------------------------------------------- |
| `value`           | Current normalized or controlled phone value |
| `defaultCountry`  | Initial country selection                    |
| `selectedCountry` | Currently selected country                   |
| `countries`       | Supported country dataset or configuration   |
| `label`           | Visible field label                          |
| `placeholder`     | Optional number-entry hint                   |
| `supportingText`  | Optional explanatory text                    |
| `error`           | Field-specific validation message            |
| `disabled`        | Prevents interaction                         |
| `readOnly`        | Prevents modification                        |
| `required`        | Indicates that a number is required          |
| `onCountryChange` | Reports country selection changes            |
| `onChange`        | Reports telephone value changes              |

Implementations may adapt property names to platform conventions while preserving the component contract.

## 11. Boundaries

The Phone Input component does not:

- Verify telephone ownership.
- Send OTP messages.
- Perform authentication.
- Determine whether a number is eligible for a payment.
- Implement country-specific business eligibility rules.
- Own form submission or form-level validation.

Telephone verification, authentication, and business validation belong to their respective application workflows.
