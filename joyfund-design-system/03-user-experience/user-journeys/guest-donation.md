# Guest Donation Journey

**Document ID:** JF-UX-JNY-003  
**Repository Path:** `03-user-experience/user-journeys/guest-donation.md`  
**Status:** Proposed  
**Version:** 1.0.0  
**Last Updated:** December 2026  
**Scope:** Public Web Donation Experience, Native Mobile Donation Experience

---

## 1. Purpose

This document defines the complete guest donation experience in JoyFund.

It describes how an individual can make a contribution to a campaign without creating an account, signing in, or completing an authentication process.

The guest donation experience is a foundational product capability, not a secondary or restricted alternative to account-based donations.

Any visitor must be able to move from a publicly accessible campaign to a completed donation through a straightforward, secure, and understandable process.

The journey supports:

- One-time contributions.
- Weekly recurring contributions.
- Guest donor information collection.
- Available payment method selection.
- Payment processing and outcome handling.
- Donation confirmation.
- Receipt access where supported.
- Optional account creation after a successful donation.
- Secure access to relevant guest transaction information.

This document establishes the experience requirements that will guide the detailed donation user flows, screen specifications, component definitions, and implementation.

## 2. Core Product Requirement

**A JoyFund donation must not require an account.**

A guest donor must be able to complete a donation without:

- Creating an account.
- Creating a password.
- Signing in.
- Completing an authentication workflow.
- Being redirected to an account registration page.

The application may request information necessary to process the donation, communicate with the donor, or satisfy validated operational requirements.

However, collecting donor information must remain distinct from requiring an account.

Account creation may be offered after a successful contribution, but must remain optional.

## 3. Journey Overview

### 3.1 Journey Name

Guest Donation Journey.

### 3.2 Primary Actor

**Guest Donor**

A guest donor is an individual who makes a donation without using an authenticated JoyFund account.

The guest donor may be:

- A first-time JoyFund visitor.
- A returning visitor.
- Someone opening a campaign through a shared URL.
- Someone accessing a campaign through a QR code.
- A donor using a mobile browser.
- A donor using the native mobile application without creating an account.

### 3.3 Journey Objective

Enable a guest donor to:

1. Open a public campaign.
2. Choose a contribution type and amount.
3. Provide the necessary donor information.
4. Select an available payment method.
5. Complete the required payment process.
6. Receive an accurate transaction outcome.
7. Access available confirmation and receipt information.
8. Leave JoyFund or optionally create an account.

### 3.4 Journey Characteristics

| Characteristic           | Requirement                                       |
| ------------------------ | ------------------------------------------------- |
| Authentication           | Not required                                      |
| Account creation         | Optional                                          |
| Contribution types       | One-time and recurring                            |
| Recurring frequency      | Weekly                                            |
| Payment provider         | CamPay                                            |
| Intended payment methods | MTN Mobile Money, Orange Money, bank cards        |
| Main journey stages      | Maximum four                                      |
| Languages                | French and English                                |
| Platforms                | Web and native mobile                             |
| Guest transaction access | Secure, controlled access                         |
| Account invitation       | Optional and preferably after successful donation |

Payment methods and automated recurring collection must only be presented as available after their capabilities have been validated.

## 4. Journey Design Principles

### 4.1 No Account Barrier

The donation experience must not depend on authentication.

A guest donor must be able to complete the entire supported donation process without creating an account.

### 4.2 Four Main Steps Maximum

The main donation journey must contain no more than four stages.

The intended structure is:

1. Contribution selection.
2. Donor information.
3. Payment.
4. Confirmation.

Supporting interactions, such as payment-provider authentication, phone verification, or error recovery, must not be turned into unnecessary additional product stages.

### 4.3 Minimum Necessary Information

Only information required for the donation and validated operational needs should be requested.

Every additional field introduces friction and must have a clear justification.

### 4.4 Financial Transparency

The donor must understand the contribution amount and whether the contribution is one-time or recurring before confirming the transaction.

### 4.5 Reliable Payment Feedback

Payment initiation, processing, pending confirmation, success, failure, and unknown outcomes must be treated as distinct states.

### 4.6 Secure Guest Experience

Guest access must preserve transaction confidentiality and prevent unauthorized access to donation records.

### 4.7 Platform Consistency

The same donation rules must apply on web and mobile, even when the interface layout and interaction conventions differ.

### 4.8 Localization

All JoyFund-controlled interface content must be available in French and English.

## 5. Entry Conditions

A guest donor may enter the donation journey from:

- A public campaign detail page.
- A direct campaign URL.
- A QR code.
- A campaign sharing link.
- A public campaign listing.
- The native mobile application.
- A previously shared donation link.

The selected campaign must be preserved throughout the donation journey.

The donor must not be required to navigate through the homepage or sign-in screen before starting a donation.

### 5.1 Campaign Eligibility

Before displaying the donation action, the application must use authoritative campaign availability information.

If a campaign is no longer accepting contributions, the donation journey must not allow a new payment to proceed.

The interface must explain the campaign's availability and provide an appropriate alternative.

## 6. Four-Step Donation Architecture

The guest donation journey uses four main stages.

<CodeBlock language="mermaid" editable={true} interactive={false}>flowchart TD
A["Public Campaign"] --> B["1. Contribution Selection"]
B --> C["2. Donor Information"]
C --> D["3. Payment"]
D --> E{"Authoritative Payment Outcome"}
E -->|Success| F["4. Confirmation"]
E -->|Pending| G["Pending State"]
E -->|Failed| H["Payment Failure / Recovery"]
E -->|Unknown| I["Status Verification"]
G --> I
H --> D
I --> E
F --> J["Optional Account Creation"]
F --> K["Leave or Continue Browsing"]</CodeBlock>

The diagram represents the intended logical journey.

Pending, failure, and unknown states are handled within the payment and confirmation experience. They must not create an additional mandatory registration or onboarding stage.

## 7. Step 1 — Contribution Selection

### 7.1 Objective

Allow the donor to choose the contribution type and amount.

### 7.2 Entry Context

The donor arrives from a campaign detail page and selects the primary donation action.

The selected campaign must remain visible or otherwise identifiable during the donation process.

### 7.3 Contribution Type

The donor must be able to select between:

**One-Time Contribution**

A single contribution that is not intended to create a recurring commitment.

**Weekly Recurring Contribution**

A recurring contribution representing an intended weekly commitment.

The interface must communicate the distinction clearly.

### 7.4 Amount Selection

The donor must be able to:

- Select from available contribution amounts.
- Enter a custom amount where supported.
- See the selected amount clearly.
- Identify the transaction currency.
- Correct an invalid amount before proceeding.

Available amounts and validation constraints must come from approved product and backend rules.

### 7.5 Recurring Contribution Disclosure

When recurring mode is selected, the interface must explicitly display:

- The selected amount.
- The weekly frequency.
- The intended recurring nature of the contribution.
- The applicable renewal behavior, once verified.
- Relevant management and cancellation information.

The donor must not mistake a weekly commitment for a one-time donation.

Automated weekly collection must not be promised until CamPay capabilities and the backend implementation have been validated.

### 7.6 Expected Actions

Primary action:

- Continue.

Secondary actions:

- Switch contribution type.
- Change amount.
- Return to the campaign.
- Change language.

### 7.7 Validation

Before continuing, the system must validate:

- Campaign eligibility.
- Contribution type.
- Amount presence.
- Amount validity.
- Applicable contribution limits.
- Currency consistency.

### 7.8 Experience Requirements

- Do not request authentication.
- Do not request a password.
- Do not require donor identity information at this stage unless a validated business rule requires it.
- Preserve campaign context.
- Preserve the selected contribution type and amount.
- Make recurring terms explicit.
- Avoid ambiguous amount and frequency labels.

## 8. Step 2 — Donor Information

### 8.1 Objective

Collect the minimum information required to process the donation and provide relevant confirmation.

### 8.2 Information Collection

Potential fields include:

| Information            | Proposed requirement                               | Validation                             |
| ---------------------- | -------------------------------------------------- | -------------------------------------- |
| Donor name             | To be confirmed                                    | Backend and business validation        |
| Phone number           | Potentially required for supported payment methods | Provider and backend validation        |
| Email address          | To be confirmed                                    | Receipt and communication requirements |
| Additional information | Only where necessary                               | Must be justified                      |

The final required fields must be validated against the actual donation model, CamPay integration, receipt requirements, and operational processes.

The design must not assume that every field listed above is mandatory.

### 8.3 Data Minimization

The form must collect only information necessary for the selected donation path.

For example:

- A phone number may be required for a mobile money payment.
- An email address may be useful for receipt delivery.
- A donor name may be required for a particular receipt or operational process.

The actual requirement must be established rather than assumed.

### 8.4 Guest Identity

The form must not be presented as account registration.

The donor must not be asked to:

- Create a password.
- Confirm a password.
- Choose a username.
- Configure account security.
- Complete a sign-in workflow.

If the system recognizes a possible existing account, the guest donation path must remain available where supported.

### 8.5 Consent and Communication

Where consent is required, the interface must:

- Explain the purpose of the consent.
- Separate necessary transaction communications from optional communications.
- Avoid preselected optional marketing consent.
- Record consent through the appropriate backend process.

A donor must not be forced to accept unrelated promotional communication to complete a donation.

### 8.6 Validation and Error Handling

The form must provide:

- Clear field labels.
- Appropriate input types.
- Phone number validation.
- Email validation where applicable.
- Helpful field-level errors.
- Clear required-field indicators.
- Preservation of valid entered information after recoverable errors.

### 8.7 Expected Actions

Primary action:

- Continue to payment.

Secondary actions:

- Edit contribution.
- Return to campaign.
- Correct information.
- Change language.

## 9. Step 3 — Payment

### 9.1 Objective

Allow the donor to select an available payment method and complete the required payment interaction.

### 9.2 Payment Provider

CamPay is the intended payment provider.

The target payment methods are:

- MTN Mobile Money.
- Orange Money.
- Bank cards.

The actual payment methods displayed must be determined dynamically from verified provider and backend capabilities.

### 9.3 Payment Method Selection

The donor should be able to identify available payment methods through clear labels.

The interface must not display unavailable methods as selectable options.

The payment method selection experience must explain any necessary payment requirements before the donor proceeds.

### 9.4 Payment Summary

Before initiating payment, the donor must be able to review:

- Campaign name.
- Contribution amount.
- Currency.
- Contribution type.
- Weekly frequency, when recurring.
- Relevant payment method.
- Applicable recurring terms.

The payment summary must not introduce unexpected changes to the selected contribution.

### 9.5 Payment Initiation

When the donor confirms payment:

1. The frontend submits the donation request.
2. The backend validates the request.
3. The backend creates or identifies the relevant transaction.
4. The payment provider interaction is initiated.
5. The frontend displays the appropriate processing experience.
6. The authoritative transaction outcome is retrieved or received.

The frontend must not treat a successful request submission as proof of successful payment.

### 9.6 Payment Processing State

During processing, the interface must:

- Explain that the payment is being processed.
- Prevent accidental repeated submissions.
- Preserve the transaction context.
- Avoid unnecessary navigation.
- Communicate when the donor needs to complete an external payment action.

Where the payment provider requires the donor to approve or complete an action externally, the interface must provide clear instructions.

### 9.7 Payment Outcome States

The following states must be distinguished.

| State      | Meaning                                       | Expected presentation         |
| ---------- | --------------------------------------------- | ----------------------------- |
| Initiated  | Payment request has been created              | Payment initiated             |
| Processing | Payment operation is in progress              | Processing message            |
| Pending    | Confirmation is not yet available             | Awaiting confirmation         |
| Successful | Payment is authoritatively confirmed          | Success confirmation          |
| Failed     | Payment has been confirmed unsuccessful       | Failure and recovery guidance |
| Cancelled  | Payment was cancelled                         | Cancellation message          |
| Unknown    | Final outcome cannot currently be established | Status verification guidance  |

These are conceptual experience states.

The exact backend and provider status mapping must be validated.

### 9.8 Duplicate Submission Protection

The experience must protect against duplicate payment attempts.

The system must support appropriate backend idempotency and transaction reconciliation.

If a donor retries after an uncertain result, the application must first establish whether the original transaction succeeded, failed, or remains pending.

The interface must not encourage immediate duplicate payment when the original outcome is unknown.

## 10. Step 4 — Confirmation

### 10.1 Objective

Communicate the authoritative outcome and provide the donor with relevant next actions.

### 10.2 Successful Donation

When the backend confirms payment success, the confirmation screen may display:

- Success message.
- Campaign name.
- Donation amount.
- Currency.
- Contribution type.
- Transaction date.
- Transaction reference.
- Receipt access or delivery information, where supported.

The confirmation must be clear, concise, and reassuring.

### 10.3 Pending Donation

A pending transaction must not be presented as a completed donation.

The interface should communicate:

- Payment is awaiting confirmation.
- The transaction has not yet reached a final state.
- The donor should avoid repeating payment until the original outcome is established.
- How to check the status, where supported.

### 10.4 Failed Donation

A failed transaction should communicate:

- That payment was unsuccessful.
- The transaction status.
- The available next step.
- Whether a retry is appropriate.

Where retry is supported, the donor should be able to return to payment without unnecessarily repeating earlier steps.

### 10.5 Unknown Outcome

An unknown transaction outcome requires special care.

The interface must:

- Explain that the payment result could not yet be confirmed.
- Avoid presenting success or failure without evidence.
- Avoid prompting an immediate duplicate contribution.
- Provide a safe status-checking route.
- Preserve the original transaction reference where available.

### 10.6 Optional Account Creation

After a confirmed successful donation, JoyFund may offer account creation.

The invitation should explain its benefits:

- Access to donation history.
- Centralized receipt retrieval.
- Recurring contribution management.
- Profile and language preferences.
- Relevant donor notifications.

The invitation must:

- Be optional.
- Be dismissible.
- Not obstruct access to confirmation.
- Not delay receipt access where supported.
- Not imply that the donation is incomplete without registration.

## 11. Guest Recurring Contribution Management

Guest recurring contributions require a dedicated management experience.

A recurring contribution without an account must not become inaccessible after the donor leaves the confirmation screen.

### 11.1 Access Mechanism

The intended direction is secure verification through either:

- One-time password (OTP).
- Time-limited secure access link.

The final mechanism must be selected following security and implementation validation.

### 11.2 Access Scope

Guest verification must grant access only to the relevant recurring contribution or transaction information.

It must not automatically create a full authenticated session or grant access to unrelated donor records.

### 11.3 Management Capabilities

Where supported, a guest recurring donor must be able to:

- Review the recurring amount.
- Review weekly frequency.
- View current commitment status.
- Review the next expected contribution date.
- Modify the commitment.
- Cancel future contributions.

### 11.4 Cancellation

Cancellation is a confirmed product requirement.

The experience must:

1. Identify the relevant recurring commitment.
2. Display its current terms.
3. Explain that future contributions will stop.
4. Request explicit confirmation.
5. Submit the cancellation request.
6. Communicate the authoritative result.

Cancellation must take effect immediately for future contributions according to the product decision.

The interface must distinguish cancellation from refunding a contribution already processed.

### 11.5 Secure Link and OTP Requirements

The final implementation must consider:

- Expiration.
- Single-use or controlled reuse.
- Rate limiting.
- Verification attempt limits.
- Secure token handling.
- Revocation.
- Abuse prevention.
- Recovery after expiration.
- Privacy-preserving error messages.

The exact technical controls must be defined in the security documentation.

## 12. Web and Native Mobile Adaptation

### 12.1 Web Experience

The web donation experience should support:

- Direct entry from campaign URLs.
- Responsive four-step donation navigation.
- Accessible forms.
- Clear payment instructions.
- Payment-provider redirection or embedded interactions where supported.
- Reliable return to the donation context.
- Browser refresh and recovery behavior.
- Accessible confirmation and receipt access.

The browser experience must not depend on a native mobile application.

### 12.2 Native Mobile Experience

The native mobile donation experience should support:

- Direct campaign entry.
- Focused amount selection.
- Native form interactions.
- Appropriate keyboard and input behavior.
- Clear payment instructions.
- Secure handling of payment handoffs.
- Return from external payment interactions.
- Clear transaction status.
- Optional account creation after donation.

Native mobile must not reproduce desktop layouts directly.

### 12.3 Shared Behavior

Both platforms must preserve:

- Guest donation capability.
- Four main stages maximum.
- One-time and recurring contribution options.
- Identical financial validation rules.
- Accurate payment outcomes.
- Secure transaction handling.
- French and English localization.
- Optional account creation.

## 13. Localization Requirements

The entire guest donation experience must be available in French and English.

All JoyFund-controlled text must be localized, including:

- Contribution type labels.
- Amount selection instructions.
- Field labels.
- Validation messages.
- Payment method descriptions.
- Payment instructions.
- Processing states.
- Confirmation messages.
- Failure messages.
- Consent text.
- Recurring contribution terms.
- Cancellation explanations.
- Optional account creation invitations.

### 13.1 Financial Formatting

The displayed amount and currency must remain consistent with the authoritative transaction data.

Locale-specific formatting must not modify the underlying amount.

### 13.2 Language Switching

Changing language must preserve:

- Campaign identity.
- Contribution type.
- Selected amount.
- Recoverable donor input.
- Relevant transaction context.

A language switch must not create a second transaction or restart a payment operation.

If an external payment interaction is already in progress, the application must preserve the transaction state and provide a safe return path.

## 14. Privacy and Security Requirements

### 14.1 Data Minimization

Only necessary donor information should be collected.

The interface must not use the donation journey to collect unrelated personal information.

### 14.2 Transaction Confidentiality

Guest transaction information must not be accessible through predictable public URLs or campaign identifiers.

A campaign URL must never grant access to donor transaction records.

### 14.3 Secure Transaction References

Transaction references must not be treated as sufficient proof of identity unless an explicit security review approves that mechanism.

### 14.4 Payment Data

Sensitive payment credentials must be handled through approved provider mechanisms.

The JoyFund interface must not unnecessarily store or expose payment credentials.

### 14.5 Privacy-Preserving Feedback

Error messages must not reveal whether another person has an account or disclose private transaction details to an unauthorized visitor.

### 14.6 Backend Authority

The backend must enforce transaction validation, payment reconciliation, idempotency, and access control.

The frontend must not independently establish transaction success or authorize guest access.

## 15. Journey States and Recovery

| Situation                            | Expected behavior                                             |
| ------------------------------------ | ------------------------------------------------------------- |
| Campaign no longer accepts donations | Prevent payment initiation and explain availability           |
| Invalid amount                       | Highlight the issue and allow correction                      |
| Unsupported contribution type        | Explain availability and provide an alternative               |
| Missing donor information            | Identify required fields                                      |
| Invalid phone number                 | Explain the expected format                                   |
| Invalid email address                | Explain the expected format where email is required           |
| Payment method unavailable           | Display only supported alternatives                           |
| Payment initiation error             | Communicate the issue without claiming payment success        |
| External payment interruption        | Provide a safe return and status-checking path                |
| Payment pending                      | Preserve the transaction and communicate its unresolved state |
| Payment failed                       | Explain the failure and appropriate retry path                |
| Payment outcome unknown              | Avoid duplicate payment and support reconciliation            |
| Duplicate submission                 | Safely handle repeated requests                               |
| Network interruption                 | Preserve recoverable context and transaction identity         |
| Receipt unavailable                  | Explain the issue and provide an alternative where supported  |
| Guest verification failure           | Provide a secure recovery path                                |
| OTP expired                          | Allow a new verification request where appropriate            |
| Secure link expired                  | Offer a new secure access process                             |
| Recurring modification failure       | Preserve the existing commitment state                        |
| Cancellation failure                 | Do not communicate cancellation as completed                  |
| Session interruption                 | Protect private data and allow safe recovery                  |

## 16. Acceptance Criteria

The guest donation journey is ready for implementation when the following conditions are satisfied.

### Access and Registration

- [ ] A visitor can start a donation without authentication.
- [ ] A visitor can complete a donation without creating an account.
- [ ] No password or username is required.
- [ ] Account creation remains optional.
- [ ] Public campaign context is preserved.

### Donation Structure

- [ ] The main journey contains no more than four stages.
- [ ] One-time and weekly recurring contributions are supported.
- [ ] Contribution amounts are clearly identified.
- [ ] Currency is displayed accurately.
- [ ] Recurring terms are explicit.
- [ ] Amount validation follows backend rules.

### Donor Information

- [ ] Required fields are confirmed and minimized.
- [ ] Optional fields are clearly identified.
- [ ] The form is not presented as account registration.
- [ ] Input validation is understandable.
- [ ] Consent is separated from optional marketing communication.

### Payment

- [ ] Available methods are based on verified capabilities.
- [ ] Payment instructions are clear.
- [ ] Payment processing is communicated accurately.
- [ ] Pending, success, failure, and unknown states are distinct.
- [ ] Duplicate payment protection is defined.
- [ ] Payment success is established through an authoritative backend result.

### Confirmation and Guest Management

- [ ] Successful transactions receive appropriate confirmation.
- [ ] Pending transactions are not presented as successful.
- [ ] Failed transactions have a clear recovery path.
- [ ] Unknown outcomes do not encourage duplicate payment.
- [ ] Receipt access is defined.
- [ ] Guest recurring management uses secure verification.
- [ ] Future recurring contributions can be cancelled according to the product decision.
- [ ] Account creation is optional and non-blocking.

### Platform and Localization

- [ ] Web and native mobile support the guest donation journey.
- [ ] French and English are available.
- [ ] Language switching preserves recoverable donation context.
- [ ] Accessibility requirements are addressed.
- [ ] Mobile and web payment handoffs are tested.

## 17. Open Validation Register

| ID          | Validation item              | Required outcome                                        |
| ----------- | ---------------------------- | ------------------------------------------------------- |
| JNY-GST-001 | Required donor fields        | Confirm mandatory and optional information              |
| JNY-GST-002 | Contribution limits          | Validate minimum, maximum, and custom amount rules      |
| JNY-GST-003 | Currency                     | Confirm supported transaction currency                  |
| JNY-GST-004 | CamPay methods               | Verify MTN MoMo, Orange MoMo, and card availability     |
| JNY-GST-005 | Card payment behavior        | Confirm supported card flow and responsibilities        |
| JNY-GST-006 | Recurring collection         | Verify weekly automated collection support              |
| JNY-GST-007 | Recurring authorization      | Define consent and payment authorization requirements   |
| JNY-GST-008 | Payment confirmation         | Validate callback, polling, and reconciliation behavior |
| JNY-GST-009 | Payment idempotency          | Confirm duplicate submission protection                 |
| JNY-GST-010 | Guest transaction retrieval  | Define secure transaction access                        |
| JNY-GST-011 | Guest verification           | Select OTP or time-limited secure link                  |
| JNY-GST-012 | Verification lifecycle       | Define expiration, retry, and recovery rules            |
| JNY-GST-013 | Guest recurring modification | Validate supported changes and effective dates          |
| JNY-GST-014 | Guest recurring cancellation | Validate immediate cancellation of future contributions |
| JNY-GST-015 | Receipt generation           | Confirm receipt content, delivery, and retrieval        |
| JNY-GST-016 | Optional account creation    | Define registration invitation and continuity           |
| JNY-GST-017 | Notification channels        | Confirm supported donor communication channels          |
| JNY-GST-018 | Mobile payment handoff       | Validate iOS and Android return behavior                |
| JNY-GST-019 | Transaction expiration       | Define handling of abandoned or unresolved transactions |
| JNY-GST-020 | Refund process               | Define separate refund experience and operational rules |

These items must be resolved through product validation, backend inspection, payment provider verification, and security review.

## 18. Related Documents

### User Journeys

- `public-access.md`
- `donor-journey.md`
- `recurring-donation.md`
- `account-management.md`

### User Flows

- `../user-flows/guest-one-time-donation.md`
- `../user-flows/guest-recurring-donation.md`
- `../user-flows/payment-processing.md`
- `../user-flows/recurring-management.md`
- `../user-flows/payment-failure.md`

### Product Foundations

- `01-product-foundations/product-vision.md`
- `01-product-foundations/experience-principles.md`
- `01-product-foundations/user-roles-and-permissions.md`
- `01-product-foundations/platform-strategy.md`
- `01-product-foundations/localization-strategy.md`

### Information Architecture

- `02-information-architecture/screen-inventory.md`
- `02-information-architecture/route-structure.md`
- `02-information-architecture/content-architecture.md`

### Security and Trust

- `11-security-and-trust/guest-access.md`
- `11-security-and-trust/payment-experience.md`
- `11-security-and-trust/consent-and-transparency.md`
- `11-security-and-trust/privacy-by-design.md`

## 19. Maintenance

This document must be reviewed whenever:

- Guest donation requirements change.
- Donor information requirements change.
- Payment provider capabilities change.
- Contribution types or frequencies change.
- Guest verification mechanisms change.
- Recurring contribution management changes.
- Receipt or notification behavior changes.
- Web or mobile donation experiences evolve.
- Security or privacy requirements change.
- Usability testing identifies significant friction.

All significant changes must follow the established design governance and versioning procedures.

---

## Final Statement

The guest donation experience is a core expression of JoyFund's commitment to accessibility and donor autonomy.

People must be able to support a campaign without first becoming registered users.

The four-stage journey must make contribution selection, donor information, payment, and confirmation understandable and reliable.

Every stage must preserve financial transparency, privacy, and user control.

By making account creation optional while providing secure transaction access and recurring contribution management, JoyFund can support both occasional and long-term donors without imposing unnecessary barriers.
