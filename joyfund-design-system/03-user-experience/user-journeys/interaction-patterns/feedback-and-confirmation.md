# Feedback and Confirmation

**Document:** `03-user-experience/interaction-patterns/feedback-and-confirmation.md`  
**Status:** Proposed  
**Version:** 1.0.0  
**Scope:** Web and native mobile applications

## 1. Purpose

This document defines how JoyFund communicates system feedback and confirms user actions.

It establishes standards for:

- Success, information, warning, and error feedback.
- Action confirmations and destructive-action dialogs.
- Toasts, inline messages, banners, and notifications.
- Asynchronous operation feedback.
- Feedback accessibility and localization.
- Consistent communication across web and native mobile.

It does not define payment processing rules, form validation behavior, or notification delivery infrastructure.

## 2. Feedback Principles

All feedback must follow these principles:

1. **Immediate:** Acknowledge user actions as soon as the system can reliably do so.
2. **Accurate:** Communicate the actual operation state, not an assumed outcome.
3. **Contextual:** Present feedback close to the affected content or action.
4. **Actionable:** Explain what happened and what the user can do next.
5. **Proportionate:** Match the visual prominence and interruption level to the importance of the event.
6. **Consistent:** Use the same semantic meaning for feedback patterns throughout the application.
7. **Accessible:** Communicate status through text and accessible semantics, not color alone.
8. **Privacy-conscious:** Never expose sensitive personal, beneficiary, authentication, or financial information unnecessarily.

## 3. Feedback Types

JoyFund uses five semantic feedback categories.

| Type        | Purpose                                                             | Typical use                                    |
| ----------- | ------------------------------------------------------------------- | ---------------------------------------------- |
| Success     | Confirm a completed operation.                                      | Profile updated, information saved.            |
| Information | Communicate a neutral update.                                       | New information, next steps, general guidance. |
| Warning     | Highlight a potential consequence or condition requiring attention. | Unsaved changes, upcoming expiration.          |
| Error       | Communicate an unsuccessful operation or problem.                   | Update failed, unavailable service.            |
| Pending     | Communicate an operation that has started but is not yet confirmed. | Payment processing, asynchronous submission.   |

Pending is a distinct operational state, not a success or failure variation.

The interface must not communicate completion until the system has authoritative confirmation.

## 4. Feedback Components

### 4.1 Inline Messages

Use inline feedback when information relates directly to a specific field, section, or content item.

Examples:

- A profile section has been saved.
- A campaign update could not be loaded.
- An account setting requires attention.

Requirements:

- Place the message near the affected content.
- Keep the message visible for as long as it remains relevant.
- Include a recovery action when appropriate.
- Avoid repeating the same message in multiple locations.

### 4.2 Toast Messages

Use toasts for short-lived, non-critical feedback about completed actions.

Suitable examples:

- Preferences saved.
- Link copied.
- Item added successfully.

Requirements:

- Keep the message concise.
- Do not use toasts as the only communication for critical information.
- Allow sufficient reading time.
- Avoid stacking large numbers of simultaneous messages.
- Provide an accessible announcement.
- Do not require users to interact with a toast to understand an essential outcome.

Toasts must not be used to communicate an unresolved payment outcome or an important security warning.

### 4.3 Banners

Use banners for information that remains relevant beyond a single interaction.

Suitable examples:

- A service is temporarily unavailable.
- An account requires an important action.
- An operational workflow is affected by a system-wide condition.

Requirements:

- Place the banner in the relevant application context.
- Explain the impact on the user's current activity.
- Include a clear action if one is available.
- Provide a dismissal option only when dismissal is safe and appropriate.

Persistent warnings must not disappear merely because the user navigates to another screen if the underlying condition remains relevant.

### 4.4 Dialogs

Use dialogs when the user must make a decision before an action can proceed.

Suitable examples:

- Confirming cancellation of a recurring commitment.
- Confirming deletion of a permitted record.
- Confirming an irreversible administrative action.

Requirements:

- Clearly identify the action being confirmed.
- Explain its meaningful consequences.
- Use explicit action labels.
- Provide a safe way to cancel or return.
- Avoid ambiguous labels such as "OK" for consequential actions.

Do not use dialogs for routine acknowledgements or information that can be communicated inline.

### 4.5 System Notifications

System notifications communicate relevant events outside the immediate screen context.

They may appear:

- Inside the application.
- Through supported mobile push notifications.
- Through email or other approved communication channels.

The interface must distinguish a notification from a real-time operation result. Receiving a notification must not be treated as proof that a transaction or other operation succeeded.

See `09-content-and-localization/` and `11-security-and-trust/` for communication and privacy requirements.

## 5. Confirmation of User Actions

Confirmation must match the significance and reversibility of the action.

| Action type                | Expected feedback                                   |
| -------------------------- | --------------------------------------------------- |
| Routine, reversible action | Immediate acknowledgement, usually inline or toast. |
| Saved configuration        | Explicit success feedback.                          |
| Navigation action          | No additional confirmation unless necessary.        |
| Destructive action         | Confirmation before execution.                      |
| Irreversible action        | Clear consequences and explicit confirmation.       |
| Asynchronous action        | Pending state followed by an authoritative outcome. |
| Failed action              | Explanation and appropriate recovery path.          |

Do not ask for confirmation twice when a single clear confirmation is sufficient.

### 5.1 Destructive Actions

Before executing a destructive action:

- Identify the affected object.
- Explain what will happen.
- Explain whether the action can be reversed.
- Use a clearly labelled destructive action.
- Provide a cancel option.

For recurring donations, confirmation must explain the effect on future scheduled contributions. It must not imply that an already completed transaction will automatically be refunded.

### 5.2 Confirmation After Completion

After a successful action, communicate:

- What was completed.
- The relevant resulting state.
- The next available action, when useful.

Avoid generic success messages that do not identify what actually happened.

## 6. Asynchronous Operations

Operations that depend on network requests or external services must communicate their state accurately.

| State                | Expected feedback                                                                                  |
| -------------------- | -------------------------------------------------------------------------------------------------- |
| Not started          | Normal interface state.                                                                            |
| In progress          | Visible progress indication and protection against unintended repeated actions.                    |
| Pending confirmation | Explain that the operation has not yet been confirmed.                                             |
| Successful           | Confirm completion only after authoritative confirmation.                                          |
| Failed               | Explain the failure and offer a safe recovery path.                                                |
| Unknown              | Explain that the result could not yet be determined and provide a way to check the current status. |

For operations with an uncertain result:

- Do not automatically assume failure.
- Do not encourage a repeated action that could create duplicates.
- Preserve relevant context.
- Provide a status-check or recovery route where supported.

Payment-specific behavior is governed by `user-flows/payment-processing.md`.

## 7. Notification Content and Privacy

Notifications must provide enough information to be useful without exposing sensitive data.

Requirements:

- Do not include beneficiary medical details or private documents.
- Do not expose sensitive donor or payment information in lock-screen notifications.
- Avoid including authentication codes or access tokens in general notifications.
- Use neutral wording when the user's device or account visibility is uncertain.
- Provide a secure route to view additional information after authentication where required.

Notification content must respect the recipient's role and access permissions.

A notification must never grant access to information that the recipient is not authorized to view.

## 8. Feedback Accessibility

All feedback components must:

- Communicate meaning through text, not color alone.
- Use appropriate accessible roles and announcement behavior.
- Remain understandable with screen readers.
- Maintain sufficient contrast.
- Support keyboard navigation on web.
- Avoid unexpected focus changes for non-blocking feedback.
- Move focus appropriately when a dialog requires user attention.
- Respect reduced-motion preferences.

Non-critical feedback should not unnecessarily interrupt assistive technology users.

## 9. Localization and Content Rules

All feedback content must support French and English.

Requirements:

- Use localized messages rather than hardcoded strings.
- Use consistent terminology for success, pending, warning, and failure.
- Avoid technical provider or backend terminology.
- Keep messages concise and specific.
- Localize action labels and confirmation text.
- Preserve the meaning of warnings and consequences across translations.

Do not rely on automated translation of sensitive or operational messages at runtime.

## 10. Web and Native Mobile Behavior

Feedback semantics must remain consistent across platforms, but presentation should follow platform conventions.

**Web**

- Use inline messages, banners, toasts, and dialogs according to their purpose.
- Preserve keyboard focus during non-blocking feedback.
- Ensure dialogs manage focus correctly and support keyboard interaction.
- Do not cover important controls with transient messages.

**Native mobile**

- Prefer native interaction conventions where appropriate.
- Respect system notification permissions.
- Ensure transient feedback does not obstruct primary actions.
- Support screen readers and system accessibility settings.
- Avoid relying exclusively on vibration, sound, or animation to communicate outcomes.

A shared design language does not require identical feedback components on both platforms.

## 11. Acceptance Criteria

A feedback implementation is acceptable when:

- Its purpose and severity are clear.
- The displayed message accurately represents the system state.
- The chosen component is appropriate to the importance of the event.
- Consequential actions provide explicit and understandable confirmation.
- Pending operations are not presented as completed.
- Errors provide a useful recovery path where possible.
- Notifications respect role-based access and privacy requirements.
- Feedback is accessible without reliance on color or animation.
- All user-facing content is available in French and English.
- The implementation respects web and native mobile conventions.

## 12. Open Implementation Decisions

| ID     | Decision required                                                         |
| ------ | ------------------------------------------------------------------------- |
| FB-001 | Global toast duration and dismissal behavior.                             |
| FB-002 | Notification categories and user notification preferences.                |
| FB-003 | Supported push notification events and delivery channels.                 |
| FB-004 | Persistent banner behavior for account and service-level warnings.        |
| FB-005 | Standard accessibility announcement strategy for each feedback component. |

These decisions should be finalized during component specifications and implementation planning.

## 13. Maintenance

Update this document when shared feedback behavior, confirmation requirements, notification privacy rules, or platform conventions change.

Component-level appearance and implementation details belong in `06-components/feedback/`. Feature-specific outcomes belong in their corresponding user flows and screen specifications.

**End of document.**
