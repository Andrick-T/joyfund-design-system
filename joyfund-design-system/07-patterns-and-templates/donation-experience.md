# Donation Experience

## 1. Purpose

This document defines the end-to-end donation experience across the JoyFund Web and native mobile applications.

It establishes how donors select a contribution, provide the necessary information, complete payment, and receive confirmation.

The experience must be simple, transparent, accessible, and reliable. It must minimize friction without compromising financial correctness, informed consent, or transaction security.

## 2. Core Principles

The donation experience must follow these principles:

- **Open access:** users can donate without creating an account or signing in.
- **Minimal friction:** collect only the information necessary to process a donation.
- **Financial transparency:** communicate the contribution amount, donation type, and relevant payment information clearly.
- **Informed consent:** make recurring commitments and their implications explicit.
- **Payment reliability:** distinguish payment initiation from confirmed payment.
- **Recoverability:** handle interruptions and failures without losing context or creating duplicate transactions.
- **Trust:** provide clear transaction outcomes and receipt access.
- **Consistency:** preserve the same underlying donation rules across Web and mobile.
- **Localization:** support French and English throughout the journey.

The donation interface must help users complete their intended contribution without unnecessary registration, promotional interruptions, or unrelated navigation.

## 3. Donation Entry Points

Users may enter the donation experience through:

- A campaign detail page.
- A campaign preview action, where appropriate.
- A direct campaign URL.
- A QR code.
- A shared donation link.
- An eligible donation action within the authenticated donor workspace.

### Entry Behavior

When a user initiates a donation:

- Identify the intended campaign.
- Preserve the campaign context.
- Load the current campaign information and donation eligibility.
- Open the contribution step directly.
- Do not require authentication before allowing the user to proceed.

If the campaign cannot currently accept donations, explain its status and prevent the user from initiating an invalid contribution.

## 4. Donation Types

JoyFund supports two donation types:

### One-Time Donation

A single contribution processed as an individual transaction.

The interface must communicate that the contribution is not a recurring commitment.

### Recurring Donation

A contribution commitment intended to generate repeated payments according to an agreed frequency.

Weekly donations are the intended recurring frequency.

Before confirmation, clearly communicate:

- The contribution amount.
- The recurring frequency.
- The payment method.
- The next expected payment, when available.
- The fact that future payments will be attempted according to the commitment.

Do not visually present recurring donations as equivalent to one-time payments. Users must understand the difference before proceeding.

## 5. Journey Structure

The donation journey must contain no more than four steps:

1. Contribution.
2. Donor information.
3. Payment.
4. Confirmation.

Do not add mandatory registration, login, onboarding, or unrelated profile completion as separate steps.

<box border radius="lg" padding={3} gap={3}>
  **Donation journey**
  <list connector="solid" marker="number" gap={2}>
    <list-item>
      **Contribution**

      Amount, donation type, and campaign context.
    </list-item>
    <list-item>
      **Donor information**

      Minimum information required for processing and receipt delivery.
    </list-item>
    <list-item>
      **Payment**

      Available payment methods, payment initiation, and status handling.
    </list-item>
    <list-item>
      **Confirmation**

      Authoritative transaction outcome and receipt access.
    </list-item>

  </list>
  <badge color="success">Maximum 4 steps</badge>
</box>

The confirmation step must also handle pending, failed, or uncertain outcomes appropriately. It must not imply that every payment attempt ends in success.

## 6. Step One: Contribution

### Purpose

Allow the donor to choose the amount and type of contribution for the intended campaign.

### Structure

The contribution step should include:

- Campaign identity and context.
- Campaign information relevant to the donation decision.
- Donation amount selection.
- Optional suggested amounts, when appropriate.
- Custom amount entry.
- Donation type selection.
- Clear continuation action.

### Amount Selection

- Display amounts in XAF as the primary currency.
- Use the approved monetary input and formatting conventions.
- Clearly distinguish suggested amounts from the amount selected by the donor.
- Allow a custom amount where permitted.
- Preserve the selected amount when navigating between steps.
- Communicate applicable limits or restrictions before submission.

Suggested amounts must not imply that a specific contribution guarantees a particular beneficiary outcome unless that relationship is verified and approved.

### Donation Type Selection

Make the distinction between one-time and recurring contributions explicit.

When recurring donation is selected:

- Show the available frequency.
- Communicate the commitment clearly.
- Explain the future-payment nature of the selection.
- Avoid preselecting recurring donation in a way that could mislead users.

Weekly frequency is the intended recurring option. The interface must only display frequencies supported by the actual product and payment configuration.

### Validation

Validate the amount against authoritative donation constraints.

Keep validation feedback close to the amount input and preserve the selected donation type when an error occurs.

## 7. Step Two: Donor Information

### Purpose

Collect the minimum information needed to process the donation and provide the relevant transaction communication.

### Principles

- Avoid unnecessary personal information.
- Clearly distinguish required and optional fields.
- Explain why information is requested when its purpose may not be obvious.
- Avoid asking for information already available and valid in the current authorized context.
- Do not require account creation.

### Possible Information

Depending on the processing and receipt requirements, the form may request:

- Donor name.
- Telephone number.
- Email address, where required or provided for communication.

The exact required fields must be determined by the product's approved donation and payment requirements. Do not make every possible field mandatory by default.

### Guest Donation

Unauthenticated visitors must be able to complete eligible donations.

Do not force users to:

- Create a password.
- Register an account.
- Verify an account through a separate onboarding process.
- Complete a donor profile.

If a specific verification is necessary for a payment or transaction-management operation, perform it within the relevant workflow without converting the donation into mandatory account registration.

### Data Handling

Collect only information necessary for the transaction, receipt, and explicitly supported communication.

Do not use donation information for unrelated purposes without the appropriate legal basis and consent.

## 8. Step Three: Payment

### Purpose

Allow the donor to choose an available payment method and initiate the contribution securely.

### Payment Provider

JoyFund uses CamPay for payment processing.

The interface must reflect the payment methods and capabilities actually supported by the active CamPay integration and configuration.

### Intended Payment Methods

The intended payment ecosystem includes:

- MTN Mobile Money.
- Orange Money.
- Bank card.

However, availability must be determined dynamically.

Do not assume that:

- Every method is available at all times.
- Every method supports recurring payments.
- Card auto-renewal is supported.
- A payment method is eligible for every donation type.

If a method is unavailable, do not present it as selectable.

### Payment Summary

Before initiating payment, show a clear summary containing:

- Campaign identity.
- Contribution amount.
- Currency.
- Donation type.
- Recurring frequency, if applicable.
- Payment method.
- Any applicable fee or additional amount, if confirmed and relevant.

Do not invent fees or imply that a fee is included when its treatment is unknown.

### Payment Initiation

When the donor confirms the payment:

1. Validate the donation details.
2. Create or identify the corresponding donation attempt.
3. Initiate payment through the authorized payment integration.
4. Present the appropriate processing state.
5. Await the authoritative payment outcome.

Prevent repeated submissions while the same operation is being processed.

Use backend idempotency protections to prevent duplicate transaction creation or processing.

### Payment States

The interface must distinguish:

- **Not initiated:** payment has not yet been submitted.
- **Awaiting action:** the donor must complete an external payment step.
- **Pending:** the payment has been initiated but is not yet confirmed.
- **Processing:** confirmation is still being resolved.
- **Successful:** the payment has been authoritatively confirmed.
- **Failed:** the payment attempt has been confirmed as unsuccessful.
- **Cancelled:** the payment attempt has been cancelled where the provider supports that state.
- **Unknown:** the final outcome cannot yet be determined.

Never infer successful payment from:

- A button press.
- A redirect.
- A provider checkout page closing.
- A client-side success animation.
- A network response that does not establish the authoritative transaction outcome.

The backend must reconcile payment status with the payment provider.

## 9. Step Four: Confirmation

### Purpose

Communicate the actual donation outcome and provide the donor with appropriate next steps.

### Successful Donation

When payment is confirmed, display:

- A clear success message.
- Campaign identity.
- Confirmed contribution amount and currency.
- Donation type.
- Transaction reference, where appropriate.
- Receipt access.
- A relevant next action, such as returning to the campaign.

For recurring donations, also communicate the confirmed commitment and relevant next-payment information when available.

### Pending Donation

When the payment remains pending:

- Clearly state that confirmation is still in progress.
- Avoid success language or imagery that implies completion.
- Display a transaction reference when available.
- Provide a safe way to check the status.
- Explain whether the donor should wait or take another action.

Do not encourage a new payment attempt while the original outcome remains uncertain.

### Failed Donation

When payment is confirmed as failed:

- Explain that the donation was not completed.
- Provide an appropriate retry path.
- Preserve the campaign and contribution context.
- Avoid presenting an unsuccessful attempt as a completed donation.

A retry must create or reuse an appropriate payment attempt according to backend transaction rules.

### Unknown Outcome

When the application cannot determine the final outcome:

- Explain that payment status could not yet be confirmed.
- Preserve the original transaction reference.
- Provide a status-check mechanism.
- Avoid automatically initiating another payment.
- Do not issue a success receipt for an unconfirmed transaction.

## 10. Receipt Access

Receipt access must be independent of account creation.

After a confirmed donation:

- Provide the receipt through the approved delivery or access mechanism.
- Allow the donor to retrieve it without creating an account.
- Display the relevant transaction information accurately.
- Avoid generating a receipt that implies payment confirmation when the transaction is pending or failed.

If email or another delivery channel is used, communicate its status accurately. A delivery attempt does not prove that the donor received or read the receipt.

Authenticated donors may also access eligible receipts through their account.

## 11. Optional Account Creation

Account creation may be offered after a successful guest donation.

The offer should explain the practical benefits, such as:

- Accessing donation history.
- Managing recurring commitments.
- Retrieving receipts.
- Managing account information.

### Rules

- Account creation remains optional.
- It must not delay or invalidate donation confirmation.
- It must not be required to access the receipt.
- It must not imply that the donation was incomplete without registration.
- Do not repeat information unnecessarily when creating an account from an existing donation context.

The account creation experience is defined separately in `authentication-patterns.md`.

## 12. Recurring Donation Considerations

Recurring donations require additional clarity and payment capability checks.

Before the donor confirms:

- Clearly distinguish the recurring commitment from a one-time payment.
- Display the agreed frequency.
- Communicate the expected future-payment behavior.
- Present only payment methods that support the required recurring capability.
- Avoid implying guaranteed automatic collection when provider support or authorization is not established.

If a selected method does not support the intended recurring behavior, provide an appropriate alternative or explain that the recurring option is unavailable.

Management, modification, and cancellation of recurring commitments are defined in `recurring-donation-management.md`.

## 13. Navigation and Progress Preservation

The donation journey must preserve the donor's context.

- Keep the selected campaign identifiable throughout the process.
- Preserve recoverable form information between steps.
- Provide clear back navigation.
- Avoid unnecessary page reloads or repeated entry.
- Warn appropriately before abandoning a journey when unsaved information may be lost.
- Do not expose sensitive donor information in URLs or navigation parameters.

If a user returns to a previous step, the application must not silently alter the amount, donation type, or campaign.

Any material change must be visible and confirmed where necessary.

## 14. Interruption and Recovery

Donation journeys may be interrupted by network failures, application backgrounding, provider redirects, or user actions.

The experience must support safe recovery.

### Recoverable Interruption

When the transaction has not yet been initiated:

- Preserve the campaign and contribution context where safe.
- Allow the donor to resume the journey.
- Revalidate relevant information before submission.

### Payment Already Initiated

When a payment attempt exists:

- Retrieve its current authoritative status.
- Do not create a duplicate attempt automatically.
- Clearly communicate whether the donor must wait, complete an external action, or retry.

### Mobile Backgrounding

When the application returns from the background:

- Restore the relevant donation context.
- Reconcile any payment attempt that may have continued externally.
- Do not assume that the payment succeeded or failed solely because the application was suspended.

### Duplicate Submission Protection

Use server-side idempotency and transaction-state validation.

Client-side button disabling is useful feedback, but it is not sufficient protection against duplicate financial operations.

## 15. Web and Native Mobile Adaptation

The donation rules and journey structure must remain consistent across platforms, but their presentation should follow platform conventions.

### Web

- Use a focused donation layout.
- Keep campaign identity and contribution context visible.
- Use a clear step structure.
- Support keyboard navigation and browser autofill.
- Handle payment redirects and return navigation safely.
- Preserve transaction context when the donor returns from an external payment flow.

### Native Mobile

- Use native navigation and input conventions.
- Keep the primary action accessible.
- Respect safe areas and keyboard behavior.
- Preserve state when the application moves into the background.
- Handle external payment handoffs and return transitions reliably.
- Avoid presenting the full Web layout inside a narrow mobile screen.

Neither platform should add authentication as a mandatory donation step.

## 16. Loading, Error, and Feedback States

Every donation step must account for relevant interaction states.

### Loading

- Communicate when information is being retrieved or payment is being initiated.
- Prevent duplicate actions while a submission is in progress.
- Preserve surrounding context.
- Never fabricate progress.

### Validation Errors

- Identify the relevant field or selection.
- Explain how to correct the problem.
- Preserve other valid information.

### Service Errors

Distinguish payment-provider unavailability, network failure, invalid transaction data, and confirmed payment failure.

Do not present every technical error as a failed payment. The outcome may remain uncertain until reconciled.

### Success Feedback

Only display confirmed success after authoritative payment confirmation.

Use persistent confirmation and receipt access rather than relying exclusively on a temporary toast.

## 17. Accessibility and Localization

The donation journey must be accessible and fully localized.

- Provide clear labels and instructions.
- Use appropriate input semantics and native keyboards.
- Maintain sufficient contrast.
- Support keyboard and screen-reader navigation.
- Communicate validation and payment status to assistive technologies.
- Avoid color-only status communication.
- Respect text scaling and reduced-motion settings.
- Localize all interface text, payment instructions, errors, and confirmation messages.
- Format XAF amounts and dates according to the selected locale.
- Allow French and English content to expand naturally.

Financial amounts and transaction outcomes must remain unambiguous in both languages.

## 18. Privacy and Financial Trust

The donation experience handles personal and financial information and must apply privacy-by-default principles.

- Collect only necessary donor information.
- Protect transaction identifiers and payment references.
- Do not expose payment credentials in application logs or visible interface elements.
- Use approved secure payment flows.
- Do not store sensitive payment credentials in client-side application state.
- Avoid exposing donor information in public campaign URLs.
- Do not reveal another donor's transaction information.
- Ensure receipts and transaction details are accessible only through appropriate authorized mechanisms.

The interface must communicate financial consequences accurately and never use misleading urgency or consent patterns.

## 19. Reuse and Selection Guidance

| Situation                             | Pattern                                              |
| ------------------------------------- | ---------------------------------------------------- |
| Visitor contributes to a campaign     | Guest donation journey                               |
| Authenticated donor contributes       | Donation journey with eligible prefilled information |
| Donor makes a single contribution     | One-time donation                                    |
| Donor commits to future contributions | Recurring donation                                   |
| Payment requires external action      | Payment handoff and return                           |
| Payment awaits confirmation           | Pending transaction state                            |
| Payment is confirmed                  | Successful confirmation and receipt                  |
| Payment is confirmed unsuccessful     | Failed transaction recovery                          |
| Payment outcome is uncertain          | Transaction status reconciliation                    |

Always select the simplest valid journey for the intended donation type and available payment capabilities.

## 20. Boundaries

This document defines the end-to-end donation experience.

It does not define:

- Campaign creation or approval workflows.
- Backend payment integration details.
- CamPay API contracts or provider-specific implementation.
- Transaction reconciliation architecture.
- Exact donation limits or fee policies.
- Payment method eligibility rules beyond the need to reflect actual supported capabilities.
- Recurring commitment management details.
- Individual screen specifications.
- Receipt generation infrastructure.

Recurring donation management is documented in `recurring-donation-management.md`. Authentication patterns are documented in `authentication-patterns.md`. Payment processing, transaction validation, and financial integrity remain backend responsibilities.
