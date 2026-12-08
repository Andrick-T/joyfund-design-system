# Recurring Donation Management

## 1. Purpose

This document defines the experience for managing recurring donation commitments across JoyFund Web and native mobile applications.

It covers how donors review, understand, modify, and cancel their recurring commitments, as well as how they respond to payment issues.

The experience must provide donors with clear control over future contributions while preserving transaction accuracy, informed consent, and payment security.

This document focuses on the management of an existing recurring commitment. The initial creation of a recurring donation is covered by `donation-experience.md`.

## 2. Core Principles

Recurring donation management must follow these principles:

- **Donor control:** donors must be able to understand and manage their commitments.
- **Transparency:** amounts, frequency, payment method, and next expected payment must be clear.
- **Explicit consent:** changes to a commitment require clear donor confirmation.
- **Predictability:** communicate the consequences and effective timing of every change.
- **Immediate cancellation:** cancellation takes effect immediately for future installments.
- **Financial integrity:** never confuse a recurring commitment with an individual transaction.
- **Secure access:** only authorized users may manage a commitment.
- **Recoverability:** payment issues and interrupted management actions must be handled safely.
- **Consistency:** apply the same underlying rules across Web and mobile.

The interface must not make cancellation unnecessarily difficult or use misleading retention patterns.

## 3. Access and Eligibility

### Donor Access

Authenticated donors may manage recurring commitments associated with their account.

A donor who created a recurring commitment without an account must still have an appropriate way to access its management experience.

Guest access may use an approved verification mechanism, such as:

- One-time password verification.
- A secure, temporary management link.

The exact mechanism depends on the available authentication and security implementation.

### Access Requirements

Before exposing commitment details or allowing modifications:

- Verify the donor's right to access the commitment.
- Ensure the commitment belongs to the verified donor or authorized account.
- Avoid exposing sensitive details before verification.
- Apply appropriate session and link expiration controls.
- Prevent unauthorized changes through direct URL manipulation.

Client-side visibility is not sufficient authorization. The backend remains responsible for access validation.

## 4. Management Entry Points

Donors may access recurring donation management through:

- Their donor account.
- A recurring donation item in donation history.
- A secure management link.
- An approved guest verification flow.
- A relevant notification or payment communication.

All entry points must resolve to the same authorized commitment record.

Do not create separate management behavior depending on how the donor entered the experience.

## 5. Recurring Donation Overview

### Purpose

Give the donor a clear overview of an existing recurring commitment.

### Information Structure

The overview should display, when available:

- Campaign identity.
- Contribution amount.
- Currency.
- Donation frequency.
- Current commitment status.
- Payment method.
- Creation date.
- Next expected payment date.
- Last payment status.
- Relevant transaction history.
- Available management actions.

Distinguish clearly between commitment information and individual payment transactions.

### Status Presentation

The interface must distinguish the following commitment states where supported by the product:

- **Active:** future installments are currently scheduled or eligible for processing.
- **Payment issue:** a payment requires attention or a previous attempt was unsuccessful.
- **Pending change:** a requested modification is awaiting confirmation or processing.
- **Cancelled:** future installments have been cancelled.
- **Completed:** the commitment has reached its defined completion condition, if applicable.
- **Unavailable:** the current state cannot be retrieved or determined.

Use authoritative backend status values. Do not infer commitment status from the status of its most recent payment alone.

## 6. Commitment Details

The detail view should help donors understand exactly what they have agreed to.

### Required Clarity

Present:

- The campaign receiving the contribution.
- The recurring amount.
- The currency.
- The frequency.
- The payment method.
- The next expected installment, when available.
- The commitment status.
- The date of the most recent successful payment, when available.

If a date or payment schedule cannot be determined reliably, communicate that it is unavailable rather than estimating it.

### Payment History

Where available, display individual payment attempts and their outcomes.

Each transaction should be distinguishable by:

- Date.
- Amount.
- Payment status.
- Transaction reference, where appropriate.

A successful installment must not be confused with the overall status of the recurring commitment.

## 7. Modification of a Commitment

### Purpose

Allow donors to update an existing recurring commitment without creating confusion about the current or future contribution.

Modification is supported as a product capability, subject to the payment method and backend rules.

### Modifiable Information

Depending on the supported configuration, donors may be allowed to modify:

- Contribution amount.
- Payment method.
- Other explicitly supported commitment settings.

The interface must not offer a modification that the underlying payment integration cannot support.

### Modification Flow

1. Open the recurring commitment details.
2. Select the modification action.
3. Display the currently active values.
4. Allow the donor to change eligible information.
5. Present a summary of the proposed changes.
6. Explain when the changes will take effect.
7. Request explicit confirmation.
8. Submit the modification.
9. Display the authoritative result.

### Confirmation

Before submission, clearly distinguish:

- Existing commitment.
- Proposed commitment.
- Values that will change.
- Values that will remain unchanged.
- Effective timing, when known.

Do not silently modify an amount or payment method.

### Modification States

Support:

- Editing.
- Validation error.
- Confirmation required.
- Processing.
- Successful modification.
- Failed modification.
- Unknown outcome.

If the outcome is uncertain, retrieve the current commitment state before allowing another modification attempt.

### Effective Timing

Communicate whether a modification affects the next installment or a later one.

Do not assume that a change applies retroactively or that an already initiated payment can be modified.

The backend must determine the effective commitment state and schedule.

## 8. Cancellation of a Commitment

### Purpose

Allow donors to stop future recurring contributions through a clear and accessible cancellation experience.

Cancellation must not be hidden behind unnecessary steps or misleading retention interactions.

### Cancellation Policy

Recurring commitment cancellation takes effect immediately for future installments.

This means:

- No new future installments should be initiated under the cancelled commitment.
- An already executed transaction is not automatically refunded.
- A payment already initiated may require separate status resolution.
- Cancellation does not reverse previous successful donations.

### Cancellation Flow

1. Open the recurring commitment details.
2. Select **Cancel recurring donation**.
3. Display a clear explanation of the consequences.
4. Identify any relevant payment already in progress, if known.
5. Request explicit confirmation.
6. Submit the cancellation.
7. Retrieve the authoritative commitment status.
8. Display the cancellation result.

### Confirmation Content

The confirmation interface should explain:

- Which recurring commitment is being cancelled.
- The campaign concerned.
- The recurring amount and frequency.
- That future installments will stop.
- That previous successful payments are not automatically refunded.
- That an already initiated payment may still require resolution.

Do not use guilt-based language, hidden cancellation actions, or forced contact with support as the default cancellation path.

### Cancellation States

Support:

- Cancellation not initiated.
- Confirmation required.
- Cancellation processing.
- Cancellation successful.
- Cancellation failed.
- Cancellation outcome unknown.

Only display a successful cancellation state after authoritative confirmation.

If cancellation cannot be confirmed, clearly explain that the request is unresolved and provide a safe status-check path.

## 9. Payment Issues

### Purpose

Help donors understand and respond to payment problems without misleading them about their commitment or transaction status.

### Possible Situations

- Payment attempt failed.
- Payment remains pending.
- Payment method is unavailable.
- Payment provider is temporarily unavailable.
- Payment requires donor action.
- Payment outcome cannot yet be determined.

### Presentation

Explain:

- Which commitment is affected.
- Which payment attempt has an issue.
- The confirmed status of the attempt.
- Whether donor action is required.
- The available recovery action, if supported.

Avoid exposing provider error codes or technical details as the primary user-facing explanation.

### Retry Behavior

A retry must only be offered when it is safe and supported.

Before allowing another payment attempt:

- Check the current status of the original attempt.
- Avoid duplicate payment initiation.
- Preserve the recurring commitment context.
- Clearly communicate the amount that may be charged.

A pending or unknown transaction must not automatically be treated as a failed transaction.

### Payment Method Update

If a payment method needs to be replaced, provide the approved update workflow where supported.

Do not imply that a new method is active until the change has been confirmed.

## 10. Notifications and Reminders

Notifications may help donors understand relevant changes or payment events.

Potential notification events include:

- Successful recurring installment.
- Failed payment attempt.
- Payment requiring donor action.
- Commitment modification confirmation.
- Commitment cancellation confirmation.
- Relevant upcoming payment information, where supported.

### Notification Principles

- Communicate only meaningful events.
- Use clear and localized language.
- Identify the relevant commitment without exposing unnecessary personal or financial information.
- Provide a secure destination for further details.
- Do not treat notification delivery as proof that the donor has read or acknowledged it.

Push notifications must not contain sensitive donor or payment details.

Notification preferences and delivery channels must follow the platform's notification and privacy rules.

## 11. History and Audit Visibility

The management experience should provide enough history for donors to understand what happened to their commitment.

Where available, distinguish:

- Commitment creation.
- Amount or method modifications.
- Cancellation.
- Individual payment attempts.
- Successful installments.
- Failed or pending attempts.

Display dates and amounts consistently.

Do not present an incomplete history as a complete financial statement.

Administrative audit records and internal operational details remain separate from the donor-facing history.

## 12. Web and Native Mobile Adaptation

### Web

- Provide a clear commitment overview.
- Use structured detail sections for payment history and management actions.
- Keep important status and next-payment information visible.
- Use accessible dialogs for consequential actions.
- Support direct navigation to individual commitments.
- Allow donors to compare current and proposed values during modification.

### Native Mobile

- Use a focused commitment summary.
- Present management actions in a clear, accessible layout.
- Use native confirmation patterns where appropriate.
- Respect safe areas and touch target requirements.
- Preserve context when navigating between commitment details and payment recovery.
- Avoid compressing complex financial information into unreadable layouts.

Both platforms must preserve the same commitment rules, status semantics, and confirmation requirements.

## 13. Feedback and Recovery

Every management action must communicate its state.

### Loading

Show when commitment information is being retrieved or a management request is processing.

### Validation

Identify invalid or unsupported changes and explain how to correct them.

### Success

Confirm only changes or cancellations that have been authoritatively accepted.

### Failure

Explain what could not be completed and preserve the existing commitment state.

### Unknown Outcome

When the application cannot determine whether an action succeeded:

- Explain the uncertainty.
- Preserve the commitment reference.
- Retrieve the current state before allowing another attempt.
- Avoid presenting an unverified change as successful.

### Network Interruption

If a request is interrupted:

- Preserve the donor's context.
- Reconcile the action with the authoritative state.
- Prevent duplicate modifications or cancellations.
- Provide a safe way to resume or check the outcome.

## 14. Accessibility and Localization

The management experience must support French and English and follow JoyFund accessibility standards.

- Use clear labels for commitment values and actions.
- Explain financial consequences in plain language.
- Provide accessible confirmation dialogs.
- Communicate status changes to assistive technologies.
- Never rely on color alone to communicate payment or commitment status.
- Support keyboard navigation on Web.
- Respect native accessibility conventions on mobile.
- Format amounts and dates according to locale.
- Ensure translated cancellation and payment explanations remain precise.

Cancellation and modification actions must be equally understandable and accessible in both languages.

## 15. Privacy and Security

Recurring donation management exposes sensitive financial and personal context.

- Require appropriate verification before displaying guest commitment details.
- Enforce authorization for every read and management action.
- Do not rely on hidden client-side controls for access restrictions.
- Protect temporary management links and verification tokens.
- Avoid exposing sensitive commitment information in URLs or notifications.
- Do not store payment credentials in client-side state.
- Preserve transaction references only where necessary.
- Prevent unauthorized modification or cancellation.
- Ensure a donor can only manage commitments they are authorized to access.

The backend must validate ownership, commitment state, payment capabilities, and action eligibility.

## 16. Reuse and Selection Guidance

| Situation                                    | Pattern                        |
| -------------------------------------------- | ------------------------------ |
| Donor reviews an existing commitment         | Recurring donation overview    |
| Donor inspects a specific commitment         | Commitment detail view         |
| Donor changes an amount or supported setting | Commitment modification        |
| Donor changes an eligible payment method     | Payment method update          |
| Donor stops future installments              | Commitment cancellation        |
| An installment fails                         | Payment issue and recovery     |
| An installment remains pending               | Pending transaction handling   |
| Donor reviews previous activity              | Commitment and payment history |
| Guest donor accesses a commitment            | Secure guest management        |

Use the simplest appropriate management pattern for the action and current commitment state.

## 17. Boundaries

This document defines the user experience for managing existing recurring donation commitments.

It does not define:

- Initial recurring donation creation.
- Payment provider API contracts.
- CamPay recurring billing capabilities.
- Internal payment scheduling or retry algorithms.
- Exact commitment lifecycle implementation.
- Refund processing workflows.
- Backend authorization architecture.
- Administrative recurring donation management.
- Individual screen specifications.
- Notification infrastructure.

The initial donation and recurring commitment creation experience is defined in `donation-experience.md`. Payment processing and transaction integrity remain backend responsibilities.
