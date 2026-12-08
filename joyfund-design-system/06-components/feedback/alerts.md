# Alerts

## 1. Purpose

Alerts communicate important information about the current context, including errors, warnings, successful outcomes, and relevant system messages.

They help users understand what happened, what requires attention, and what they may need to do next.

Alerts are contextual feedback components. They must be clear, purposeful, and proportionate to the importance of the information.

## 2. Anatomy

An Alert may contain:

1. **Semantic icon:** An optional icon representing the message category.
2. **Title:** A concise description of the situation, when needed.
3. **Message:** The information the user needs to understand.
4. **Optional action:** A relevant action when the message requires a response.
5. **Dismiss control:** An optional way to close a dismissible alert.

The message is mandatory. Other elements depend on the context.

## 3. Alert Categories

| Category    | Purpose                                      | Semantic treatment |
| ----------- | -------------------------------------------- | ------------------ |
| Information | Communicates relevant contextual information | Informational      |
| Success     | Confirms a completed and verified outcome    | Success            |
| Warning     | Highlights a condition requiring attention   | Warning            |
| Error       | Communicates a failure or blocking problem   | Error              |

Use the corresponding semantic design tokens. Never communicate meaning through color alone.

A success alert must only appear when the relevant operation has been authoritatively confirmed.

## 4. Variants

| Variant  | Usage                                                     |
| -------- | --------------------------------------------------------- |
| Standard | General contextual feedback                               |
| Inline   | Feedback placed directly within a form or content section |
| Banner   | Important information spanning a page or section          |
| Compact  | Short feedback in space-constrained layouts               |

Choose the variant according to the scope and importance of the message.

Do not use a prominent banner for routine information that can be communicated inline.

## 5. Visual Specification

- Use a clear semantic distinction between alert categories.
- Keep the title and message hierarchy immediately recognizable.
- Use restrained backgrounds and borders.
- Keep icons visually secondary to the message.
- Maintain sufficient contrast.
- Use consistent spacing and alignment.
- Allow message content to wrap naturally.
- Avoid unnecessary decoration and oversized alert containers.

Alerts should be noticeable without dominating the interface.

## 6. Behavior and Dismissal

Alerts may be persistent or dismissible depending on their purpose.

- Blocking errors must remain visible until the issue is resolved or the relevant context changes.
- Important warnings must not disappear before users have a reasonable opportunity to read them.
- Informational and success alerts may be dismissible when appropriate.
- Dismissal must not undo or modify the underlying operation.
- An alert must not disappear automatically when it contains essential instructions or unresolved errors.
- Repeated identical alerts should be avoided when they provide no additional information.

When an action is available, its purpose must be explicit.

## 7. Placement

### Web

- Place alerts near the content or workflow they concern.
- Use page-level banners for information affecting the entire page.
- Use inline alerts for field groups, forms, and local sections.
- Avoid covering important content or persistent navigation.

### Mobile

- Prefer placement within the relevant screen content.
- Preserve readable text and accessible touch targets.
- Avoid overlays that obstruct essential controls.
- Respect safe areas and native interaction conventions.

Alerts must remain understandable when the interface changes size or orientation.

## 8. Accessibility

- Use appropriate semantic roles for informational and urgent messages.
- Announce important dynamic feedback to assistive technology when appropriate.
- Avoid announcing every routine update.
- Provide meaningful accessible labels for dismiss and action controls.
- Do not rely on icons or colors alone.
- Maintain sufficient contrast and readable text sizes.
- Preserve logical focus order.
- Do not move focus unexpectedly when an alert appears.

Urgent announcements must be reserved for information that genuinely requires immediate attention.

## 9. Localization

All alert titles, messages, action labels, and accessibility descriptions must use JoyFund's localization system.

- Support French and English.
- Avoid hardcoded visible strings.
- Keep message identifiers separate from translated content.
- Allow text to expand naturally across languages.
- Use clear, direct language without unnecessary technical details.

Errors should explain the problem and, where possible, the next useful step.

## 10. Conceptual API

| Property      | Purpose                                 |
| ------------- | --------------------------------------- |
| `type`        | Information, success, warning, or error |
| `title`       | Optional short heading                  |
| `message`     | Main alert content                      |
| `variant`     | Standard, inline, banner, or compact    |
| `icon`        | Optional semantic icon                  |
| `dismissible` | Whether the alert can be dismissed      |
| `action`      | Optional contextual action              |
| `onDismiss`   | Optional dismissal callback             |
| `onAction`    | Optional action callback                |

The parent application supplies the message and controls its lifecycle. The component only handles presentation and associated user interactions.

## 11. Boundaries

Alerts do not:

- Determine whether an operation succeeded or failed.
- Replace field-level validation.
- Replace persistent notification systems.
- Manage business workflows.
- Execute operations independently of their parent context.
- Guarantee that an error has been resolved after dismissal.
- Expose sensitive beneficiary, financial, or authentication information.
