# Loading States

## 1. Purpose

Loading States communicate that content or an operation is being retrieved, processed, or prepared.

They help users understand that the application is working and that a result is not yet available.

Loading feedback must reduce uncertainty without unnecessarily interrupting the user's workflow.

## 2. Loading Types

| Type               | Purpose                                                                 |
| ------------------ | ----------------------------------------------------------------------- |
| Spinner            | Indicates a short, localized operation                                  |
| Skeleton           | Represents the structure of content being loaded                        |
| Progress Indicator | Communicates measurable progress when reliable information is available |
| Page Loading       | Indicates that a primary screen is being prepared                       |
| Inline Loading     | Indicates an operation within a specific component                      |
| Button Loading     | Indicates that an action initiated by a button is processing            |
| Background Loading | Indicates an update that does not prevent continued interaction         |

Use the simplest indicator that communicates the current operation accurately.

## 3. Visual Specification

### Spinner

- Use for short operations without measurable progress.
- Keep its size proportional to the surrounding interface.
- Use semantic loading colors.
- Avoid displaying multiple unnecessary spinners in the same context.

### Skeleton

- Approximate the structure of the expected content.
- Use restrained surface contrast.
- Avoid excessive animated effects.
- Preserve layout dimensions where practical to reduce visual movement.
- Never present placeholder content as actual information.

### Progress Indicator

- Use determinate progress only when reliable progress data exists.
- Use indeterminate progress when completion time or percentage is unknown.
- Do not fabricate percentages or estimated completion times.

### Button Loading

- Keep the action's purpose recognizable.
- Prevent duplicate submissions when appropriate.
- Preserve layout stability while the loading indicator appears.
- Communicate processing accessibly.

## 4. Behavior

- Show loading feedback when an operation takes long enough to affect perceived responsiveness.
- Avoid flashing indicators for operations that complete almost immediately.
- Preserve existing content during background refreshes when possible.
- Disable only controls that cannot safely be used during the operation.
- Avoid blocking unrelated interactions.
- Replace the loading state with the authoritative result when available.
- Handle cancellation, timeout, and failure explicitly when supported.

Loading feedback must never imply that an operation has succeeded.

## 5. Financial and Payment Operations

Payment workflows require particularly careful loading behavior.

- Clearly communicate when a payment request is being submitted or processed.
- Distinguish payment initiation from provider confirmation.
- Do not display payment success while the provider response is pending.
- Avoid duplicate payment submissions.
- Preserve the transaction context during processing.
- Distinguish pending, successful, failed, and unknown outcomes.
- Provide recovery guidance when the result cannot be determined immediately.

A timeout or interrupted connection does not necessarily mean that a payment failed. The application must reconcile the transaction with the authoritative backend and payment provider state before allowing a potentially duplicate attempt.

## 6. Placement and Hierarchy

### Web

- Use page-level loading when the entire screen depends on unavailable data.
- Use skeletons for structured content such as campaign lists and dashboards.
- Use inline indicators for local operations.
- Preserve existing navigation and unrelated content during partial loading.

### Mobile

- Prefer local loading indicators for individual actions.
- Use skeletons when preparing substantial screen content.
- Avoid replacing the entire screen for small background operations.
- Preserve native navigation and interaction responsiveness.

## 7. Duration and Motion

- Use restrained animations.
- Respect reduced-motion preferences.
- Avoid indefinite visual animations that provide no meaningful feedback.
- Do not show artificial countdowns or progress percentages.
- If an operation takes unusually long, provide contextual information or a recovery option when appropriate.

Loading indicators must not become a substitute for clear communication about delays.

## 8. Accessibility

- Communicate loading states through accessible text or semantic properties.
- Use appropriate live announcements when an operation materially affects the user's task.
- Avoid repeatedly announcing ongoing background activity.
- Preserve keyboard focus during loading.
- Ensure disabled controls communicate their state.
- Maintain sufficient contrast.
- Respect reduced-motion preferences.
- Provide a clear outcome announcement when loading completes or fails.

A spinner alone is insufficient when users need to understand what is happening.

## 9. Localization

All loading labels, descriptions, progress messages, and accessibility announcements must use JoyFund's localization system.

- Support French and English.
- Avoid hardcoded visible strings.
- Use concise descriptions of the operation.
- Avoid promising completion times that the application cannot guarantee.

## 10. Conceptual API

| Property        | Purpose                                                          |
| --------------- | ---------------------------------------------------------------- |
| `type`          | Spinner, skeleton, progress, page, inline, button, or background |
| `active`        | Whether the loading state is active                              |
| `label`         | Optional localized loading description                           |
| `progress`      | Optional reliable determinate progress value                     |
| `size`          | Indicator size                                                   |
| `variant`       | Context-specific visual treatment                                |
| `reducedMotion` | Indicates reduced-motion presentation preference                 |

The parent application controls operation state and supplies progress information. The component only communicates the current loading condition.

## 11. Boundaries

Loading States do not:

- Determine whether an operation succeeded.
- Calculate or fabricate progress.
- Guarantee completion within a specific time.
- Replace error or empty states.
- Perform data retrieval or payment processing.
- Resolve uncertain transaction outcomes.
- Justify disabling unrelated interactions.
- Replace explicit feedback when an operation completes or fails.
