# Donor Journey

**Document ID:** JF-UX-JNY-002  
**Repository Path:** `03-user-experience/user-journeys/donor-journey.md`  
**Status:** Proposed  
**Version:** 1.0.0  
**Last Updated:** December 2026  
**Scope:** Public Web Experience, Donor Web Workspace, Native Mobile Donor Experience

---

## 1. Purpose

This document defines the end-to-end donor experience across JoyFund.

It describes how individuals discover campaigns, evaluate opportunities to contribute, complete donations, receive confirmation, and maintain an ongoing relationship with the platform.

The donor journey covers both guest and authenticated experiences, including one-time and recurring contributions.

Its primary objective is to make supporting a campaign straightforward, transparent, secure, and accessible while preserving donor autonomy.

A fundamental product requirement is that donating must never depend on creating an account.

Account creation is optional and may provide additional benefits, but it must not become an obstacle to participation.

This document establishes the experience requirements that will guide detailed donation flows, screen specifications, interaction patterns, and implementation decisions.

## 2. Journey Overview

### 2.1 Journey Name

Donor Engagement and Contribution Journey.

### 2.2 Primary Actor

**Donor**

A donor is an individual who intends to support or has contributed to a JoyFund campaign.

A donor may interact with JoyFund as:

- A first-time visitor making a guest donation.
- A returning visitor making another guest donation.
- A donor who creates an account after contributing.
- An authenticated donor managing their contributions.
- A donor who maintains recurring contributions.
- A donor who accesses JoyFund primarily through the native mobile application.
- A donor who accesses JoyFund through a web browser.

The donor does not need to have an account to be considered a donor.

### 2.3 Journey Objectives

The donor journey must enable individuals to:

1. Discover and understand campaigns.
2. Make informed contribution decisions.
3. Complete one-time or recurring donations.
4. Use available payment methods.
5. Receive reliable confirmation of payment outcomes.
6. Access relevant donation records and receipts.
7. Manage recurring contributions where supported.
8. Create an account voluntarily.
9. Maintain visibility and control over their donor relationship.

### 2.4 Primary Product Requirements

The following requirements govern this journey.

| Requirement                | Product decision                                              |
| -------------------------- | ------------------------------------------------------------- |
| Public campaign access     | No authentication required                                    |
| Guest donations            | Supported                                                     |
| Account creation           | Optional                                                      |
| One-time donations         | Supported                                                     |
| Recurring donations        | Supported                                                     |
| Recurring frequency        | Weekly                                                        |
| Payment provider           | CamPay                                                        |
| Intended payment methods   | MTN Mobile Money, Orange Money, and bank cards                |
| Recurring management       | Modification supported as a product requirement               |
| Cancellation               | Immediate cancellation of future contributions                |
| Guest recurring management | Secure verification through OTP or a time-limited secure link |
| Product languages          | French and English                                            |
| Platforms                  | Web and native mobile                                         |
| Primary mobile audience    | Donors                                                        |

Payment provider capabilities, including card support and automated recurring collection, must be validated before the corresponding functionality is presented as available.

## 3. Donor Types and Experience Contexts

The donor journey accommodates different levels of engagement.

### 3.1 First-Time Guest Donor

A first-time guest donor discovers a campaign and contributes without creating an account.

**Primary needs:**

- Understand the campaign.
- Make a contribution quickly.
- Provide only necessary information.
- Complete payment confidently.
- Receive confirmation and a receipt where supported.

**Experience priority:**

Minimize unnecessary steps while maintaining financial transparency and payment security.

### 3.2 Returning Guest Donor

A returning guest donor contributes again without necessarily creating an account.

**Primary needs:**

- Access campaigns directly.
- Complete another donation without registration.
- Receive confirmation for each transaction.
- Access recurring contribution management through an approved secure verification mechanism, where applicable.

The system must not assume that a returning donor has an account simply because their contact details were used previously.

### 3.3 Account-Based Donor

An account-based donor has voluntarily registered and authenticated.

**Primary needs:**

- Access a personal overview.
- Review donation history.
- View transaction details.
- Retrieve available receipts.
- Manage recurring contributions.
- Update profile and language preferences.
- Control relevant notifications.

The account must provide meaningful convenience without introducing unnecessary complexity.

### 3.4 Recurring Donor

A recurring donor has established a commitment to contribute on a weekly basis.

**Primary needs:**

- Understand the recurring amount and frequency.
- Know how future contributions are expected to be processed.
- Review the current commitment status.
- Modify the commitment where supported.
- Cancel future contributions.
- Understand payment failures or interruptions.

Recurring contributions must be presented as explicit financial commitments, not as ordinary one-time donations.

## 4. Donor Journey Principles

### 4.1 Contribution Without Registration

Donors must be able to contribute without creating an account.

Registration must never be a prerequisite for:

- Accessing a campaign.
- Selecting a contribution amount.
- Providing necessary donor information.
- Initiating payment.
- Receiving a transaction confirmation.
- Accessing an available receipt through an approved mechanism.

### 4.2 Informed Financial Decisions

Before confirmation, donors must understand:

- The contribution amount.
- Whether the donation is one-time or recurring.
- The recurring frequency, where applicable.
- The intended payment method.
- The financial implications of the selected contribution.

### 4.3 Trustworthy Payment Feedback

The interface must distinguish between payment initiation, processing, pending confirmation, success, and failure.

A browser redirect or user-reported payment action must not independently establish transaction success.

### 4.4 Donor Autonomy

Donors must retain control over their participation.

This includes:

- Choosing whether to create an account.
- Choosing one-time or recurring contributions.
- Reviewing recurring terms.
- Modifying recurring commitments where supported.
- Cancelling future recurring contributions.
- Managing communication preferences.

### 4.5 Accessible and Localized Experience

Donors must be able to complete the journey in French or English.

Language changes must not invalidate donation information or alter financial operations.

### 4.6 Consistent Cross-Platform Experience

The same business rules must apply across web and mobile, while the interface respects each platform's conventions.

## 5. High-Level Donor Journey

The donor journey consists of eight major stages.

| Stage                              | Donor activity                               | Expected experience                  |
| ---------------------------------- | -------------------------------------------- | ------------------------------------ |
| 1. Discovery                       | Finds JoyFund or a campaign                  | Accessible public entry              |
| 2. Evaluation                      | Reviews campaign information                 | Clear and trustworthy content        |
| 3. Contribution decision           | Chooses one-time or recurring support        | Transparent contribution options     |
| 4. Donor information               | Provides necessary details                   | Minimal and understandable form      |
| 5. Payment                         | Selects a method and completes payment       | Secure and reliable processing       |
| 6. Confirmation                    | Receives the transaction outcome             | Accurate status and clear next steps |
| 7. Continued engagement            | Reviews impact or discovers other campaigns  | Optional ongoing relationship        |
| 8. Account or recurring management | Uses account features or secure guest access | Donor control and continuity         |

Not every donor follows all eight stages.

A guest donor may complete a contribution and leave without registering.

An authenticated donor may return later to manage their activity.

A recurring donor may interact with the management experience independently of a new donation.

## 6. Detailed Journey Stages

### Stage 1: Campaign Discovery

**Donor objective:** Find a campaign they may want to support.

**Entry points:**

- JoyFund homepage.
- Campaign listing.
- Direct campaign URL.
- QR code.
- Social media.
- Messaging applications.
- Search engine.
- Native mobile application.

**Expected system behavior:**

- Provide public campaign access.
- Display relevant campaign information.
- Support available discovery features.
- Preserve direct campaign entry.
- Apply the selected language.

**Experience requirements:**

- No authentication requirement.
- Clear campaign summaries.
- Accurate availability information.
- Respectful campaign presentation.
- Responsive web and native mobile experiences.

This stage is documented in `public-access.md`.

### Stage 2: Campaign Evaluation

**Donor objective:** Understand the campaign and decide whether to contribute.

The campaign page should communicate:

- Campaign purpose.
- Campaign story.
- Intended objective.
- Relevant fundraising information.
- Campaign status.
- Available contribution action.

**Experience requirements:**

The donor must have enough information to make an informed decision.

Financial figures must come from authoritative sources.

The interface must not use misleading progress indicators or emotional pressure to encourage contributions.

### Stage 3: Contribution Decision

**Donor objective:** Choose how to support the campaign.

The donor selects between two contribution types.

#### A. One-Time Contribution

A one-time contribution represents a single donation.

The donor should be able to:

- Select an available amount.
- Enter a custom amount, where supported.
- Review the selected amount.
- Continue to donor information.

#### B. Weekly Recurring Contribution

A recurring contribution represents an intended weekly commitment.

The donor should be able to:

- Select recurring contribution mode.
- Choose an available amount.
- Understand that the contribution is weekly.
- Review the expected recurring terms.
- Understand how future contributions are expected to be processed.
- Continue to donor information.

The interface must clearly distinguish recurring from one-time contributions.

The weekly schedule must not be described as an automatically charged payment arrangement until automated recurring collection is confirmed with CamPay and implemented.

#### Contribution Amount Requirements

The amount-selection experience must:

- Clearly identify the currency.
- Avoid ambiguous numeric formatting.
- Communicate any applicable minimum or maximum limits.
- Support custom amounts only where permitted.
- Preserve the selected amount during navigation and language changes.
- Validate the amount before proceeding.

The actual amount constraints must be confirmed against backend business rules.

### Stage 4: Donor Information

**Donor objective:** Provide the information required to process the contribution.

The form must request only information necessary for the donation and applicable transaction requirements.

Potential information includes:

- Donor name.
- Email address.
- Phone number.
- Other information required by validated business or payment rules.

The final required fields must be established by inspecting the backend donation model, CamPay integration, and applicable operational requirements.

**Experience requirements:**

- Clearly label required and optional fields.
- Explain why information is requested where necessary.
- Validate inputs in a helpful manner.
- Preserve valid input when correcting errors.
- Support French and English.
- Avoid unnecessary account registration fields.
- Protect personal information.

A donor must not be required to create a password or authenticate to complete a guest donation.

### Stage 5: Payment Method Selection and Processing

**Donor objective:** Select an available payment method and complete the transaction.

The intended payment provider is CamPay.

The target payment methods are:

- MTN Mobile Money.
- Orange Money.
- Bank cards.

The actual availability of each payment method must be determined by verified provider and backend capabilities.

**Expected system behavior:**

1. Present available payment methods.
2. Allow the donor to select a supported method.
3. Communicate any required payment instructions.
4. Initiate the payment request.
5. Display processing feedback.
6. Retrieve or receive the authoritative transaction outcome.
7. Present the appropriate result.

**Experience requirements:**

- Never display unavailable payment methods as functional options.
- Communicate payment instructions clearly.
- Prevent accidental duplicate submissions.
- Distinguish processing from success.
- Handle delayed provider responses.
- Provide an appropriate recovery path.
- Avoid exposing sensitive payment information.
- Preserve the donation context.

Payment processing and transaction-state handling are documented separately in `../user-flows/payment-processing.md`.

### Stage 6: Donation Confirmation

**Donor objective:** Understand whether the contribution was successfully completed.

The confirmation experience must communicate the authoritative transaction state.

#### Successful Payment

Where success is confirmed, display:

- Confirmation message.
- Donation amount.
- Currency.
- Campaign reference.
- Transaction date.
- Relevant transaction reference.
- Receipt access or delivery information, where supported.

The donor may also receive an optional invitation to create an account.

#### Pending Payment

Where the outcome is not yet confirmed:

- Communicate that payment is awaiting confirmation.
- Avoid presenting the donation as completed.
- Explain whether the donor should wait or take another action.
- Provide a way to revisit the transaction status where supported.

#### Failed Payment

Where failure is confirmed:

- Explain that the payment was unsuccessful.
- Provide a clear next step.
- Allow a retry where appropriate.
- Avoid creating duplicate donation records.
- Preserve the campaign context.

#### Unknown Payment Outcome

Where the final outcome cannot be established:

- Communicate that the transaction status is being verified.
- Avoid encouraging immediate duplicate payment.
- Provide an appropriate status-checking mechanism.
- Ensure the backend can reconcile the transaction.

### Stage 7: Post-Donation Engagement

**Donor objective:** Understand what happens after contributing.

Following a successful contribution, the donor should receive clear confirmation and access to relevant transaction information.

Possible next actions include:

- Accessing a receipt.
- Returning to the campaign.
- Exploring other campaigns.
- Sharing the campaign.
- Creating an optional account.
- Learning about recurring contribution management, where relevant.

The experience must not use confirmation as an opportunity to impose registration or unrelated marketing consent.

### Stage 8: Continued Donor Relationship

The donor may continue interacting with JoyFund through an account or secure guest access.

#### Account-Based Engagement

An authenticated donor may:

- Review donation history.
- Access donation details.
- Retrieve available receipts.
- Review recurring contributions.
- Modify recurring commitments where supported.
- Cancel future recurring contributions.
- Update personal information.
- Manage notification preferences.
- Change language preferences.

#### Guest Engagement

A guest donor may access supported transaction or recurring management functionality through a secure verification mechanism.

The intended direction is OTP or a time-limited secure link.

The exact mechanism, expiration rules, and recovery process must be validated.

Guest access must not expose unrelated transactions or another person's donation history.

## 7. Guest and Account-Based Experience Relationship

JoyFund must provide continuity between guest and authenticated donor experiences without making registration mandatory.

### 7.1 Guest Donation

The guest donation journey must be fully functional independently of an account.

The visitor must be able to complete the donation, receive confirmation, and access available transaction information through the supported guest mechanism.

### 7.2 Optional Account Creation

After a successful donation, JoyFund may offer account creation.

The invitation should explain the practical benefits, such as:

- Centralized donation history.
- Easier access to receipts.
- Recurring contribution management.
- Profile management.
- Notification preferences.
- Continued engagement with campaigns.

The invitation must be optional, clearly presented, and dismissible.

### 7.3 Account Creation Timing

Account creation may be offered after a completed donation.

It must not be inserted as a mandatory stage between campaign selection and payment.

### 7.4 Existing Account Recognition

If an existing account is recognized through an approved process, the experience may offer sign-in.

However:

- The guest donation route must remain available where supported.
- The user must not be blocked simply because their contact information matches an existing account.
- Account recognition must not disclose private account information.
- Authentication must not be triggered unexpectedly.

### 7.5 Guest-to-Account Continuity

If the product supports associating a guest donation with a subsequently created account, the association must follow an explicit and secure process.

The frontend must not assume that matching names, email addresses, or phone numbers is sufficient proof of ownership.

## 8. Recurring Donor Journey

Recurring contributions require a dedicated experience because they create ongoing financial expectations.

### 8.1 Establishing a Recurring Contribution

The donor:

1. Opens a campaign.
2. Selects recurring contribution.
3. Chooses an amount.
4. Reviews the weekly frequency and terms.
5. Provides required donor information.
6. Selects an available payment method.
7. Completes the required payment authorization or initial transaction.
8. Receives the authoritative result.

The final sequence depends on the verified payment provider capabilities.

### 8.2 Recurring Contribution Overview

The donor should be able to understand:

- The contribution amount.
- The weekly frequency.
- The associated campaign.
- The current status.
- The payment method, where appropriate.
- The next expected contribution date, where available.
- The available management actions.

### 8.3 Modifying a Recurring Contribution

Modification is a confirmed product requirement.

The interface must:

- Identify the recurring commitment being modified.
- Display the current terms.
- Allow supported changes.
- Explain the effect of the modification.
- Request explicit confirmation.
- Communicate the effective result.

The exact modification rules and whether changes apply immediately or to future scheduled contributions must be validated.

### 8.4 Cancelling a Recurring Contribution

Cancellation is a confirmed product requirement.

Cancellation must:

- Be accessible without unnecessary friction.
- Clearly identify the recurring commitment.
- Explain that future contributions will stop.
- Request appropriate confirmation.
- Communicate the effective cancellation state.
- Provide confirmation of the result.

Cancellation must take effect immediately for future contributions according to the product decision.

Cancellation of a recurring commitment must not be confused with refunding a transaction that has already been executed.

### 8.5 Recurring Payment Failure

If a future contribution cannot be processed:

- Communicate the payment issue clearly.
- Distinguish payment failure from cancellation.
- Explain any required action.
- Avoid claiming that the recurring commitment remains active if the authoritative state indicates otherwise.
- Provide appropriate recovery guidance.

The exact retry and suspension rules must be validated with the backend and payment provider.

## 9. Donor Journey Across Platforms

### 9.1 Web Donor Experience

The web experience supports:

- Public campaign discovery.
- Guest donations.
- Account-based donations.
- Detailed donation history.
- Recurring contribution management.
- Profile and preference management.

The web interface may provide richer supporting information and more detailed transaction views.

### 9.2 Native Mobile Donor Experience

The native mobile application prioritizes donor actions.

Core capabilities include:

- Campaign discovery.
- Campaign details.
- One-time donations.
- Weekly recurring contribution setup, where supported.
- Donation confirmation.
- Donation history.
- Recurring contribution overview and management.
- Language preferences.
- Relevant notifications.

The mobile experience should provide focused navigation and accessible controls.

### 9.3 Shared Business Rules

Both platforms must preserve the same product rules for:

- Guest donations.
- Optional registration.
- Contribution types.
- Financial validation.
- Payment states.
- Recurring commitments.
- Cancellation.
- Privacy.
- Localization.

Platform-specific presentation must never introduce conflicting financial or authorization behavior.

## 10. Notifications and Donor Communication

Donor communications must be relevant, understandable, and appropriately localized.

Potential communication events include:

- Donation confirmation.
- Receipt availability.
- Recurring contribution creation.
- Recurring contribution modification.
- Recurring contribution cancellation.
- Payment failure.
- Relevant recurring payment status changes.

The supported channels may include email, SMS, push notifications, or other validated channels.

Their actual availability must be confirmed.

### Communication Requirements

All JoyFund-controlled communications must:

- Respect the donor's language preference where available.
- Communicate accurate transaction information.
- Avoid exposing sensitive financial or personal information unnecessarily.
- Avoid implying a transaction succeeded before confirmation.
- Respect applicable notification preferences and consent requirements.

Push notification previews must not reveal sensitive transaction details on a locked device.

## 11. Trust, Privacy, and Financial Integrity

### 11.1 Personal Information

Donor information must be collected only when necessary.

The interface must explain the purpose of requested information where appropriate.

### 11.2 Transaction Integrity

The backend must remain authoritative for transaction outcomes.

The user interface must distinguish between:

- Donation intent.
- Payment initiation.
- Payment processing.
- Confirmed payment.
- Failed payment.
- Unresolved payment outcome.

### 11.3 Recurring Commitment Transparency

A recurring contribution must never be disguised as a one-time donation.

Amount, frequency, and applicable renewal behavior must be visible before the donor confirms the commitment.

### 11.4 User Control

Donors must be able to understand and control their recurring commitments.

Cancellation must not be deliberately hidden or made unnecessarily difficult.

### 11.5 Guest Access Protection

Secure guest verification must restrict access to the relevant donation or recurring commitment.

A verification mechanism must not grant broad account access by default.

### 11.6 Data Separation

Donor information must remain separate from confidential beneficiary and institutional records.

Donors must not gain access to internal operational information simply by contributing to a campaign.

## 12. Journey States and Recovery

The donor journey must provide clear recovery behavior.

| Situation                      | Expected experience                                          |
| ------------------------------ | ------------------------------------------------------------ |
| Campaign unavailable           | Explain the campaign's availability                          |
| Invalid contribution amount    | Identify the issue and allow correction                      |
| Missing donor information      | Highlight the required fields                                |
| Invalid contact information    | Explain the expected format                                  |
| Payment method unavailable     | Explain availability and present supported alternatives      |
| Payment pending                | Communicate the unresolved state                             |
| Payment failed                 | Explain the failure and appropriate next steps               |
| Payment outcome unknown        | Provide a safe status-checking route                         |
| Duplicate submission attempt   | Prevent or safely handle duplicate processing                |
| Receipt unavailable            | Explain the issue and provide an alternative where supported |
| Guest verification failure     | Provide a secure recovery path                               |
| Expired secure link            | Offer a new verification process                             |
| Recurring modification failure | Preserve the existing authoritative state                    |
| Recurring cancellation failure | Explain that cancellation is not yet confirmed               |
| Network interruption           | Preserve recoverable context where safe                      |
| Session expiration             | Protect private information and provide a recovery route     |

Recovery must not cause accidental duplicate contributions or unauthorized access.

## 13. Experience Quality and Measurement

The donor journey should be evaluated through a combination of usability, reliability, and operational indicators.

| Measurement area        | Example indicator                                     |
| ----------------------- | ----------------------------------------------------- |
| Discovery               | Campaign detail visits                                |
| Contribution initiation | Donation flow starts                                  |
| Donation completion     | Confirmed successful donations                        |
| Payment reliability     | Pending, failed, and unresolved transaction rates     |
| Guest accessibility     | Successful guest donation completion                  |
| Form usability          | Validation and abandonment patterns                   |
| Recurring engagement    | Active recurring commitments                          |
| Recurring control       | Successful modification and cancellation operations   |
| Receipt access          | Successful receipt retrieval                          |
| Localization            | Correct French and English presentation               |
| Accessibility           | Compliance with applicable accessibility requirements |
| Reliability             | Payment and application error rates                   |

Metrics must be interpreted carefully.

For example, a donation flow abandonment does not necessarily indicate a usability problem; it may also reflect an intentional decision not to contribute.

Analytics must respect privacy, data minimization, and consent requirements.

## 14. Acceptance Criteria

The donor journey is ready for detailed screen design and implementation when the following conditions are satisfied.

### Public Access and Discovery

- [ ] Donors can discover campaigns without authentication.
- [ ] Direct campaign access is supported.
- [ ] Campaign information is accurate and understandable.
- [ ] Public campaign access is available on web and mobile.

### Contribution

- [ ] One-time donations are supported.
- [ ] Weekly recurring contributions are supported according to validated payment capabilities.
- [ ] Contribution amounts are clearly presented.
- [ ] Financial commitments are transparent.
- [ ] Donors can contribute without creating an account.
- [ ] Required donor information is minimized.

### Payment

- [ ] Available payment methods are accurately presented.
- [ ] CamPay integration behavior is validated.
- [ ] Processing, pending, success, failure, and unknown outcomes are distinct.
- [ ] Duplicate payment handling is defined.
- [ ] Payment confirmation comes from an authoritative source.

### Post-Donation Experience

- [ ] Successful donations receive appropriate confirmation.
- [ ] Receipt access is available through the supported mechanism.
- [ ] Account creation remains optional.
- [ ] Guest transaction access is protected.
- [ ] Relevant communication is localized.

### Recurring Contributions

- [ ] Weekly frequency and financial terms are clear.
- [ ] Recurring management is available through supported authenticated or guest access.
- [ ] Modification behavior is defined.
- [ ] Cancellation of future contributions takes effect immediately according to the product decision.
- [ ] Cancellation is distinct from a refund.
- [ ] Failed recurring payments have clear recovery behavior.

### Cross-Platform and Localization

- [ ] Web and native mobile support the essential donor capabilities.
- [ ] Platform-specific interaction conventions are respected.
- [ ] French and English are available.
- [ ] Language changes do not alter donation data or financial operations.
- [ ] Accessibility requirements are addressed.

## 15. Open Validation Register

The following items must be resolved before the donor journey is considered fully validated.

| ID          | Validation item                | Required outcome                                                                    |
| ----------- | ------------------------------ | ----------------------------------------------------------------------------------- |
| JNY-DON-001 | Required donor information     | Confirm mandatory and optional fields                                               |
| JNY-DON-002 | Donation amount constraints    | Confirm minimum, maximum, and custom amount rules                                   |
| JNY-DON-003 | Transaction currency           | Confirm supported currency and formatting                                           |
| JNY-DON-004 | CamPay payment methods         | Verify MTN MoMo, Orange MoMo, and card availability                                 |
| JNY-DON-005 | Automated recurring collection | Confirm whether weekly automated charges are supported                              |
| JNY-DON-006 | Recurring authorization        | Define required authorization and consent behavior                                  |
| JNY-DON-007 | Recurring schedule             | Confirm timing, timezone, and next-payment calculation                              |
| JNY-DON-008 | Recurring modification         | Define supported changes and effective dates                                        |
| JNY-DON-009 | Recurring cancellation         | Validate backend cancellation behavior and confirmation                             |
| JNY-DON-010 | Recurring payment failure      | Define retries, suspension, and donor communication                                 |
| JNY-DON-011 | Guest verification             | Select and validate OTP or secure-link implementation                               |
| JNY-DON-012 | Guest transaction retrieval    | Define secure receipt and transaction access                                        |
| JNY-DON-013 | Guest-to-account association   | Validate whether and how previous guest donations can be associated with an account |
| JNY-DON-014 | Account creation timing        | Confirm available registration entry points                                         |
| JNY-DON-015 | Receipt generation             | Validate receipt content, delivery, and retrieval                                   |
| JNY-DON-016 | Notification channels          | Confirm email, SMS, push, and other supported channels                              |
| JNY-DON-017 | Payment reconciliation         | Validate pending and unknown transaction recovery                                   |
| JNY-DON-018 | Refund handling                | Define the separate refund experience and operational rules                         |
| JNY-DON-019 | Donor account permissions      | Validate access to personal donation and recurring records                          |
| JNY-DON-020 | Mobile continuity              | Confirm deep-link and account continuity behavior across platforms                  |

## 16. Related Documents

### User Journeys

- `public-access.md`
- `guest-donation.md`
- `recurring-donation.md`
- `account-management.md`

### User Flows

- `../user-flows/campaign-discovery.md`
- `../user-flows/guest-one-time-donation.md`
- `../user-flows/guest-recurring-donation.md`
- `../user-flows/payment-processing.md`
- `../user-flows/recurring-management.md`
- `../user-flows/payment-failure.md`

### Product Foundations

- `01-product-foundations/product-vision.md`
- `01-product-foundations/ux-vision.md`
- `01-product-foundations/user-personas.md`
- `01-product-foundations/user-roles-and-permissions.md`
- `01-product-foundations/platform-strategy.md`
- `01-product-foundations/localization-strategy.md`

### Information Architecture

- `02-information-architecture/application-architecture.md`
- `02-information-architecture/navigation-model.md`
- `02-information-architecture/screen-inventory.md`
- `02-information-architecture/content-architecture.md`

### Security and Trust

- `11-security-and-trust/guest-access.md`
- `11-security-and-trust/payment-experience.md`
- `11-security-and-trust/consent-and-transparency.md`
- `11-security-and-trust/privacy-by-design.md`

## 17. Maintenance

This document must be reviewed whenever:

- Donation policies change.
- Guest donation requirements change.
- Account registration or authentication behavior changes.
- Payment provider capabilities change.
- Recurring contribution rules change.
- New donor management features are introduced.
- Receipt or notification mechanisms change.
- Web or mobile donor capabilities evolve.
- Usability testing identifies significant donor journey friction.

All significant changes must follow the established design governance and versioning procedures.

---

## Final Statement

The donor journey is central to JoyFund's purpose.

It must allow people to support campaigns with confidence, without unnecessary barriers or forced account creation.

From campaign discovery to payment confirmation and recurring contribution management, every interaction must preserve clarity, financial transparency, privacy, and donor control.

JoyFund should make contributing straightforward while ensuring that every financial commitment is understood, every transaction state is communicated accurately, and every donor remains in control of their relationship with the platform.
