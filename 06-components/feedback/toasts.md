# Toasts

## 1. Purpose

Toasts provide brief, temporary feedback in response to user interactions or application events.

They communicate lightweight outcomes such as successful actions, minor errors, or relevant background updates without interrupting the current workflow.

Toasts must be concise, non-blocking, and used only when temporary feedback is sufficient.

## 2. Anatomy

A Toast may contain:

1. **Semantic icon:** An optional icon indicating the feedback category.
2. **Message:** A short description of the event or outcome.
3. **Optional action:** A simple contextual action, when appropriate.
4. **Dismiss control:** An optional control for manually closing the toast.

The message is mandatory. Other elements depend on the context.

A title should generally be omitted to keep the toast compact.

## 3. Toast Categories

| Category    | Purpose                                    |
| ----------- | ------------------------------------------ |
| Success     | Confirms a completed, verified action      |
| Error       | Communicates a non-blocking failure        |
| Warning     | Highlights a condition requiring attention |
| Information | Provides a relevant, non-urgent update     |

Use the corresponding semantic design tokens.

A toast must not communicate success before the application has received authoritative confirmation of the operation.

## 4. Variants

| Variant     | Usage                                          |
| ----------- | ---------------------------------------------- |
| Standard    | Default temporary feedback                     |
| With Action | Includes one clear, optional contextual action |
| Compact     | Minimal presentation for short messages        |

Avoid introducing additional visual variants when the semantic category and message hierarchy are sufficient.

## 5. Visual Specification

- Keep messages short and immediately understandable.
- Use semantic colors consistently.
- Use icons only when they improve recognition.
- Maintain sufficient text contrast.
- Use restrained backgrounds, borders, and elevation.
- Keep the toast visually distinct from the underlying content.
- Avoid excessive width on Web and full-screen overlays on mobile.
- Allow text to wrap without clipping essential information.

Toasts should be noticeable without dominating the interface.

## 6. Placement

### Web

- Position toasts in a consistent viewport corner, preferably away from primary navigation and critical controls.
- Stack multiple toasts with clear spacing.
- Avoid covering forms, payment controls, or important content.
- Respect responsive viewport dimensions.

### Mobile

- Use a position that does not obstruct primary actions or system navigation.
- Respect safe areas and native platform conventions.
- Keep the toast compact enough to preserve the current screen context.
- Avoid overlapping keyboards, bottom navigation, or essential controls.

Placement must remain consistent across equivalent workflows.

## 7. Duration and Dismissal

Toasts are temporary, but their duration must allow users to read the message.

- Use a short duration for simple, non-essential feedback.
- Allow slightly longer display for messages that require more reading.
- Provide manual dismissal where appropriate.
- Do not automatically dismiss important or blocking error information.
- Avoid repeated interruption from identical messages.
- Pause or extend dismissal timing when the user is interacting with the toast, where supported.
- Respect reduced-motion preferences.

A toast that requires extended explanation or user action should use a more appropriate feedback component.

## 8. Interaction

Toasts are non-blocking and informational by default.

An optional action must:

- Have a clear, concise label.
- Be directly related to the message.
- Perform one well-defined action.
- Remain accessible for the duration of the toast.
- Avoid triggering irreversible operations without appropriate confirmation.

Dismissal must not undo the action that generated the toast.

## 9. Financial and Critical Workflow Rules

Toasts must not be the sole confirmation mechanism for consequential operations.

In particular:

- Donation success must be confirmed on a dedicated confirmation screen.
- Payment failure must remain visible in the relevant payment context.
- Recurring donation changes must have persistent confirmation where appropriate.
- Security-sensitive events must use an appropriate dedicated feedback or notification pattern.
- A timeout or missing response must not be presented as a confirmed payment failure or success.

Toasts may supplement these experiences but must never replace their authoritative feedback.

## 10. Multiple Toasts

When multiple messages occur:

- Avoid displaying duplicate messages.
- Prioritize important feedback over routine updates.
- Prevent excessive stacking.
- Use a predictable order.
- Consider grouping repeated non-critical events when this improves clarity.

Do not allow a continuous stream of toasts to obscure the application.

## 11. Accessibility

- Provide appropriate semantic roles for dynamic feedback.
- Use polite announcements for routine updates.
- Reserve assertive announcements for genuinely urgent information.
- Avoid announcing decorative icons separately.
- Ensure optional actions and dismissal controls are keyboard accessible on Web.
- Provide accessible labels for all interactive controls.
- Maintain sufficient contrast and readable text sizes.
- Avoid unexpected focus changes.
- Ensure important information remains available long enough to be perceived.

Automatically disappearing content must not contain essential instructions that users cannot retrieve elsewhere.

## 12. Localization

All messages, action labels, and accessibility descriptions must use JoyFund's localization system.

- Support French and English.
- Avoid hardcoded visible strings.
- Allow text to expand naturally across languages.
- Use concise and direct wording.
- Preserve the meaning of financial and security-related feedback.

## 13. Conceptual API

| Property      | Purpose                                 |
| ------------- | --------------------------------------- |
| `type`        | Success, error, warning, or information |
| `message`     | Localized feedback message              |
| `variant`     | Standard, with action, or compact       |
| `action`      | Optional contextual action              |
| `duration`    | Display duration                        |
| `dismissible` | Whether manual dismissal is available   |
| `onAction`    | Optional action callback                |
| `onDismiss`   | Optional dismissal callback             |

The parent application controls toast creation, timing, queuing, and lifecycle. The component is responsible for presentation and local interaction.

## 14. Boundaries

Toasts do not:

- Determine whether an operation succeeded.
- Replace persistent alerts or notifications.
- Replace payment confirmation screens.
- Present critical instructions that disappear automatically.
- Manage application workflows.
- Execute business operations independently.
- Guarantee that a user has seen or understood a message.
