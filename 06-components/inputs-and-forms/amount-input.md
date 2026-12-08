# Amount Input

## 1. Purpose

The Amount Input component provides a consistent interface for entering monetary amounts.

It is primarily used in donation flows and other interfaces requiring users to specify a financial contribution.

The component must make the amount easy to enter, read, and review while minimizing input errors.

## 2. Anatomy

The component consists of:

1. **Label:** Identifies the amount being requested.
2. **Currency indicator:** Displays the active currency code or symbol.
3. **Amount field:** Accepts the numeric amount.
4. **Preset amounts:** Optional predefined contribution values.
5. **Supporting text:** Provides relevant guidance, such as a minimum contribution.
6. **Validation message:** Displays an amount-related error when applicable.

The currency indicator must remain visually distinguishable from the editable amount.

## 3. Visual Specification

The Amount Input must provide clear visual emphasis to the entered amount.

- Display the amount as the primary element within the input.
- Position the currency indicator consistently beside the amount.
- Use numeric typography with tabular numerals.
- Maintain sufficient internal spacing between the currency indicator and the value.
- Keep the input container aligned with the standard form layout.
- Use semantic surface, border, typography, and focus tokens.
- Preserve a clear visual distinction between the editable value and supplementary information.

The component must have a minimum interactive height of 44px and expand to the available container width.

The amount must remain legible at different screen sizes without causing horizontal overflow.

## 4. Currency Handling

The component must receive its currency from the surrounding application context.

- Display the appropriate currency code or symbol.
- Use ISO 4217 currency codes as the canonical currency identifiers.
- Use locale-aware formatting for displayed monetary values.
- Support XAF as the primary currency for JoyFund's Cameroon market.
- Do not assume that all currencies use the same symbol, decimal precision, or formatting convention.
- Do not allow users to change the currency unless the surrounding workflow explicitly supports currency selection.

For XAF, display whole monetary units without unnecessary decimal places.

The component must not silently convert amounts between currencies.

## 5. Preset Amounts

Optional preset amounts may be displayed as selectable controls.

Rules:

- Presets must represent valid contribution options for the current context.
- Selecting a preset updates the amount field.
- Users must remain free to enter a different amount when custom values are permitted.
- The selected preset must have a clearly identifiable selected state.
- Presets must adapt to the available width without becoming difficult to select.
- Do not display presets when they add no meaningful value to the workflow.

Preset values must come from the relevant application configuration or campaign context, not arbitrary component defaults.

## 6. Input Behavior

- Accept numeric input using the appropriate numeric keyboard.
- Allow users to enter, replace, and clear the amount.
- Support pasting numeric values.
- Handle locale-specific decimal separators where fractional amounts are supported.
- Prevent invalid formatting characters from corrupting the underlying value.
- Preserve the entered amount when focus changes.
- Format the value for display without altering its underlying monetary meaning.

The component must distinguish between an empty value, an incomplete input, and a valid numeric amount.

It must not automatically insert a contribution amount when the user has not made a selection.

## 7. Interaction States

| State           | Requirements                                                                     |
| --------------- | -------------------------------------------------------------------------------- |
| Default         | Displays the currency and an empty amount field                                  |
| Focused         | Clearly highlights the active input                                              |
| Filled          | Displays the entered amount with appropriate formatting                          |
| Preset selected | Visually identifies the selected preset                                          |
| Disabled        | Prevents amount modification and preset selection                                |
| Read-only       | Displays the amount without allowing changes                                     |
| Error           | Highlights the input and displays the associated validation message              |
| Loading         | Used only when an asynchronous operation genuinely prevents amount configuration |

The focused and selected states must remain visually distinguishable.

## 8. Data Representation

The component must maintain a numeric amount independently of its formatted display value.

- Use a numeric representation suitable for monetary precision.
- Avoid floating-point calculations that can introduce financial rounding errors.
- Preserve the currency as a separate value from the amount.
- Submit the amount and currency using the data contract expected by the parent application.
- Do not use formatted strings as the canonical financial value.

For example:

| Property      | Example   |
| ------------- | --------- |
| Amount        | 5000      |
| Currency      | XAF       |
| Display value | 5,000 XAF |

The example illustrates presentation only; locale-specific formatting may differ.

## 9. Platform Behavior

### Web

- Use an appropriate numeric input strategy.
- Support keyboard entry, selection, and editing.
- Keep currency indicators and preset controls aligned with the input.
- Avoid browser spinner controls when they conflict with the approved visual design.
- Preserve usability with virtual keyboards and browser zoom.

### Mobile

- Display the appropriate numeric keyboard.
- Keep preset amounts comfortably touch-accessible.
- Ensure the input remains visible when the keyboard opens.
- Respect safe areas and available screen width.
- Preserve numeric readability with system text scaling.

Both platforms must maintain the same amount and currency semantics.

## 10. Accessibility

- Provide an accessible name identifying the requested monetary amount.
- Make the currency understandable to assistive technologies.
- Ensure preset amounts expose their values and selected states.
- Associate supporting and validation messages with the input.
- Preserve visible keyboard focus.
- Do not communicate errors or selection exclusively through color.
- Ensure the component remains usable with screen readers and text scaling.

## 11. Component API

The conceptual component API includes:

| Property         | Purpose                                 |
| ---------------- | --------------------------------------- |
| `value`          | Current numeric amount                  |
| `currency`       | Active ISO 4217 currency code           |
| `locale`         | Locale used for display formatting      |
| `label`          | Visible field label                     |
| `placeholder`    | Optional input hint                     |
| `presets`        | Optional predefined amounts             |
| `selectedPreset` | Currently selected preset               |
| `supportingText` | Optional explanatory text               |
| `error`          | Field-specific validation message       |
| `disabled`       | Prevents interaction                    |
| `readOnly`       | Prevents modification                   |
| `required`       | Indicates whether an amount is required |
| `onChange`       | Reports amount changes                  |
| `onPresetSelect` | Reports preset selection                |

Implementations may adapt property names to platform conventions while preserving the component contract.

## 12. Boundaries

The Amount Input component does not:

- Determine campaign funding requirements.
- Define minimum or maximum donation policies.
- Calculate transaction fees.
- Apply exchange rates or currency conversions.
- Process payments.
- Determine whether a contribution is eligible.
- Own financial validation or donation submission.

These responsibilities belong to the relevant campaign, donation, and payment workflows.
