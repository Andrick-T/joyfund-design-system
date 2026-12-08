# Native Patterns

## 1. Purpose

This document defines reusable native interaction and composition patterns for the JoyFund iOS and Android applications.

It describes how mobile components should work together to support donor and frontline tasks, while respecting native platform conventions.

The mobile experience is task-oriented, distinct from the content-rich Web application, and built on shared product rules and design foundations.

## 2. Application Structure

The mobile application serves two primary user contexts:

- **Donors:** campaign discovery, donations, recurring commitments, receipts, and donation history.
- **Frontline users:** assigned tasks, beneficiary information, case activities, and authorized operational actions.

Both contexts belong to the same application and share its foundational design system.

### Role-Aware Experience

- Present navigation and available destinations according to the user's authorized workspace.
- Keep the current workspace identifiable.
- Provide a clear way to switch workspaces when the user has multiple authorized roles.
- Do not treat a client-side role selection as authorization.
- Refresh or clear role-specific data when the active workspace changes.

Frontline access requires authentication. Public campaign discovery and direct donation access must remain available without forcing account creation.

## 3. Navigation Patterns

### Bottom Navigation

Use bottom navigation for a small set of primary destinations that users access frequently.

- Keep destinations stable and clearly labeled.
- Use recognizable icons with text labels.
- Make the selected destination visually distinguishable.
- Avoid using bottom navigation for temporary actions or individual workflow steps.
- Adapt the destinations to the active workspace.

Donor and frontline navigation may differ, but both should follow the same interaction principles.

### Stack Navigation

Use hierarchical navigation for moving between related screens.

Examples include:

- Campaign listing to campaign detail.
- Donation history to transaction detail.
- Frontline task list to beneficiary or case detail.

Provide predictable native back behavior and preserve relevant context when users return to a previous screen.

### Modal and Sheet Presentation

Use native modal or sheet patterns for focused secondary interactions.

Appropriate uses include:

- Selecting a filter.
- Choosing a payment method.
- Displaying contextual actions.
- Reviewing a short summary before proceeding.

Use a dedicated screen when an interaction requires substantial information, multiple complex steps, or a persistent navigational context.

## 4. Campaign Discovery

Campaign discovery should be simple, visual, and easy to navigate on a touch device.

### Campaign Feed

- Present campaigns in a vertically scannable layout.
- Prioritize campaign identity, purpose, supporting imagery, and fundraising progress.
- Provide clear access to campaign details.
- Use search and filters when they materially improve discovery.
- Avoid excessive metadata in campaign previews.

### Campaign Detail

Organize campaign information in a clear reading sequence:

1. Campaign identity and purpose.
2. Beneficiary or cause information, subject to privacy rules.
3. Fundraising progress and goal.
4. Supporting story and media.
5. Primary donation action.
6. Additional campaign information.

Keep the donation action easy to reach without obscuring important context.

Direct links and QR-code entry points must open the intended public campaign experience without requiring authentication.

## 5. Donation Workflow

The donation journey must be focused, transparent, and recoverable.

It must not exceed four steps:

1. **Contribution:** select the amount and donation type.
2. **Donor information:** collect only the minimum required information.
3. **Payment:** present available payment methods and initiate payment.
4. **Confirmation:** communicate the authoritative transaction outcome and provide receipt access.

### Interaction Principles

- Avoid mandatory registration, login, or onboarding.
- Preserve entered information when moving between steps.
- Clearly indicate the current step and remaining steps.
- Keep the amount and donation type visible in relevant summaries.
- Avoid introducing unrelated navigation or promotional content.
- Prevent accidental duplicate submissions.

An account may be offered after donation completion, but account creation must remain optional. Receipt access must not depend on an account.

### Payment Methods

Present payment methods according to actual availability.

The intended payment ecosystem includes MTN Mobile Money, Orange Money, and bank cards, but the interface must not assume that every method or recurring-payment capability is supported in every context.

Payment options and their availability must come from authoritative application data.

### Payment States

Clearly distinguish:

- Awaiting payment.
- Processing or pending confirmation.
- Successful payment.
- Failed payment.
- Cancelled or interrupted payment, where applicable.

Never present a pending transaction as successful.

If the payment outcome is uncertain, explain that verification is still required and provide a safe way to check the transaction status. Do not encourage another payment attempt before resolving the existing attempt.

## 6. Recurring Donations

Recurring donations must make the commitment understandable before confirmation.

Display:

- Donation amount.
- Frequency.
- Relevant payment method.
- Next expected payment, when available.
- Current commitment status.

Weekly donations are the intended recurring frequency.

Allow donors to review and modify eligible commitments. Cancellation must clearly communicate that future installments will stop immediately.

For donors without an account, provide the approved secure management mechanism, such as OTP verification or a secure temporary link.

Do not imply that cancelling a recurring commitment refunds a transaction that has already been executed.

## 7. Native Forms and Input

Forms should minimize typing and use appropriate native controls.

### Form Composition

- Group related fields.
- Use clear labels and concise guidance.
- Keep the primary action visually distinct.
- Place validation feedback close to the relevant input.
- Preserve user-entered values when correcting errors.
- Avoid unnecessary intermediate confirmation screens.

### Native Input Behavior

Use appropriate native keyboards and controls for:

- Telephone numbers.
- Monetary amounts.
- Email addresses.
- Passwords.
- Dates and times.
- Search and free-text input.

Respect system autofill, text scaling, keyboard dismissal, and safe-area behavior.

When the keyboard appears, keep the active field and relevant actions accessible.

## 8. Frontline Operational Patterns

The frontline experience must prioritize task completion, clarity, and responsible access to beneficiary information.

### Task List

Present assigned work in a scannable list.

Where relevant, show:

- Task or case reference.
- Relevant beneficiary identifier or permitted summary.
- Task status.
- Priority or due information.
- The next appropriate action.

Avoid displaying sensitive beneficiary details in list previews.

### Beneficiary and Case Detail

Organize information into meaningful sections, showing only what the current user is authorized to access.

Use progressive disclosure for less frequently needed or more sensitive information.

Make relevant case activities, documents, and available actions easy to find without overwhelming the primary task.

### Operational Actions

- Keep actions close to the record they affect.
- Distinguish viewing from editing or submitting.
- Request confirmation for consequential changes.
- Communicate the outcome after the operation.
- Preserve user context when an operation fails.

The backend must validate access and every protected action. The mobile interface must never be treated as the security boundary.

## 9. Native Feedback Patterns

Choose feedback according to the importance and duration of the information.

### Inline Feedback

Use for field validation, contextual guidance, and errors that directly affect a specific control.

### Toast or Native Brief Feedback

Use for lightweight outcomes that do not require further interaction.

Do not rely on temporary feedback alone for payment confirmation, recurring donation cancellation, or consequential frontline operations.

### Alerts and Confirmation Prompts

Use native alert or confirmation patterns when users must understand or approve an important action.

Keep the message specific about the action and its consequences. Avoid generic confirmation wording.

### Persistent Status

Use persistent status information when users may need to revisit an outcome, such as transaction history, recurring donation status, or case activity.

## 10. Loading, Empty, and Error States

Every data-dependent screen should provide appropriate states.

### Loading

- Use lightweight native loading indicators or skeleton content where appropriate.
- Preserve the surrounding screen context.
- Avoid unnecessary full-screen blocking.
- Never fabricate progress.

### Empty

Explain why a list or section has no content when that information is available.

Offer a relevant next action, such as discovering campaigns or reviewing assigned work.

### Error

Communicate the problem clearly and offer a recovery action when possible.

Preserve recoverable input and distinguish network failures, invalid data, unavailable services, and access restrictions.

### Offline and Interrupted Operations

Account for unreliable connectivity.

- Communicate when content cannot be refreshed.
- Distinguish cached information from current information when relevant.
- Do not imply that an offline action has been submitted successfully.
- Avoid silently replaying financial or consequential operations.
- Reconcile uncertain payment outcomes before allowing a duplicate attempt.

## 11. System Permissions and Device Capabilities

Request system permissions only when a user initiates or reaches a feature that genuinely requires them.

- Explain the purpose before presenting a permission request when appropriate.
- Use native permission prompts.
- Do not request permissions during onboarding without a concrete need.
- Provide a usable alternative when permission is denied, where possible.
- Never imply that access is mandatory when the feature can function without it.

The interface must not assume that camera, location, notifications, or file access is available.

## 12. Safe Areas and Device Adaptation

Respect the device's system interface and available display space.

- Account for status bars, navigation areas, notches, and system insets.
- Keep important controls clear of system gesture regions.
- Avoid placing essential actions behind system UI.
- Adapt layouts to compact and large screens.
- Support orientation and text scaling where required by the product.
- Avoid fixed-height layouts that truncate content.

Use the shared responsive and spacing foundations rather than introducing arbitrary device-specific dimensions.

## 13. Accessibility and Native Conventions

Follow native accessibility expectations on both platforms.

- Support VoiceOver on iOS and TalkBack on Android.
- Use meaningful accessibility labels and control roles.
- Preserve logical screen-reader navigation order.
- Respect dynamic type and system font scaling.
- Maintain sufficient contrast.
- Provide adequate touch targets.
- Avoid gesture-only interactions.
- Respect reduced-motion settings.
- Communicate dynamic status changes appropriately.

Use native interaction conventions where they improve predictability and accessibility.

## 14. Localization

All mobile patterns must support French and English.

- Localize every user-facing string.
- Allow text to wrap naturally.
- Avoid truncating important labels or instructions.
- Use locale-aware date, time, number, and currency formatting.
- Localize validation, payment feedback, and accessibility labels.
- Test longer translated content on compact screens.

Do not assume that English and French strings have equivalent lengths.

## 15. Privacy and Trust

Mobile presentation must protect personal, financial, and beneficiary information.

- Keep public campaign information separate from private beneficiary records.
- Avoid exposing sensitive information in notification previews.
- Do not include confidential information in navigation parameters.
- Clear or refresh sensitive data when the user changes workspace or loses access.
- Avoid unnecessarily retaining sensitive information in local state.
- Show only information authorized for the current user and context.

The backend remains authoritative for identity, permissions, and protected data access.

## 16. Boundaries

This document defines reusable native mobile compositions and interaction patterns.

It does not define:

- Individual screen specifications.
- Detailed component APIs.
- Backend or payment implementation.
- Business rules or authorization policies.
- Native navigation library selection.
- Specific design token values.
- Platform-specific code implementation.

Individual component behavior remains defined in the shared component documentation. Detailed screen requirements belong in the screen specifications.
