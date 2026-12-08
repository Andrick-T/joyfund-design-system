# Payment Processing — User Flow

**Document ID:** JF-UX-FLOW-004  
**Document Type:** User Flow Specification  
**Product:** JoyFund  
**Scope:** Web Application, Native Mobile Application, and Shared Backend  
**Status:** Proposed  
**Version:** 1.0.0  
**Last Updated:** December 2026

---

## 1. Purpose

This document defines the end-to-end payment processing flow for JoyFund.

It establishes how payment operations are initiated, authorized, processed, verified, communicated, and reconciled across the platform.

The specification applies to both one-time and recurring donations and defines the expected interaction between:

- Donors.
- JoyFund web and native mobile applications.
- JoyFund backend services.
- CamPay payment services.
- Supported mobile money and banking providers.
- Notification and receipt services.

The document focuses on the payment lifecycle rather than the complete donation journey.

Its primary objectives are to ensure that:

- Payment operations are understandable to donors.
- Financial transaction states are communicated accurately.
- Payment confirmation is based on authoritative information.
- Duplicate payment operations are prevented.
- Pending and uncertain transactions are handled safely.
- Web and mobile clients follow consistent payment rules.
- Payment failures provide clear recovery paths.
- Recurring commitments and their individual transactions remain distinct.

## 2. Scope and Boundaries

### 2.1 In Scope

This document covers:

1. Payment initiation.
2. Payment request validation.
3. Transaction creation.
4. Payment method availability.
5. Payment authorization.
6. Provider handoff.
7. Payment processing.
8. Status verification.
9. Success, failure, pending, cancellation, and unknown outcomes.
10. Transaction reconciliation.
11. Duplicate payment protection.
12. Donor-facing status communication.
13. Receipt generation eligibility.
14. Subsequent recurring payment processing.
15. Web and native mobile payment behavior.

### 2.2 Out of Scope

The following are documented separately:

- Guest one-time donation: `guest-one-time-donation.md`.
- Guest recurring donation: `guest-recurring-donation.md`.
- Payment failure and recovery: `payment-failure.md`.
- Recurring commitment management: `recurring-management.md`.
- Refund policies and refund processing.
- CamPay API implementation details.
- Backend database schema and financial ledger design.
- Accounting and institutional financial reporting.
- Payment provider commercial agreements.

## 3. Payment Processing Principles

### 3.1 Backend Authority

The backend is the authoritative source for payment transaction state.

The frontend may initiate operations and display results, but it must never independently declare a transaction successful.

### 3.2 Verified Outcomes

A transaction is successful only when the backend has established the success state through an approved and trusted verification mechanism.

A browser redirect, mobile application callback, or provider interface message is not sufficient on its own.

### 3.3 Transaction Integrity

Every payment operation must be traceable and protected against duplicate execution.

Repeated requests, delayed callbacks, and interrupted network connections must not result in duplicate charges.

### 3.4 Explicit Financial Communication

The interface must distinguish:

- Payment initiation.
- Payment authorization.
- Payment processing.
- Payment pending.
- Payment success.
- Payment failure.
- Payment cancellation.
- Unknown payment outcome.

These states must never be presented as interchangeable.

### 3.5 Consistent Cross-Platform Behavior

Web and native mobile may use different presentation patterns, but both must follow the same backend transaction lifecycle and financial rules.

### 3.6 No Unsupported Payment Promises

CamPay is the intended payment provider.

The target methods are:

- MTN Mobile Money.
- Orange Money.
- Bank cards.

Their actual availability, transaction capabilities, recurring authorization support, and operational limitations must be validated before being presented as supported features.

## 4. Payment Domain Model

Payment processing requires a clear distinction between several related concepts.

### 4.1 Donation

A donation represents the donor's contribution intent associated with a campaign.

It contains or references information such as:

- Donor reference.
- Campaign reference.
- Contribution amount.
- Currency.
- Donation type.
- Creation date.
- Donation lifecycle status.

### 4.2 Payment Transaction

A payment transaction represents an individual financial operation initiated through a payment provider.

It includes:

- Internal transaction identifier.
- Donation reference.
- Provider reference.
- Amount.
- Currency.
- Payment method.
- Transaction status.
- Initiation timestamp.
- Verification information.
- Relevant provider response metadata.

One donation may have more than one payment attempt, but the system must ensure that only valid, independently authorized operations can result in charges.

### 4.3 Payment Attempt

A payment attempt represents an individual attempt to complete a financial transaction.

It must be independently traceable.

A retry must not silently overwrite the history of a previous attempt.

### 4.4 Recurring Commitment

A recurring commitment represents an ongoing donor authorization or agreement to contribute periodically.

It is not itself an individual payment transaction.

### 4.5 Recurring Collection

A recurring collection represents an individual payment operation associated with a recurring commitment.

Each collection must have its own transaction reference and payment lifecycle.

### 4.6 Domain Relationship

The conceptual relationship is:

```mermaid id="k9x6p1"
flowchart TD
    A[Campaign] --> B[Donation]
    B --> C[Payment Attempt]
    C --> D[Payment Transaction]
    D --> E[Payment Provider]

    B --> F[Recurring Commitment]
    F --> G[Recurring Collection]
    G --> H[Payment Transaction]
    H --> E
```

This diagram represents conceptual relationships, not a confirmed database schema.

The actual model must be reconciled with the existing backend implementation.

## 5. Actors and Responsibilities

| Actor                            | Responsibility                                                 |
| -------------------------------- | -------------------------------------------------------------- |
| Donor                            | Initiates and authorizes a payment                             |
| Web application                  | Collects payment input and presents transaction states         |
| Native mobile application        | Handles mobile interaction and provider handoff                |
| JoyFund backend                  | Validates, creates, tracks, and verifies transactions          |
| CamPay                           | Processes supported payment requests                           |
| Mobile money or banking provider | Executes the underlying payment operation                      |
| Notification service             | Communicates verified transaction events                       |
| Reconciliation process           | Resolves inconsistencies between internal and provider records |

The backend must retain responsibility for transaction state and integrity even when payment authorization takes place outside the JoyFund application.

## 6. Payment Entry Conditions

A payment operation may originate from:

- A guest one-time donation.
- An authenticated one-time donation.
- The initial payment associated with a recurring commitment.
- A scheduled recurring collection.
- Another explicitly approved donation workflow.

Before processing begins, the backend must establish that:

- The donation or recurring commitment is valid.
- The campaign is eligible for the operation.
- The amount and currency are valid.
- The payment method is supported for the transaction type.
- The operation has not already been completed.
- The required donor authorization exists.
- The relevant payment configuration is available.

The backend must not trust values supplied exclusively by the frontend.

## 7. Payment Lifecycle Overview

### 7.1 Main Processing Flow

The standard payment lifecycle is:

1. Donor confirms the payment action.
2. Application submits the payment request.
3. Backend validates the operation.
4. Backend creates or identifies the payment attempt.
5. Backend initiates the provider request.
6. Provider returns an initiation response.
7. Donor completes any required authorization.
8. Provider processes the payment.
9. Backend receives provider information or performs status verification.
10. Backend determines the authoritative transaction state.
11. Application retrieves and displays the verified result.
12. Relevant post-payment operations are triggered.

### 7.2 Main Flow Diagram

```mermaid id="z2x6v8"
flowchart TD
    A([Donor confirms payment]) --> B[Submit payment request]
    B --> C[Backend validates request]

    C --> D{Request valid?}
    D -->|No| E[Return validation error]
    D -->|Yes| F[Create or identify payment attempt]

    F --> G[Initiate provider transaction]
    G --> H{Provider initiation response}

    H -->|Rejected| I[Record initiation failure]
    H -->|Accepted| J[Return authorization instructions]
    H -->|Uncertain| K[Reconcile initiation outcome]

    J --> L[Donor completes authorization]
    L --> M[Provider processes payment]

    M --> N[Provider callback or status verification]
    N --> O[Backend validates provider information]
    O --> P{Authoritative payment state}

    P -->|Success| Q[Record verified success]
    P -->|Failure| R[Record verified failure]
    P -->|Pending| S[Record pending state]
    P -->|Unknown| T[Keep outcome unresolved]

    Q --> U[Update donation transaction state]
    U --> V[Trigger eligible confirmation and receipt operations]

    R --> W[Expose failure and recovery options]
    S --> X[Continue status verification]
    T --> Y[Reconciliation and safe recovery]

    X --> N
    Y --> N
```

## 8. Payment Initiation

### 8.1 Donor Action

The donor confirms the payment after reviewing the donation details.

The application submits the required payment information to the backend.

### 8.2 Backend Validation

The backend must validate:

- Donation reference.
- Campaign eligibility.
- Amount.
- Currency.
- Payment method.
- Donation type.
- Donor authorization.
- Relevant transaction limits.
- Existing payment attempts.
- Recurring commitment authorization, where applicable.

If any validation fails, payment initiation must be rejected with an appropriate error.

### 8.3 Transaction Creation

The backend creates a traceable payment attempt.

The transaction context must include enough information to establish:

- Which donation is being processed.
- Which campaign is associated with it.
- Which payment method is selected.
- Which amount and currency apply.
- Whether the operation is one-time or recurring.
- Which provider reference is associated with the operation.

Sensitive payment credentials must not be stored unnecessarily.

### 8.4 Idempotency

Payment initiation must be protected against duplicate requests.

The implementation should use an appropriate idempotency strategy so that:

- Repeated requests with the same logical operation do not create unintended duplicate charges.
- Network retries do not automatically create new financial operations.
- A new payment attempt is distinguishable from a retry of an existing request.
- Idempotency scope and expiration are defined.
- Transaction references remain traceable.

The exact idempotency mechanism must be defined in the backend payment architecture.

## 9. Payment Method Selection and Provider Handoff

### 9.1 Supported Methods

The intended payment methods are:

| Method           | Target support | Validation requirement                                     |
| ---------------- | -------------- | ---------------------------------------------------------- |
| MTN Mobile Money | Yes            | Confirm provider availability and transaction flow         |
| Orange Money     | Yes            | Confirm provider availability and transaction flow         |
| Bank cards       | Yes            | Confirm CamPay card integration and merchant configuration |

These are target product requirements, not confirmation that every method is currently operational.

### 9.2 Dynamic Availability

The application must display only payment methods enabled for the current operation.

Availability may depend on:

- Payment provider configuration.
- Transaction type.
- Currency.
- Campaign or product restrictions.
- Provider service availability.
- Merchant configuration.
- Recurring authorization capability.

A method supported for one-time donations must not automatically be considered supported for recurring collections.

### 9.3 Provider Handoff

Depending on the payment method, the donor may be required to:

- Approve a mobile money request.
- Complete a provider-controlled authorization process.
- Follow a secure redirect.
- Complete a card payment interface.
- Perform another documented provider action.

The application must clearly explain the next action and avoid requesting sensitive credentials directly when the provider should handle them.

## 10. Payment Authorization

Payment authorization and payment success must be treated as distinct concepts.

### 10.1 Authorization Process

The donor completes the required provider-controlled authorization.

The provider may return information indicating:

- Authorization accepted.
- Authorization rejected.
- Authorization pending.
- Authorization cancelled.
- Outcome unavailable.

The exact provider response model must be mapped to JoyFund's internal transaction lifecycle.

### 10.2 Authorization Does Not Guarantee Success

An accepted authorization request does not necessarily mean that the financial transaction has been completed.

The backend must verify the actual payment outcome before presenting the transaction as successful.

### 10.3 Recurring Authorization

Recurring payment authorization is distinct from authorization for a one-time transaction.

The backend must verify that the donor has explicitly authorized the applicable recurring payment arrangement.

The system must not infer future collection permission from a successful one-time payment.

## 11. Payment Processing and Verification

### 11.1 Processing State

Once a payment operation has been accepted for processing, the interface should:

- Display a processing indicator.
- Explain that the payment is being checked.
- Preserve the transaction reference.
- Prevent accidental repeated submission.
- Avoid displaying premature success.
- Continue checking the backend transaction state.

### 11.2 Verification Sources

The backend may use approved mechanisms such as:

- Authenticated provider callbacks.
- Server-to-server transaction status queries.
- Provider reconciliation information.
- Other documented authoritative provider mechanisms.

The implementation must validate the authenticity and integrity of provider information.

### 11.3 Provider Callback Handling

Provider callbacks must be processed safely.

The backend must:

- Verify callback authenticity according to provider documentation.
- Validate transaction references.
- Match the callback to an existing transaction.
- Reject unrelated or malformed events.
- Handle duplicate callbacks idempotently.
- Prevent invalid state transitions.
- Preserve relevant audit information.
- Reconcile conflicting status information.

A callback must not be trusted merely because it reaches a public endpoint.

### 11.4 Status Verification

The application should retrieve payment status from the JoyFund backend.

It must not directly determine the final financial state from untrusted client-side information.

The backend should expose a consistent status representation to web and mobile clients.

## 12. Payment Transaction States

### 12.1 Conceptual State Model

The following states define the intended user-facing payment lifecycle.

| State      | Description                                         | User-facing interpretation         |
| ---------- | --------------------------------------------------- | ---------------------------------- |
| Created    | Transaction record exists                           | Payment preparation has started    |
| Initiated  | Provider request accepted for processing            | Authorization may be required      |
| Processing | Transaction is being handled                        | Payment is being processed         |
| Pending    | Final outcome is not yet available                  | Payment verification is ongoing    |
| Successful | Payment has been authoritatively verified           | Contribution completed             |
| Failed     | Payment has been authoritatively rejected or failed | Contribution not completed         |
| Cancelled  | Payment attempt was cancelled                       | No successful completion confirmed |
| Unknown    | Outcome cannot currently be established             | Payment status is being checked    |

These states are conceptual and must be reconciled with the actual provider and backend status models.

### 12.2 State Communication

The interface must distinguish technical status from donor-facing language.

For example:

- `PENDING` may be displayed as "Your payment is being verified."
- `SUCCESSFUL` may be displayed as "Your donation has been confirmed."
- `FAILED` may be displayed as "Your payment could not be completed."
- `UNKNOWN` may be displayed as "We cannot confirm your payment yet."

The exact wording must be localized in French and English.

### 12.3 State Transition Integrity

The backend must enforce valid state transitions.

Examples:

- A successful transaction must not become failed merely because a delayed duplicate callback reports an outdated state.
- A failed transaction must not become successful without authoritative new evidence.
- An unknown transaction must remain unresolved until verified.
- A completed transaction must not be initiated again simply because the client refreshes.

The exact transition rules must be specified in the backend architecture.

## 13. Successful Payment

### 13.1 Success Conditions

A payment is successful only after the backend has verified the outcome.

### 13.2 Backend Actions

Following verified success, the backend should:

- Record the successful transaction state.
- Associate the transaction with the correct donation.
- Update the relevant donation status.
- Record provider references and verification information.
- Trigger eligible receipt generation.
- Trigger eligible donor notifications.
- Update campaign financial aggregates through the approved accounting model.
- Emit appropriate internal events for downstream processing.

These actions must be safe against duplicate callback processing.

### 13.3 Frontend Behavior

The application should:

- Display a clear success confirmation.
- Show the confirmed amount and currency.
- Identify the associated campaign.
- Provide the transaction reference where appropriate.
- Make the receipt available when generated.
- Explain relevant next actions.

The success interface must use verified backend data.

### 13.4 Recurring Donations

For a recurring contribution:

- A successful individual collection must update the payment history.
- The recurring commitment status must remain separately represented.
- A successful collection must not imply that future collections are guaranteed.
- The next scheduled collection must only be displayed when its date is authoritative and available.

## 14. Pending and Unknown Transactions

### 14.1 Pending State

A payment may remain pending because:

- Provider processing is incomplete.
- Authorization is awaiting confirmation.
- Provider status verification is delayed.
- A callback has not yet been received.
- The provider reports an intermediate state.

The application must explain that the payment result is not yet final.

### 14.2 Unknown State

An unknown state occurs when JoyFund cannot reliably establish the transaction outcome.

Examples include:

- Network interruption after payment initiation.
- Provider response timeout.
- Lost application connection.
- Conflicting provider status information.
- Temporary verification service failure.

### 14.3 Required Behavior

For pending and unknown transactions, the application must:

1. Preserve the transaction reference.
2. Retrieve the current backend status.
3. Communicate the uncertainty honestly.
4. Avoid presenting the transaction as successful.
5. Avoid presenting it as failed without evidence.
6. Prevent unsafe duplicate payment attempts.
7. Provide a status-check or assistance path.
8. Continue reconciliation according to the backend policy.

A donor must not be encouraged to pay again while an earlier transaction may still complete.

### 14.4 Confirmation Screen Unavailable

A payment may succeed even when the application cannot load its confirmation page.

In this case:

- The transaction must remain recorded by the backend.
- The donor must be able to retrieve its status safely.
- A refresh must not create a new payment.
- The application should provide a recovery route to the transaction result.

## 15. Failed and Cancelled Payments

### 15.1 Verified Failure

When the backend confirms failure:

- Record the failure.
- Preserve the transaction history.
- Display an appropriate failure message.
- Explain the reason when reliable information is available.
- Offer safe recovery options.
- Allow a new payment attempt only when permitted by the transaction state and retry rules.

### 15.2 Cancellation

A cancelled payment attempt must be distinguished from:

- A failed payment.
- A successful payment.
- Cancellation of a recurring commitment.

Cancelling an authorization attempt does not cancel the donor's entire recurring commitment unless that operation is explicitly performed and confirmed.

### 15.3 Retry

A new payment attempt must:

- Be explicitly initiated by the donor or authorized system process.
- Be associated with the correct donation.
- Have an independently traceable reference.
- Respect provider retry limitations.
- Avoid duplicating a previous successful payment.
- Follow backend idempotency and reconciliation rules.

Detailed failure recovery is defined in `payment-failure.md`.

## 16. Recurring Payment Processing

Recurring collections require additional lifecycle controls.

### 16.1 Scheduled Collection

A recurring collection is initiated according to the approved recurring commitment and scheduling model.

The backend must verify:

- The commitment is active.
- The scheduled collection is valid.
- The contribution amount is current.
- The payment authorization remains valid.
- The payment method remains eligible.
- The collection has not already been processed.
- The commitment has not been cancelled.

### 16.2 Individual Collection Processing

Each collection follows an individual payment lifecycle.

```mermaid id="k0s9d2"
flowchart TD
    A([Scheduled recurring collection]) --> B[Validate commitment]
    B --> C{Commitment active and eligible?}
    C -->|No| D[Do not initiate collection]
    C -->|Yes| E[Create collection attempt]

    E --> F[Initiate provider collection]
    F --> G[Verify payment outcome]

    G --> H{Transaction status}
    H -->|Success| I[Record successful collection]
    H -->|Failure| J[Record failed collection]
    H -->|Pending| K[Continue verification]
    H -->|Unknown| L[Reconcile transaction]

    K --> G
    L --> G

    I --> M[Update payment history]
    J --> N[Apply approved failure policy]
    M --> O([End])
    N --> O
```

### 16.3 Cancellation Interaction

When a recurring commitment is cancelled:

- Future scheduled collections must be stopped.
- Collections already initiated must be handled according to their transaction state.
- A successful payment must remain recorded.
- An unresolved payment must be reconciled.
- Cancellation must not be represented as a refund.

The cancellation rules must be enforced by the backend, not merely by hiding future payment actions in the interface.

## 17. Reconciliation

### 17.1 Purpose

Reconciliation ensures that JoyFund's internal transaction records remain consistent with the payment provider's authoritative information.

It is particularly important when:

- A provider callback is delayed.
- A payment response is lost.
- A transaction remains pending.
- A network interruption occurs.
- Provider and internal records disagree.
- A payment is successful but the donor did not receive confirmation.

### 17.2 Reconciliation Process

The conceptual process is:

1. Identify transactions requiring verification.
2. Retrieve authoritative provider information.
3. Match provider references with internal transaction records.
4. Validate amount, currency, and transaction identity.
5. Evaluate the current transaction state.
6. Apply a permitted state transition.
7. Record the reconciliation result.
8. Trigger eligible downstream operations.
9. Preserve audit information.

### 17.3 Reconciliation Principles

- Never fabricate a successful transaction.
- Never discard an unresolved payment attempt without an approved policy.
- Never overwrite transaction history without traceability.
- Do not process duplicate provider events as separate payments.
- Do not assume that a timeout means failure.
- Do not use frontend status as a reconciliation source.

The reconciliation schedule, operational ownership, and escalation policy must be defined in the backend and financial operations architecture.

## 18. Receipts and Notifications

### 18.1 Receipt Eligibility

A receipt may be generated only for a transaction that meets the approved receipt-generation conditions.

A pending, unknown, or failed payment must not produce a receipt that falsely represents a completed contribution.

### 18.2 Receipt Availability

Receipts should be accessible without requiring a donor account.

Potential access channels include:

- Confirmation screen.
- Secure receipt link.
- Email delivery where supported.

Receipt generation and delivery are separate operations. A successful payment must remain successful even if receipt delivery fails.

### 18.3 Notifications

Potential transaction notifications include:

- Payment initiation confirmation where useful.
- Successful payment.
- Failed payment.
- Pending or unresolved payment requiring attention.
- Recurring collection result.
- Receipt availability.
- Relevant service interruption.

Notifications must:

- Reflect verified transaction states.
- Use the donor's selected language where possible.
- Avoid exposing sensitive payment credentials.
- Avoid communicating unverified success.
- Avoid sending duplicate success notifications for duplicate provider callbacks.

## 19. Web and Native Mobile Behavior

### 19.1 Web Application

The web application must support:

- Payment initiation through the backend.
- Provider redirects or embedded payment interfaces where supported.
- Return from external authorization.
- Server-side status verification.
- Processing and pending states.
- Safe browser refresh behavior.
- Recovery after browser closure.
- Receipt access without authentication where securely supported.

Browser redirects must not be treated as authoritative proof of payment.

### 19.2 Native Mobile Application

The native mobile application must support:

- Payment initiation through the shared backend.
- Mobile payment authorization handoffs.
- Application backgrounding and resumption.
- Return from external payment applications.
- Deep-link handling where required.
- Status verification after returning.
- Connectivity interruption recovery.
- Safe transaction status retrieval.

Returning to JoyFund from another application must not automatically result in a successful payment screen.

### 19.3 Shared Backend Contract

Both clients must consume a consistent payment status contract.

The backend must define:

- Transaction identifiers.
- Provider references.
- Supported payment methods.
- Transaction state vocabulary.
- Permitted state transitions.
- Verification behavior.
- Retry eligibility.
- Error classification.
- Receipt eligibility.

The exact API contract belongs in the implementation architecture.

## 20. Localization Requirements

Payment processing must support French and English throughout the donor experience.

All JoyFund-controlled messages must be localized, including:

- Payment method labels.
- Authorization instructions.
- Processing messages.
- Pending state descriptions.
- Success confirmations.
- Failure messages.
- Cancellation messages.
- Unknown outcome messages.
- Retry guidance.
- Receipt information.
- Notifications.

Financial amounts and currencies must be formatted according to the selected locale without changing their underlying values.

Provider-controlled interfaces must be evaluated separately for language support.

## 21. Accessibility Requirements

The payment experience must:

- Clearly communicate transaction state.
- Provide accessible status announcements.
- Support screen readers.
- Maintain visible focus states.
- Avoid color-only status communication.
- Provide understandable payment instructions.
- Prevent inaccessible time-sensitive interactions.
- Preserve important transaction references in an accessible format.
- Offer readable error and recovery messages.
- Support keyboard navigation on web.
- Use suitable touch targets on mobile.

Payment success and failure must be communicated through text and appropriate semantic indicators, not color alone.

## 22. Security and Privacy Requirements

Payment processing must comply with the platform's security and privacy principles.

Requirements include:

- Backend-enforced transaction validation.
- Authenticated and authorized provider communication.
- Secure callback verification.
- Unique transaction references.
- Idempotent payment operations.
- Secure provider handoff.
- No unnecessary storage of sensitive payment credentials.
- Protection against duplicate charges.
- Protection against transaction reference manipulation.
- Secure status retrieval.
- Appropriate access control for transaction history.
- Protection of donor personal information.
- Auditability of important payment operations.
- Appropriate retention of financial records.
- No sensitive payment information in URLs or analytics events.

The implementation must be reviewed against the applicable payment provider requirements and security standards.

## 23. Edge Cases and Recovery Scenarios

The following scenarios must be covered by implementation and QA:

1. Donor submits the same payment request repeatedly.
2. Backend receives a request after a client timeout.
3. Provider accepts initiation but the response is lost.
4. Donor does not complete authorization.
5. Donor cancels authorization.
6. Payment succeeds but the provider callback is delayed.
7. Payment fails but the donor interface still displays processing.
8. Provider sends duplicate callbacks.
9. Provider sends callbacks in an unexpected order.
10. Callback authenticity verification fails.
11. Provider status cannot be retrieved.
12. Payment remains pending for an extended period.
13. Backend and provider report conflicting transaction states.
14. Donor loses connectivity after authorizing payment.
15. Browser or mobile application closes during processing.
16. Confirmation page fails to load after success.
17. Receipt generation fails after successful payment.
18. Notification delivery fails.
19. Campaign becomes unavailable during payment preparation.
20. Payment method becomes unavailable.
21. Payment amount or currency no longer matches the transaction configuration.
22. A recurring commitment is cancelled while a collection is processing.
23. A recurring collection is initiated more than once.
24. A recurring authorization becomes invalid.
25. A donor attempts another payment while the previous transaction is unresolved.

Every scenario must preserve transaction traceability and avoid misleading financial communication.

## 24. Acceptance Criteria

Payment processing is ready for implementation acceptance when:

- [ ] All payment operations are initiated through the backend.
- [ ] Amount, currency, campaign, and payment method are validated.
- [ ] Each payment attempt is independently traceable.
- [ ] Payment initiation is protected against duplicate requests.
- [ ] Provider callbacks are authenticated and validated.
- [ ] Payment success is based on authoritative verification.
- [ ] Authorization and transaction success are distinct.
- [ ] Pending and unknown outcomes are represented accurately.
- [ ] Failed and cancelled transactions are distinguishable.
- [ ] Safe retry rules are enforced.
- [ ] Duplicate provider callbacks are handled idempotently.
- [ ] Reconciliation is defined for unresolved transactions.
- [ ] One-time and recurring payment processing use consistent lifecycle principles.
- [ ] Recurring commitments remain distinct from individual payment transactions.
- [ ] Receipts are generated only under approved conditions.
- [ ] Receipt delivery failure does not alter payment success.
- [ ] Web and native mobile consume consistent transaction states.
- [ ] French and English are supported.
- [ ] Accessibility requirements are met.
- [ ] Sensitive payment information is protected.
- [ ] Transaction edge cases have been tested.

## 25. Open Validation Register

| ID              | Validation item                                               | Priority |
| --------------- | ------------------------------------------------------------- | -------- |
| JF-FLOW-PAY-001 | Validate the existing donation and transaction data model     | Critical |
| JF-FLOW-PAY-002 | Confirm CamPay integration architecture                       | Critical |
| JF-FLOW-PAY-003 | Confirm supported payment methods and merchant configuration  | Critical |
| JF-FLOW-PAY-004 | Validate MTN Mobile Money transaction flow                    | Critical |
| JF-FLOW-PAY-005 | Validate Orange Money transaction flow                        | Critical |
| JF-FLOW-PAY-006 | Confirm bank card integration and support                     | High     |
| JF-FLOW-PAY-007 | Confirm supported currencies                                  | Critical |
| JF-FLOW-PAY-008 | Define transaction identifier and provider reference strategy | Critical |
| JF-FLOW-PAY-009 | Define idempotency strategy                                   | Critical |
| JF-FLOW-PAY-010 | Validate provider callback authentication                     | Critical |
| JF-FLOW-PAY-011 | Confirm transaction status query capabilities                 | Critical |
| JF-FLOW-PAY-012 | Define authoritative payment success conditions               | Critical |
| JF-FLOW-PAY-013 | Map provider statuses to JoyFund transaction states           | Critical |
| JF-FLOW-PAY-014 | Define permitted transaction state transitions                | Critical |
| JF-FLOW-PAY-015 | Define timeout and unresolved transaction handling            | Critical |
| JF-FLOW-PAY-016 | Define reconciliation frequency and ownership                 | High     |
| JF-FLOW-PAY-017 | Validate retry and duplicate charge prevention                | Critical |
| JF-FLOW-PAY-018 | Confirm recurring authorization capabilities                  | Critical |
| JF-FLOW-PAY-019 | Validate automated recurring collection support               | Critical |
| JF-FLOW-PAY-020 | Define cancellation behavior for in-flight payments           | Critical |
| JF-FLOW-PAY-021 | Confirm receipt generation conditions                         | High     |
| JF-FLOW-PAY-022 | Validate secure receipt delivery and retrieval                | High     |
| JF-FLOW-PAY-023 | Confirm transaction notification channels                     | Medium   |
| JF-FLOW-PAY-024 | Define payment audit and financial traceability requirements  | High     |
| JF-FLOW-PAY-025 | Validate web provider handoff and return behavior             | High     |
| JF-FLOW-PAY-026 | Validate native mobile provider handoff and return behavior   | High     |
| JF-FLOW-PAY-027 | Confirm provider error classification and user-facing mapping | High     |
| JF-FLOW-PAY-028 | Validate payment data retention requirements                  | High     |

## 26. Related Documentation

This document must be read alongside:

- `01-product-foundations/product-vision.md`
- `01-product-foundations/ux-vision.md`
- `01-product-foundations/user-roles-and-permissions.md`
- `01-product-foundations/platform-strategy.md`
- `01-product-foundations/localization-strategy.md`
- `02-information-architecture/application-architecture.md`
- `02-information-architecture/content-architecture.md`
- `02-information-architecture/screen-inventory.md`
- `03-user-experience/user-journeys/donor-journey.md`
- `03-user-experience/user-journeys/guest-donation.md`
- `03-user-experience/user-journeys/recurring-donation.md`
- `03-user-experience/user-flows/guest-one-time-donation.md`
- `03-user-experience/user-flows/guest-recurring-donation.md`
- `03-user-experience/user-flows/payment-failure.md`
- `03-user-experience/user-flows/recurring-management.md`
- `03-user-experience/interaction-patterns/feedback-and-confirmation.md`
- `03-user-experience/interaction-patterns/loading-and-empty-states.md`
- `03-user-experience/interaction-patterns/error-recovery.md`
- `11-security-and-trust/payment-experience.md`
- `11-security-and-trust/privacy-by-design.md`
- `11-security-and-trust/guest-access.md`
- `13-quality-assurance/acceptance-criteria.md`

## 27. Maintenance

This document must be reviewed whenever changes affect:

- Payment provider integration.
- Supported payment methods.
- Payment authorization.
- Transaction state definitions.
- Payment verification.
- Idempotency and duplicate prevention.
- Reconciliation.
- Recurring payment processing.
- Receipt generation.
- Notification behavior.
- Web and native mobile payment handoff.
- Security, privacy, or financial compliance requirements.

All changes must follow the governance and versioning rules defined in `00-governance/`.

---

**End of Document**

**Document Status:** Proposed  
**Document Version:** 1.0.0  
**Next Review:** Following validation of the CamPay integration, transaction data model, provider callback mechanisms, payment status mapping, idempotency, and reconciliation strategy.
