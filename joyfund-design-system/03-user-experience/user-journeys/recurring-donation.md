# Recurring Donation Journey

**Document ID:** JF-UX-JNY-004  
**Repository Path:** `03-user-experience/user-journeys/recurring-donation.md`  
**Status:** Proposed  
**Version:** 1.0.0  
**Last Updated:** December 2026  
**Scope:** Guest Donors, Account-Based Donors, Web Application, Native Mobile Application

---

## 1. Purpose

This document defines the end-to-end recurring donation experience in JoyFund.

It describes how donors establish, authorize, review, modify, maintain, and cancel recurring contribution commitments.

Recurring donations are an important part of JoyFund's donor engagement model. They allow individuals to support campaigns through repeated contributions rather than relying exclusively on isolated one-time donations.

The recurring donation experience must provide financial transparency, reliable payment feedback, clear commitment management, and meaningful donor control.

This document covers:

- Recurring contribution discovery and selection.
- Weekly contribution frequency.
- Recurring commitment creation.
- Payment authorization and processing.
- Recurring contribution confirmation.
- Recurring contribution monitoring.
- Modification of existing commitments.
- Cancellation of future contributions.
- Payment failures and recovery.
- Guest and account-based management.
- Web and native mobile experiences.

It defines the expected user experience without assuming that every recurring payment capability is already supported by CamPay or the existing backend.

## 2. Core Product Decisions

The following product decisions govern the recurring donation experience.

| Decision                    | Product requirement                                                       |
| --------------------------- | ------------------------------------------------------------------------- |
| Recurring donations         | Supported                                                                 |
| Default recurring frequency | Weekly                                                                    |
| Account requirement         | No account required to establish a supported guest recurring contribution |
| Account creation            | Optional                                                                  |
| Recurring modification      | Supported as a product requirement                                        |
| Recurring cancellation      | Supported as a product requirement                                        |
| Cancellation effect         | Immediate for future contributions                                        |
| Guest management            | Secure verification through OTP or time-limited secure link               |
| Payment provider            | CamPay                                                                    |
| Intended payment methods    | MTN Mobile Money, Orange Money, and bank cards                            |
| Product languages           | French and English                                                        |
| Platforms                   | Web and native mobile                                                     |

The availability of automated weekly payment collection, specific payment methods, and recurring authorization mechanisms must be verified before implementation.

## 3. Recurring Donation Experience Definition

### 3.1 What Is a Recurring Contribution?

A recurring contribution is a donor-authorized commitment to contribute a defined amount repeatedly according to an agreed frequency.

For JoyFund, the intended recurring frequency is weekly.

A recurring contribution consists of two distinct concepts:

**Recurring Commitment**

The ongoing agreement describing the donor's intended contribution amount, frequency, associated campaign, and management status.

**Individual Contribution Transaction**

An individual payment attempt or completed payment associated with a recurring commitment.

These concepts must remain separate throughout the interface and underlying business logic.

A recurring commitment may exist even when an individual payment attempt is pending or unsuccessful.

Likewise, a successful payment does not automatically mean that the recurring commitment has been cancelled or completed.

### 3.2 Recurring Commitment Lifecycle

The recurring commitment lifecycle may include:

1. Draft or setup.
2. Authorization pending.
3. Active.
4. Payment pending.
5. Payment issue.
6. Modification pending.
7. Cancellation pending.
8. Cancelled.
9. Completed, where applicable.
10. Suspended or otherwise unavailable, where supported.

These are conceptual experience states. Their exact definitions and backend mappings must be validated.

### 3.3 Recurring Payment Lifecycle

Each individual payment associated with a recurring commitment has its own lifecycle.

Potential states include:

- Scheduled.
- Initiated.
- Processing.
- Pending.
- Successful.
- Failed.
- Cancelled.
- Unknown.

The interface must not confuse the payment lifecycle with the commitment lifecycle.

## 4. Journey Participants

| Participant                       | Responsibility                                                                    |
| --------------------------------- | --------------------------------------------------------------------------------- |
| Guest Donor                       | Establishes or manages a recurring contribution without an account                |
| Account-Based Donor               | Establishes or manages a recurring contribution through an authenticated account  |
| JoyFund Web Application           | Provides the web recurring contribution experience                                |
| JoyFund Native Mobile Application | Provides the mobile recurring contribution experience                             |
| Shared Backend                    | Maintains authoritative commitment and transaction information                    |
| CamPay                            | Processes supported payment operations                                            |
| Notification Services             | Deliver relevant recurring contribution communications through validated channels |

The backend remains authoritative for recurring commitment status, payment status, authorization, and cancellation outcomes.

## 5. Journey Entry Points

A donor may enter the recurring donation journey from:

- A public campaign detail page.
- A campaign donation action.
- An existing recurring contribution.
- A donor account dashboard.
- A recurring contribution management link.
- A secure guest verification link.
- A relevant notification.
- The native mobile application.

A donor must be able to discover recurring contribution options without first creating an account.

## 6. High-Level Journey

The recurring donation journey consists of seven major stages.

| Stage                           | Donor activity                                     | Expected experience                 |
| ------------------------------- | -------------------------------------------------- | ----------------------------------- |
| 1. Discovery                    | Selects recurring support                          | Clear recurring contribution option |
| 2. Configuration                | Chooses amount and reviews weekly terms            | Transparent commitment              |
| 3. Donor information            | Provides necessary information                     | Minimal information collection      |
| 4. Payment authorization        | Selects and authorizes an available payment method | Secure payment setup                |
| 5. Confirmation                 | Receives the commitment and payment outcome        | Accurate confirmation               |
| 6. Ongoing management           | Reviews contributions and commitment status        | Visibility and control              |
| 7. Modification or cancellation | Changes or terminates future contributions         | Explicit and reliable management    |

The journey may differ slightly depending on whether the donor is authenticated or using guest access.

The underlying business rules must remain consistent.

## 7. Stage 1 — Discovering Recurring Contributions

**Donor objective:** Understand that recurring support is available and decide whether to establish an ongoing commitment.

The recurring option may be presented:

- On a campaign detail page.
- Within the donation experience.
- In an existing donor account.
- Through an appropriate recurring contribution invitation.

### Experience Requirements

The interface must:

- Clearly distinguish one-time and recurring contributions.
- Explain that recurring contributions are weekly.
- Avoid presenting recurring contributions as a default or hidden selection.
- Allow the donor to choose freely.
- Make the recurring option understandable without account creation.

The recurring contribution option must not be presented as available if the campaign or payment configuration does not support it.

## 8. Stage 2 — Configuring the Commitment

**Donor objective:** Define the amount and understand the recurring terms.

### 8.1 Contribution Amount

The donor selects:

- An available amount.
- A custom amount, where supported.

The interface must clearly identify the selected amount and currency.

Amount validation must follow authoritative backend rules.

### 8.2 Frequency

The intended frequency is weekly.

The interface must display the frequency explicitly and avoid ambiguous expressions such as "regular support" without a defined schedule.

### 8.3 Commitment Summary

Before proceeding, the donor must be able to review:

- Campaign.
- Contribution amount.
- Currency.
- Weekly frequency.
- Expected renewal behavior, where verified.
- Payment method requirements, where applicable.
- Modification and cancellation information.

### 8.4 Recurring Payment Disclosure

The interface must distinguish between:

**Recurring Commitment**

The donor's intended ongoing commitment.

**Automated Recurring Collection**

A technical capability that automatically initiates future payment collections.

The existence of a recurring commitment does not prove that automated recurring collection is supported.

Until this capability is confirmed, the interface must not promise automatic weekly charging.

If future payments require donor-initiated actions, that behavior must be explained accurately before the donor confirms the commitment.

### 8.5 Confirmation of Terms

The donor must explicitly confirm the recurring nature of the contribution.

The confirmation must not be hidden in general terms or inferred from the selection of a suggested amount.

## 9. Stage 3 — Donor Information

**Donor objective:** Provide the information necessary to establish and manage the recurring contribution.

The application may request:

- Donor name.
- Phone number.
- Email address.
- Information required by the payment provider.
- Other validated operational information.

The final required fields must be established through backend and provider validation.

### Guest Donor

A guest donor must be able to establish a supported recurring commitment without creating an account.

The information collected must be sufficient for the approved secure management mechanism.

### Account-Based Donor

An authenticated donor may reuse existing profile information where appropriate.

The donor must be able to review and correct relevant information before confirming the commitment.

### Privacy Requirements

- Request only necessary information.
- Explain the purpose of additional fields.
- Separate optional marketing consent from transaction-related communication.
- Avoid requiring a password or account creation from guest donors.
- Protect personal information throughout the process.

## 10. Stage 4 — Payment Authorization

**Donor objective:** Select an available payment method and complete the necessary authorization or payment interaction.

### 10.1 Payment Provider

CamPay is the intended provider.

The target payment methods are:

- MTN Mobile Money.
- Orange Money.
- Bank cards.

Actual availability must be validated.

### 10.2 Authorization Requirements

The payment experience must establish whether the selected payment method supports:

- Initial payment.
- Future automated collection.
- Recurring payment authorization.
- Authorization renewal or expiration.
- Payment failure handling.
- Cancellation of future payment instructions.

The donor must be informed of the actual behavior supported by the selected method.

### 10.3 Payment Authorization Versus Initial Contribution

Where a recurring commitment requires an initial payment, the interface must distinguish:

- Establishment of the recurring commitment.
- Authorization of future collections.
- Execution of the initial contribution.

These operations may be related but are not necessarily identical.

The exact sequence depends on the verified provider integration.

### 10.4 Payment Processing

During payment processing, the interface must:

- Communicate the current state.
- Prevent accidental duplicate submissions.
- Preserve the commitment context.
- Provide instructions for external payment approval where necessary.
- Avoid claiming success before authoritative confirmation.

### 10.5 Authorization Outcome

Possible outcomes include:

- Authorization confirmed.
- Authorization pending.
- Authorization failed.
- Payment successful.
- Payment pending.
- Payment failed.
- Outcome unknown.

The interface must distinguish commitment creation from payment success.

A commitment must not be presented as fully active for automated collection unless the required authorization has been confirmed.

## 11. Stage 5 — Recurring Commitment Confirmation

**Donor objective:** Understand whether the recurring commitment has been established and what happens next.

### 11.1 Successful Commitment Creation

The confirmation should display, where available:

- Confirmation message.
- Campaign.
- Contribution amount.
- Currency.
- Weekly frequency.
- Commitment reference.
- Current commitment status.
- Payment authorization status.
- Initial payment status, where applicable.
- Next expected contribution date, where available.
- Management access instructions.

### 11.2 Pending Commitment

If authorization or payment is still pending:

- Communicate the pending state.
- Avoid implying that future automatic collection is fully configured.
- Explain what remains to be confirmed.
- Provide a safe status-checking route.

### 11.3 Failed Commitment Setup

If commitment setup fails:

- Explain that the recurring commitment was not successfully established.
- Distinguish payment failure from authorization failure.
- Provide a suitable recovery option.
- Avoid creating duplicate commitments during retry.

### 11.4 Guest Donor Management Access

A guest donor must receive information about how to securely manage the recurring commitment later.

The proposed access methods are OTP or a time-limited secure link.

The final method must be validated.

### 11.5 Optional Account Creation

After successful setup, JoyFund may invite the donor to create an account.

The invitation must explain the benefits of account-based management without suggesting that registration is required to preserve the commitment.

## 12. Stage 6 — Ongoing Recurring Contribution Management

**Donor objective:** Understand and control the existing recurring commitment.

The recurring management experience must provide an accurate overview of the commitment and its associated payment activity.

### 12.1 Commitment Overview

The donor should be able to review:

- Campaign.
- Amount.
- Currency.
- Frequency.
- Commitment status.
- Payment method, where appropriate.
- Authorization status, where relevant.
- Creation date.
- Next expected contribution date, where available.
- Relevant management actions.

### 12.2 Individual Payment History

Where supported, the donor should be able to distinguish individual payment events.

Potential information includes:

- Contribution date.
- Amount.
- Currency.
- Payment reference.
- Payment status.
- Relevant receipt.

A failed payment must not be represented as a completed contribution.

### 12.3 Commitment and Transaction Separation

The interface must make it clear that:

- One recurring commitment may have multiple payment events.
- A single failed payment does not necessarily mean the commitment has been cancelled.
- A successful payment does not mean the commitment has ended.
- Cancellation of the commitment does not reverse previously completed payments.

## 13. Stage 7 — Modifying a Recurring Commitment

Modification is a confirmed product requirement.

**Donor objective:** Change an existing recurring commitment without unintentionally creating a new one.

### 13.1 Entry Points

A donor may access modification from:

- Donor account recurring contribution details.
- Secure guest recurring management.
- An appropriate recurring contribution management link.

### 13.2 Information Displayed Before Modification

The interface must show:

- Existing commitment.
- Current amount.
- Current frequency.
- Associated campaign.
- Current status.
- Proposed changes.

### 13.3 Supported Modification

The intended product capability includes modifying the recurring commitment.

The exact editable fields must be validated.

Potential changes may include:

- Contribution amount.
- Payment method, where supported.
- Other approved commitment attributes.

Frequency changes must not be assumed because weekly is the established product direction.

### 13.4 Modification Confirmation

Before submission, the donor must be able to review:

- Current commitment terms.
- Proposed terms.
- Effective date or next applicable contribution.
- Any relevant payment authorization implications.

The donor must explicitly confirm the modification.

### 13.5 Modification Outcome

Possible outcomes:

- Modification successful.
- Modification pending.
- Modification failed.

The interface must communicate the authoritative result.

A failed modification must not silently replace the existing commitment with an incomplete or inconsistent state.

### 13.6 Modification Safety

The application must avoid:

- Creating an unintended duplicate commitment.
- Applying a change without confirmation.
- Displaying uncommitted values as authoritative.
- Modifying an already executed transaction.
- Losing the existing commitment if an update fails.

## 14. Cancelling a Recurring Commitment

Cancellation is a confirmed product requirement.

**Donor objective:** Stop future recurring contributions.

### 14.1 Cancellation Access

Cancellation must be available through:

- Authenticated donor management.
- Secure guest recurring management.

The exact interface may differ by platform, but the business behavior must remain consistent.

### 14.2 Cancellation Information

Before confirmation, the interface must clearly identify:

- The recurring commitment.
- Its amount.
- Its frequency.
- The associated campaign.
- The effect of cancellation.

### 14.3 Cancellation Confirmation

The donor must explicitly confirm the cancellation.

The interface should explain that cancellation stops future contributions according to the product decision.

It must not imply that previously completed contributions will be refunded.

### 14.4 Cancellation Outcome

Upon authoritative confirmation:

- The commitment must be displayed as cancelled.
- Future contributions must be stopped immediately according to the product decision.
- The donor must receive clear confirmation.
- The cancellation effective date must be displayed where available.

### 14.5 Cancellation Failure

If cancellation cannot be confirmed:

- The interface must not display the commitment as cancelled.
- The current authoritative state must be preserved.
- The donor must receive a clear explanation.
- An appropriate retry or support path must be available.

### 14.6 Cancellation and Refund Separation

Cancellation and refunds are different operations.

Cancellation prevents future contributions.

A refund concerns a transaction that has already been executed.

The interface must not imply that cancelling a recurring commitment automatically refunds previous payments.

## 15. Payment Failures and Recovery

Recurring payment failures require dedicated handling because they may affect an ongoing donor commitment.

### 15.1 Payment Failure

When an individual recurring payment fails, the donor should be informed of:

- The affected contribution.
- The amount.
- The payment date or expected date.
- The authoritative payment status.
- Any available recovery action.

### 15.2 Payment Failure Versus Commitment Failure

The interface must distinguish:

**Individual Payment Failure**

One payment attempt was unsuccessful.

**Recurring Commitment Status Change**

The ongoing commitment has changed state, for example because of suspension or cancellation.

A failed payment must not automatically be presented as a cancelled commitment unless the backend's authoritative business rules establish that outcome.

### 15.3 Recovery Actions

Depending on validated provider capabilities, recovery may include:

- Retrying a payment.
- Updating an eligible payment method.
- Completing an outstanding authorization.
- Contacting support.
- Reviewing the recurring commitment status.

The system must not promise retries, grace periods, or automatic recovery unless these capabilities are confirmed.

### 15.4 Payment Pending

A pending payment must remain visibly distinct from success and failure.

The donor must be able to understand that the transaction outcome has not yet been established.

### 15.5 Unknown Payment Outcome

If the payment result is unknown:

- Do not encourage an immediate duplicate contribution.
- Provide a transaction status-checking mechanism where supported.
- Preserve the original payment reference.
- Communicate that verification is required.

## 16. Guest and Account-Based Recurring Management

JoyFund must provide recurring management capabilities to both guest and authenticated donors, subject to the validated security and backend implementation.

### 16.1 Account-Based Management

Authenticated donors should be able to:

- View their recurring commitments.
- Review commitment details.
- Review individual payment history.
- Modify supported terms.
- Cancel future contributions.
- Access relevant receipts.
- Manage related preferences.

### 16.2 Guest Management

Guest donors must have secure access to their recurring commitment without being forced to create an account.

The intended direction is:

- OTP verification, or
- Time-limited secure access link.

### 16.3 Guest Verification Requirements

The selected mechanism must consider:

- Secure verification.
- Expiration.
- Rate limiting.
- Attempt limits.
- Token revocation.
- Privacy-preserving errors.
- Access scope.
- Recovery when the donor no longer has access to the original contact channel.

### 16.4 Guest Access Scope

Guest verification must grant access only to the relevant commitment and its authorized associated information.

It must not automatically provide access to:

- Other donor transactions.
- Another person's recurring contributions.
- General account functionality.
- Confidential institutional records.
- Beneficiary operational information.

### 16.5 Account Conversion

Guest donors may create an account voluntarily.

If guest commitments can be associated with a new account, the process must use secure ownership verification.

Matching contact information alone must not be treated as sufficient proof of ownership.

## 17. Web and Native Mobile Experience

### 17.1 Web Experience

The web experience should support:

- Recurring contribution setup.
- Detailed commitment summaries.
- Payment authorization and processing.
- Commitment overview.
- Individual payment history.
- Modification.
- Cancellation.
- Secure guest access.

The web interface may provide expanded details and explanatory information.

### 17.2 Native Mobile Experience

The native mobile experience should prioritize:

- Clear weekly contribution setup.
- Focused payment interactions.
- Immediate commitment status visibility.
- Easy access to recurring contribution management.
- Clear modification and cancellation actions.
- Native notifications where supported.

The mobile experience must not hide important recurring terms behind secondary navigation.

### 17.3 Shared Business Rules

Web and mobile must share the same rules for:

- Commitment creation.
- Weekly frequency.
- Amount validation.
- Payment authorization.
- Commitment status.
- Modification.
- Cancellation.
- Guest verification.
- Financial transparency.

## 18. Notifications and Communication

Donors may need notifications about relevant recurring contribution events.

Potential events include:

- Recurring commitment created.
- Authorization confirmed.
- Upcoming contribution, where applicable.
- Individual payment successful.
- Individual payment failed.
- Recurring commitment modified.
- Recurring commitment cancelled.
- Commitment status changed.

Supported notification channels must be validated.

### 18.1 Notification Requirements

All JoyFund-controlled communications must:

- Respect French and English language preferences.
- Communicate accurate commitment and payment states.
- Avoid exposing sensitive information in notification previews.
- Avoid implying payment success without confirmation.
- Distinguish commitment changes from transaction events.

### 18.2 Communication Consent

Transactional communication must be distinguished from optional marketing communication.

The donor's participation in recurring contributions must not automatically imply consent to unrelated promotional messages.

## 19. Localization Requirements

The recurring donation experience must be available in French and English.

Localized content includes:

- Recurring contribution labels.
- Weekly frequency descriptions.
- Commitment summaries.
- Payment authorization instructions.
- Payment status messages.
- Modification explanations.
- Cancellation confirmation.
- Failure and recovery messages.
- Notifications.
- Guest verification messages.

### 19.1 Financial and Date Formatting

The interface must use approved locale-specific formatting for:

- Amounts.
- Currency.
- Dates.
- Times.
- Weekly schedule descriptions.

Formatting must not change authoritative financial or scheduling values.

### 19.2 Timezone Considerations

Weekly scheduling must be defined using an explicit and consistent timezone policy.

The next expected contribution date must come from authoritative scheduling logic rather than frontend assumptions.

The timezone behavior and its presentation must be validated before implementation.

## 20. Trust, Privacy, and Security Requirements

### 20.1 Explicit Commitment Consent

The donor must clearly understand and explicitly confirm the recurring nature of the contribution.

### 20.2 Transparent Terms

Amount, frequency, renewal behavior, and available cancellation mechanisms must be communicated before commitment confirmation.

### 20.3 Secure Access

Recurring contribution details must be protected by appropriate authentication or guest verification.

### 20.4 Financial Integrity

The backend must remain authoritative for:

- Commitment status.
- Payment authorization.
- Individual payment status.
- Modification results.
- Cancellation results.
- Scheduling information.

### 20.5 Immediate Future Cancellation

The product requires cancellation to stop future contributions immediately.

The design must reflect the authoritative result rather than assuming that a submitted request has already succeeded.

### 20.6 Auditability

Changes to recurring commitments must be traceable through appropriate backend records.

The interface should communicate relevant modification and cancellation outcomes.

### 20.7 No Unverified Automation

The product must not communicate automated weekly charging as an available capability until the provider integration and backend scheduling behavior have been verified.

## 21. Journey States and Recovery

| Situation                                   | Expected behavior                                                     |
| ------------------------------------------- | --------------------------------------------------------------------- |
| Recurring option unavailable                | Explain that recurring support is currently unavailable               |
| Invalid amount                              | Allow correction before proceeding                                    |
| Unsupported payment method                  | Present verified alternatives                                         |
| Authorization pending                       | Communicate the unresolved state                                      |
| Authorization failed                        | Explain the failure and recovery options                              |
| Commitment creation failed                  | Do not present a commitment as active                                 |
| Commitment created, initial payment pending | Distinguish commitment state from payment state                       |
| Commitment active                           | Display accurate terms and management options                         |
| Upcoming payment unavailable                | Avoid inventing a schedule                                            |
| Individual payment failed                   | Explain the affected payment without assuming commitment cancellation |
| Payment outcome unknown                     | Provide a safe verification path                                      |
| Modification pending                        | Display the existing terms until the result is confirmed              |
| Modification failed                         | Preserve the existing authoritative commitment                        |
| Cancellation pending                        | Do not yet communicate confirmed cancellation                         |
| Cancellation successful                     | Display cancelled status and future contribution implications         |
| Cancellation failed                         | Preserve the existing status and provide recovery                     |
| Guest OTP expired                           | Provide a secure new verification path                                |
| Guest secure link expired                   | Allow a new link request where supported                              |
| Guest verification failed                   | Provide privacy-preserving recovery                                   |
| Network interruption                        | Preserve safe context and avoid duplicate operations                  |
| Session expired                             | Protect private information and require appropriate reauthentication  |

## 22. Acceptance Criteria

The recurring donation journey is ready for detailed screen design and implementation when the following conditions are satisfied.

### Commitment Setup

- [ ] Recurring contributions are available as a distinct donation type.
- [ ] Weekly frequency is explicit.
- [ ] Contribution amount and currency are clear.
- [ ] Recurring terms are displayed before confirmation.
- [ ] Donors can establish supported guest recurring commitments without creating accounts.
- [ ] Required donor information is minimized.

### Payment and Authorization

- [ ] Available payment methods are verified.
- [ ] Recurring authorization requirements are documented.
- [ ] Automated collection capabilities are verified before being presented as available.
- [ ] Commitment and individual payment states are distinct.
- [ ] Pending and unknown outcomes are handled safely.

### Ongoing Management

- [ ] Donors can review recurring commitment details.
- [ ] Individual payment events are distinguishable from commitments.
- [ ] Supported modifications are clearly defined.
- [ ] Modification requires explicit confirmation.
- [ ] Failed modifications preserve the existing commitment.
- [ ] Cancellation is accessible through authenticated or secure guest management.
- [ ] Cancellation stops future contributions immediately according to the product decision.
- [ ] Cancellation is distinct from refund.

### Guest and Account-Based Access

- [ ] Account creation is not mandatory.
- [ ] Guest recurring management uses an approved secure verification mechanism.
- [ ] Guest access is restricted to authorized commitments.
- [ ] Account-based management respects backend authorization.

### Cross-Platform and Localization

- [ ] Web and native mobile support the intended recurring experience.
- [ ] French and English are available.
- [ ] Notifications and system feedback are localized.
- [ ] Financial and scheduling information is consistent.
- [ ] Accessibility requirements are addressed.

## 23. Open Validation Register

| ID          | Validation item             | Required outcome                                                    |
| ----------- | --------------------------- | ------------------------------------------------------------------- |
| JNY-REC-001 | CamPay recurring capability | Confirm automated recurring collection support                      |
| JNY-REC-002 | Payment method eligibility  | Validate recurring support for each intended payment method         |
| JNY-REC-003 | Recurring authorization     | Confirm authorization mechanism and consent requirements            |
| JNY-REC-004 | Commitment data model       | Validate the authoritative recurring commitment structure           |
| JNY-REC-005 | Payment transaction model   | Confirm how individual payments relate to commitments               |
| JNY-REC-006 | Weekly scheduling           | Define scheduling rules and timezone                                |
| JNY-REC-007 | Initial payment             | Confirm whether commitment creation requires an initial payment     |
| JNY-REC-008 | Authorization expiration    | Define expiration and renewal behavior                              |
| JNY-REC-009 | Modification scope          | Confirm which commitment attributes can be changed                  |
| JNY-REC-010 | Modification effective date | Define when changes apply                                           |
| JNY-REC-011 | Cancellation operation      | Validate backend cancellation behavior                              |
| JNY-REC-012 | Immediate cancellation      | Confirm how future payment instructions are stopped                 |
| JNY-REC-013 | Payment retry rules         | Confirm retry policy and limits                                     |
| JNY-REC-014 | Failed payment consequences | Define whether and when a commitment can be suspended               |
| JNY-REC-015 | Guest verification          | Select OTP or secure-link implementation                            |
| JNY-REC-016 | Guest access recovery       | Define verification recovery and contact-change procedures          |
| JNY-REC-017 | Recurring notifications     | Confirm supported communication channels and triggers               |
| JNY-REC-018 | Receipt handling            | Define receipts for individual recurring payments                   |
| JNY-REC-019 | Refund behavior             | Define refund operations separately from cancellation               |
| JNY-REC-020 | Recurring history           | Confirm available payment and commitment history                    |
| JNY-REC-021 | Multiple commitments        | Confirm whether donors may maintain multiple recurring commitments  |
| JNY-REC-022 | Campaign closure            | Define the effect of campaign closure on active commitments         |
| JNY-REC-023 | Guest-to-account continuity | Validate secure association of existing commitments with an account |

These items must be resolved through backend inspection, provider verification, product decisions, and security review.

## 24. Related Documents

### User Journeys

- `public-access.md`
- `donor-journey.md`
- `guest-donation.md`
- `account-management.md`

### User Flows

- `../user-flows/guest-recurring-donation.md`
- `../user-flows/payment-processing.md`
- `../user-flows/recurring-management.md`
- `../user-flows/payment-failure.md`

### Product Foundations

- `01-product-foundations/product-vision.md`
- `01-product-foundations/experience-principles.md`
- `01-product-foundations/user-personas.md`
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

## 25. Maintenance

This document must be reviewed whenever:

- Recurring contribution requirements change.
- Payment provider capabilities change.
- Weekly scheduling behavior changes.
- Authorization requirements change.
- Modification or cancellation rules change.
- Guest verification mechanisms change.
- Notification behavior changes.
- New recurring management capabilities are introduced.
- Web or mobile experiences evolve.
- Security or financial integrity requirements change.

All significant changes must follow the established design governance and versioning procedures.

---

## Final Statement

Recurring contributions must provide donors with a transparent and controllable way to support campaigns over time.

JoyFund must make the recurring commitment understandable before confirmation and provide reliable access to its status, payment history, modification, and cancellation.

The distinction between recurring commitments and individual transactions must remain clear throughout the experience.

By preserving guest access, financial transparency, secure management, and immediate cancellation of future contributions, JoyFund can support long-term donor engagement without compromising donor autonomy or trust.
