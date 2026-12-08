# Progress Indicators

## 1. Purpose

Progress Indicators communicate the advancement or completion level of an operation, process, or measurable objective.

They help users understand how much has been completed, what remains, and whether an operation is still in progress.

JoyFund uses progress indicators in two distinct contexts:

- **Determinate progress:** Represents measurable progress toward a known target.
- **Indeterminate progress:** Communicates that an operation is ongoing but its completion percentage cannot be reliably calculated.

These contexts must remain visually and semantically distinct.

## 2. Component Types

### Progress Bar

A horizontal indicator representing progress along a defined range.

Typical uses include campaign fundraising progress and measurable operational processes.

### Circular Progress

A compact circular indicator for situations where space is limited and a percentage or completion value is useful.

It should be used selectively rather than as a decorative element.

### Indeterminate Loader

A moving indicator used when an operation is ongoing but its duration or completion percentage is unknown.

Typical uses include loading remote content or waiting for an asynchronous operation.

### Step Progress

Communicates the user's position within a finite multi-step workflow.

It displays the current step and, where useful, completed and remaining steps.

Step Progress must not replace clear step titles or instructions.

## 3. Visual Specification

- Use semantic progress and state tokens.
- Maintain sufficient contrast between the progress track and its active indicator.
- Keep labels and values visually associated with the indicator.
- Use consistent dimensions within the same component context.
- Avoid decorative gradients, unnecessary animation, and excessive visual emphasis.
- Preserve readability at narrow mobile widths.
- Do not communicate completion exclusively through color.

### Determinate Progress

A determinate indicator must represent a meaningful numeric relationship between current progress and a defined total.

The active portion must accurately reflect the supplied value.

### Indeterminate Progress

An indeterminate indicator must clearly communicate ongoing activity without implying a percentage or estimated completion.

## 4. Campaign Fundraising Progress

Campaign fundraising progress is a primary JoyFund use case.

It communicates the relationship between the amount raised and the campaign's fundraising target.

A campaign progress display may include:

- Amount raised.
- Fundraising target.
- Progress percentage.
- Remaining amount, when relevant.

Rules:

- Display amounts using the campaign's currency.
- Format financial values according to the active locale.
- Use tabular numerals for monetary values.
- Keep the raised amount more prominent than secondary calculations.
- Avoid implying that a campaign is fully funded when its authoritative fundraising data does not support that conclusion.
- Handle missing, zero, or unavailable targets without division errors or misleading percentages.
- Allow the presentation to distinguish reaching a target from exceeding it.

The component displays supplied fundraising values. It does not calculate authoritative financial totals.

## 5. Operational Progress

For operations such as document processing, loading, or other asynchronous tasks:

- Show determinate progress only when reliable progress data is available.
- Use indeterminate feedback when completion cannot be measured.
- Provide a contextual label when the operation is not self-explanatory.
- Avoid displaying multiple redundant loaders for the same operation.
- Preserve relevant user input while an operation is running.
- Communicate completion or failure through the appropriate feedback component.

A loading indicator must not imply that a payment has succeeded or that a transaction has been completed.

## 6. Step Progress

Step Progress is intended for finite workflows with clearly defined stages.

It may display:

- Completed steps.
- Current step.
- Upcoming steps.
- Step labels or numbers.

Rules:

- Keep the current step clearly identifiable.
- Distinguish completed, current, upcoming, and unavailable steps.
- Do not imply that a step is complete before its required operation has succeeded.
- Avoid displaying excessive step labels on narrow screens.
- Use a simpler current-step label when a full visual sequence would become crowded.

For JoyFund donation flows, step progress must remain compact and must not introduce additional steps beyond the approved donation journey.

## 7. States

| State         | Expected presentation                               |
| ------------- | --------------------------------------------------- |
| Empty         | No measurable progress is available                 |
| In Progress   | Progress is actively advancing                      |
| Complete      | The defined target or operation has completed       |
| Indeterminate | An operation is ongoing without measurable progress |
| Paused        | Progress is temporarily stopped                     |
| Failed        | The operation did not complete successfully         |
| Unavailable   | Progress information cannot currently be retrieved  |

A failed operation must not be presented as completed.

Campaign states such as paused or closed must not be inferred from the progress value alone. Campaign Status is responsible for communicating the authoritative campaign state.

## 8. Interaction and Animation

- Progress indicators are primarily informational.
- They must not appear interactive unless they provide a genuine action.
- Animate progress changes only when the underlying value changes.
- Keep transitions subtle and consistent with the motion system.
- Respect reduced-motion preferences.
- Avoid indefinite or repetitive animation that creates unnecessary distraction.
- Do not animate directly from an unverified value to an assumed completion state.

Progress feedback must remain understandable when animations are disabled.

## 9. Web and Mobile Adaptation

### Web

- Use horizontal progress bars for campaign fundraising and wider content areas.
- Use compact indicators for tables, dashboards, and operational lists.
- Keep labels and numeric values visible where they are necessary for interpretation.
- Avoid excessively large progress graphics.

### Mobile

- Prioritize compact progress bars and contextual loading indicators.
- Keep fundraising amounts readable without horizontal overflow.
- Avoid relying on small circular indicators for essential financial information.
- Ensure progress feedback does not obscure primary actions or screen content.

Both platforms must display the same authoritative progress values.

## 10. Accessibility

- Expose determinate progress using appropriate progress semantics.
- Provide accessible names and current values.
- Communicate minimum and maximum values where applicable.
- Expose indeterminate progress as ongoing activity rather than a fabricated percentage.
- Associate progress indicators with meaningful labels.
- Ensure sufficient contrast.
- Do not rely on color or animation alone.
- Avoid repeatedly announcing every minor progress update to screen readers.

Financial progress must remain understandable through its textual amounts and labels even when the visual bar is unavailable.

## 11. Localization

All labels, statuses, step descriptions, and accessibility text must use JoyFund's localization system.

- Support French and English.
- Format amounts, percentages, and numbers according to the active locale.
- Allow labels to expand naturally.
- Avoid hardcoded progress messages.
- Preserve meaning when translated.

## 12. Conceptual API

### Determinate Progress

| Property    | Purpose                        |
| ----------- | ------------------------------ |
| `value`     | Current progress value         |
| `min`       | Minimum value                  |
| `max`       | Maximum value                  |
| `label`     | Progress description           |
| `showValue` | Controls visible numeric value |
| `variant`   | Bar or circular presentation   |

### Indeterminate Progress

| Property  | Purpose                         |
| --------- | ------------------------------- |
| `label`   | Describes the ongoing operation |
| `size`    | Indicator size                  |
| `visible` | Controls visibility             |

### Step Progress

| Property         | Purpose                          |
| ---------------- | -------------------------------- |
| `steps`          | Ordered workflow stages          |
| `currentStep`    | Current stage                    |
| `completedSteps` | Successfully completed stages    |
| `variant`        | Compact or expanded presentation |

The parent application supplies authoritative values and controls operation lifecycle.

## 13. Boundaries

Progress Indicators do not:

- Calculate fundraising totals.
- Determine campaign status.
- Confirm payment success.
- Execute background operations.
- Estimate completion without reliable data.
- Define workflow business rules.
- Replace status indicators or feedback messages.
- Guarantee that a process will complete successfully.
