# Recurring Management — User Flow

**Document:** `03-user-experience/user-flows/recurring-management.md`  
**Product:** JoyFund  
**Domain:** User Experience / User Flows  
**Status:** Proposed  
**Version:** 1.0.0  
**Last Updated:** December 2026

---

## 1. Purpose

This document defines the user flows for managing an existing recurring donation commitment on JoyFund.

It describes how donors can access, review, modify, secure, and cancel recurring commitments after their initial creation.

The scope includes both:

- Authenticated donors managing recurring commitments through their JoyFund account.
- Guest donors managing recurring commitments without creating an account, using a secure verification mechanism.

The objective is to make recurring donation management transparent, accessible, secure, and predictable while preserving donor control over future financial commitments.

This document focuses on the management lifecycle of an existing recurring commitment. It does not redefine the initial recurring donation setup or the generic payment processing lifecycle.

### 1.1 Relationship with Other Documents

| Document                      | Responsibility                                                         |
| ----------------------------- | ---------------------------------------------------------------------- |
| `guest-recurring-donation.md` | Initial creation of a guest recurring donation                         |
| `recurring-donation.md`       | Overall recurring donation experience and product requirements         |
| `payment-processing.md`       | Payment initiation, processing, verification, and transaction outcomes |
| `account-management.md`       | Donor account access and account-level management                      |
| `recurring-management.md`     | Management of an existing recurring commitment                         |

---

## 2. Flow Objectives

The recurring management experience must allow donors to:

1. Access an existing recurring commitment.
2. Verify its current status and configuration.
3. Review previous and upcoming payment activity when available.
4. Modify supported commitment attributes.
5. Replace a payment method when supported.
6. Cancel future recurring collections.
7. Understand the consequences of every management action.
8. Recover safely from verification, connectivity, and payment-status issues.

The experience must never make a donor uncertain about whether a change or cancellation has actually been applied.

---

## 3. Core Domain Distinction

JoyFund must distinguish between a recurring commitment and the individual payment transactions associated with it.

### 3.1 Recurring Commitment

A recurring commitment represents the donor's ongoing authorization or agreement to contribute according to an established schedule.

It contains conceptual attributes such as:

- Commitment identifier.
- Donor reference.
- Campaign reference.
- Contribution amount.
- Currency.
- Frequency.
- Payment method reference.
- Current commitment status.
- Next scheduled collection, if applicable.
- Creation date.
- Last modification date.
- Cancellation date, if applicable.

### 3.2 Individual Payment Transactions

Each collection attempt is an independent financial operation associated with the recurring commitment.

A transaction may be:

- Created.
- Initiated.
- Processing.
- Pending.
- Successful.
- Failed.
- Cancelled.
- Unknown.

The status of one transaction must not automatically be interpreted as the status of the entire recurring commitment.

For example:

- A failed collection does not necessarily mean the commitment has been cancelled.
- A successful collection does not mean the commitment is permanently active.
- Cancelling a commitment does not automatically reverse a transaction that has already succeeded.
- A pending transaction must not be represented as a confirmed payment.

### 3.3 Conceptual Lifecycle

```mermaid
stateDiagram-v2
    [*] --> Active
    Active --> ModificationPending: Modification requested
    ModificationPending --> Active: Modification confirmed
    ModificationPending --> Active: Modification rejected
    Active --> PaymentIssue: Collection failure
    PaymentIssue --> Active: Collection recovered
    PaymentIssue --> PaymentIssue: Further failure
    Active --> CancellationPending: Cancellation requested
    PaymentIssue --> CancellationPending: Cancellation requested
    CancellationPending --> Cancelled: Cancellation confirmed
    Cancelled --> [*]
```

The diagram describes the intended user-facing lifecycle. Actual backend statuses and transitions must be validated.

---

## 4. Actors and Entry Conditions

### 4.1 Actors

| Actor                | Responsibility                                                           |
| -------------------- | ------------------------------------------------------------------------ |
| Authenticated Donor  | Manages recurring commitments through an authenticated account           |
| Guest Donor          | Manages a commitment without a JoyFund account                           |
| JoyFund Frontend     | Presents management options and captures user decisions                  |
| JoyFund Backend      | Validates permissions and applies supported changes                      |
| Payment Provider     | Supports payment-method and recurring-payment operations where available |
| Notification Service | Communicates confirmed changes and relevant payment events               |

### 4.2 Entry Points

Authenticated donors may access recurring management through:

- Donor dashboard.
- Recurring contributions section.
- Donation history.
- Individual donation or commitment details.

Guest donors may access recurring management through:

- A secure management link.
- A management link included in an appropriate transactional communication.
- A manually initiated recovery or verification process.

Guest access must not depend on a conventional account registration process.

### 4.3 Preconditions

Before management begins:

- The recurring commitment must exist.
- The donor must have the required access rights.
- The commitment must be identifiable by the backend.
- Any required guest verification must be completed.
- The frontend must retrieve the current commitment state from the backend.

The frontend must not rely on stale local data to authorize or confirm a management operation.

---

## 5. Authenticated Donor Management Flow

### 5.1 Entry and Commitment Discovery

The donor opens the recurring contributions section from their account.

The system retrieves the donor's recurring commitments and displays an appropriate list.

Each item should provide enough information to distinguish commitments without exposing unnecessary personal or financial information.

Recommended information:

- Campaign name.
- Contribution amount and currency.
- Frequency.
- Current status.
- Next scheduled collection, when available.
- Last successful collection, when available.

The donor selects a commitment to access its details.

```mermaid
flowchart TD
    A[Donor Dashboard] --> B[Recurring Contributions]
    B --> C[Retrieve Commitments]
    C --> D{Commitments Available?}
    D -->|Yes| E[Display Commitment List]
    D -->|No| F[Display Empty State]
    E --> G[Select Commitment]
    G --> H[Retrieve Current Commitment Details]
    H --> I[Commitment Details]
```

### 5.2 Commitment Details

The detail view should present:

**Commitment information**

- Campaign.
- Contribution amount.
- Frequency.
- Current status.
- Payment method description, where safe and supported.
- Creation date.
- Next scheduled collection, if applicable.

**Payment activity**

- Previous successful collections.
- Failed collection attempts.
- Pending transactions.
- Relevant transaction dates.
- Receipt access where available.

**Management actions**

- Modify commitment.
- Update payment method, if supported.
- Cancel commitment.

Only actions supported by the backend and payment provider should be displayed.

The interface must clearly distinguish unavailable actions from actions temporarily unavailable due to a system or provider issue.

---

## 6. Guest Donor Management Flow

Guest recurring management requires stronger access verification because the donor does not have an authenticated JoyFund account.

### 6.1 Access Request

The guest opens a secure recurring management link or initiates a recovery request.

The frontend must avoid revealing whether a particular email address, phone number, or commitment exists before verification.

The backend determines whether the supplied information can be used to initiate a secure verification process.

### 6.2 Verification

The proposed verification mechanisms are:

- One-time password (OTP).
- Time-limited secure management link.

The final mechanism must be validated against the backend and security architecture.

A verification flow may involve:

1. Opening the management entry point.
2. Providing the required identifying information, if necessary.
3. Receiving a verification challenge.
4. Entering the OTP or opening the secure link.
5. Backend verification.
6. Issuing a short-lived, appropriately scoped management session.
7. Retrieving the authorized recurring commitment.

```mermaid
flowchart TD
    A[Open Guest Management Link] --> B[Request Verification]
    B --> C[Backend Validates Request]
    C --> D[Send OTP or Secure Link]
    D --> E[Donor Completes Verification]
    E --> F{Verification Valid?}
    F -->|Yes| G[Create Scoped Management Session]
    G --> H[Retrieve Authorized Commitment]
    H --> I[Display Commitment Details]
    F -->|No| J[Display Verification Error]
    J --> K{Retry Allowed?}
    K -->|Yes| E
    K -->|No| L[Temporarily Restrict Further Attempts]
```

### 6.3 Guest Session Requirements

The guest management session should:

- Be limited to the relevant recurring commitment or authorized donor scope.
- Have a defined expiration period.
- Require renewed verification after expiration.
- Avoid granting access to unrelated donor information.
- Be revocable where the security architecture supports it.
- Avoid placing sensitive information in URLs.
- Avoid storing reusable verification secrets in insecure client storage.

The interface must clearly communicate when a session expires and provide a safe way to restart verification.

### 6.4 Guest Management Entry Restrictions

A guest donor must not be able to:

- View another donor's commitment.
- Modify another donor's contribution.
- Replace another donor's payment method.
- Cancel a commitment without the required verification.
- Access private transaction information outside the authorized scope.

Guest access must be validated by the backend on every protected operation, not merely by hiding frontend controls.

---

## 7. Commitment Review Flow

Once access has been established, both authenticated and verified guest donors follow the same conceptual commitment review flow.

```mermaid
flowchart TD
    A[Commitment Details] --> B[Review Contribution Configuration]
    B --> C[Review Commitment Status]
    C --> D[Review Payment Activity]
    D --> E{Management Action}
    E -->|Modify| F[Modification Flow]
    E -->|Payment Method| G[Payment Method Flow]
    E -->|Cancel| H[Cancellation Flow]
    E -->|No Change| I[Return to Commitment Details]
```

The interface should make the distinction between commitment information and individual payment history visually and semantically clear.

The donor must be able to identify:

- What they agreed to contribute.
- Whether the commitment is currently active.
- Whether a payment is pending or has failed.
- Whether a future collection is expected.
- Whether a management operation has been confirmed.

---

## 8. Modification Flow

### 8.1 Modification Scope

The product intends to allow donors to modify an existing recurring commitment.

However, the actual modification scope depends on backend capabilities, payment-provider support, authorization rules, and the recurring payment model.

Potentially modifiable attributes include:

| Attribute            | Proposed Treatment                                     |
| -------------------- | ------------------------------------------------------ |
| Contribution amount  | Allow if supported                                     |
| Payment method       | Allow if supported                                     |
| Frequency            | Allow only if supported by product and provider        |
| Collection schedule  | Allow only if supported                                |
| Campaign association | Do not assume this can be changed                      |
| Donor identity       | Manage through appropriate donor information workflows |

The weekly frequency remains the initial product direction. Alternative frequencies must not be presented unless formally supported.

### 8.2 Modification Entry

The donor selects **Modify commitment**.

The system retrieves the current configuration and displays only supported editable fields.

The donor must be able to distinguish:

- Current value.
- Proposed new value.
- Effective date or next applicable collection.
- Any payment authorization requirement.
- Any other relevant consequence.

### 8.3 Modification Confirmation

Before submission, the donor reviews a summary of the changes.

For example:

- Current contribution: 2,000 XAF weekly.
- New contribution: 3,000 XAF weekly.
- Effective date: Next eligible collection, subject to backend confirmation.

The interface must not invent an effective date. It must use the date returned or confirmed by the backend.

The donor explicitly confirms the change.

### 8.4 Backend Processing

After confirmation:

1. The frontend submits the modification request.
2. The backend verifies access and commitment status.
3. The backend validates the requested values.
4. The backend checks provider or payment authorization requirements.
5. Any required reauthorization is completed.
6. The backend applies the change.
7. The frontend retrieves the authoritative updated state.

If reauthorization is required, the donor must be informed before completing the operation.

A modification must not be represented as successful merely because the frontend request was submitted.

### 8.5 Modification Flow Diagram

```mermaid
flowchart TD
    A[Commitment Details] --> B[Select Modify]
    B --> C[Retrieve Supported Editable Fields]
    C --> D[Enter New Values]
    D --> E[Validate Proposed Changes]
    E --> F[Display Change Summary]
    F --> G{Donor Confirms?}
    G -->|No| H[Discard Changes]
    G -->|Yes| I[Submit Modification]
    I --> J[Backend Validation]
    J --> K{Reauthorization Required?}
    K -->|Yes| L[Complete Reauthorization]
    L --> M{Authorization Successful?}
    M -->|No| N[Display Authorization Failure]
    M -->|Yes| O[Apply Modification]
    K -->|No| O
    O --> P{Modification Confirmed?}
    P -->|Yes| Q[Refresh Commitment Details]
    P -->|No| R[Display Failure and Preserve Existing State]
```

### 8.6 Modification Failure

If the modification fails:

- The existing commitment must remain accurately represented.
- The frontend must not display the proposed values as active.
- The donor must receive an understandable explanation.
- The donor must be able to retry when appropriate.
- Any pending authorization or provider operation must be resolved before another potentially conflicting request is initiated.

The interface must distinguish a rejected modification from an operation whose outcome is unknown.

---

## 9. Payment Method Replacement Flow

Payment method replacement is conditional on provider and backend support.

### 9.1 Entry

The donor selects **Update payment method**.

The system checks whether the current commitment supports payment method replacement.

If the capability is unavailable, the interface must explain that the action cannot currently be completed rather than presenting a misleading form.

### 9.2 Replacement Process

When supported:

1. Retrieve the available payment methods.
2. Display only methods supported for the commitment.
3. Allow the donor to select a replacement method.
4. Explain any required authorization.
5. Request explicit confirmation.
6. Submit the replacement request.
7. Complete provider authorization if required.
8. Retrieve the updated commitment.
9. Display the confirmed payment method status.

The interface must never display full card numbers, mobile money credentials, PINs, or other sensitive payment authentication data.

### 9.3 Replacement Failure

If replacement fails:

- Preserve the previously valid payment method where the provider and backend confirm it remains valid.
- Clearly communicate the outcome.
- Avoid suggesting that the new method is active when it is not.
- Allow safe recovery without creating duplicate payment instructions.

The exact behavior when a provider invalidates the previous method during replacement must be validated.

---

## 10. Cancellation Flow

### 10.1 Cancellation Principle

A donor must be able to cancel an active recurring commitment through a clear and accessible process.

The confirmed product requirement is:

**Cancellation takes effect immediately for future recurring collections.**

Cancellation must not be hidden behind unnecessary support requests or account creation requirements.

### 10.2 Cancellation Entry

The donor selects **Cancel commitment** from the commitment details.

The interface displays a confirmation screen or dialog that explains:

- Which recurring commitment will be cancelled.
- The contribution amount and frequency.
- That future recurring collections will stop once cancellation is confirmed.
- That a transaction already successfully processed is not automatically refunded.
- That an already initiated or pending transaction may require separate status resolution.

The donor must be able to review the consequences before confirming.

### 10.3 Cancellation Confirmation

The donor explicitly confirms cancellation.

The frontend submits the request to the backend.

The backend must:

1. Verify donor authorization.
2. Verify that the commitment can be cancelled.
3. Apply the cancellation.
4. Prevent future scheduled collections from being initiated.
5. Resolve or track any in-flight operations according to the supported payment model.
6. Return the authoritative commitment status.

### 10.4 Cancellation Flow Diagram

```mermaid
flowchart TD
    A[Commitment Details] --> B[Select Cancel Commitment]
    B --> C[Display Cancellation Consequences]
    C --> D{Donor Confirms?}
    D -->|No| E[Return to Commitment Details]
    D -->|Yes| F[Submit Cancellation Request]
    F --> G[Backend Authorization and Validation]
    G --> H{Cancellation Accepted?}
    H -->|No| I[Display Cancellation Failure]
    H -->|Yes| J[Stop Future Collections]
    J --> K[Resolve In-Flight Operations]
    K --> L[Retrieve Final Commitment State]
    L --> M[Display Cancellation Confirmation]
```

### 10.5 Cancellation Confirmation

After the backend confirms cancellation, the interface must communicate:

- That the commitment has been cancelled.
- The effective cancellation status.
- That future scheduled collections have been stopped.
- Whether any transaction remains pending or unresolved.
- How the donor can access the cancellation record or confirmation.

A cancelled commitment must no longer appear as an active recurring commitment.

It may remain visible in the donor's history with a clearly labelled cancelled status.

### 10.6 Cancellation and Refund Distinction

Cancellation and refund are separate operations.

Cancellation stops future recurring collections. It does not automatically reverse a successful historical transaction.

If the donor wants to dispute or request a refund for a previous transaction, that request must follow the applicable support and refund policy.

The interface must not promise refunds unless an authorized refund process confirms eligibility and completion.

### 10.7 Cancellation During an In-Flight Payment

A cancellation request may occur while a collection is already:

- Initiated.
- Processing.
- Pending.
- Unknown.

The system must not assume that cancelling the commitment also cancels an in-flight transaction.

The donor should receive an explicit status explaining:

- Whether future collections are stopped.
- Whether an existing transaction remains under verification.
- Whether any further action is required.

The backend must prevent future collections while safely reconciling any existing operation.

---

## 11. Payment Failure and Commitment Management

A recurring payment failure does not automatically mean the recurring commitment has been cancelled.

The management experience must distinguish payment-level failures from commitment-level restrictions or suspension.

### 11.1 Payment Issue Presentation

Where a collection fails, the donor may see:

- The failed transaction.
- The date of the attempt.
- The amount and currency.
- A clear explanation, when available.
- The current recurring commitment status.
- Any supported recovery action.

The interface must avoid exposing provider-specific technical error messages that are not useful to donors.

### 11.2 Recovery Actions

Depending on backend and provider capabilities, recovery may include:

- Retry payment.
- Update payment method.
- Complete a required authorization.
- Contact support.
- Review the commitment status.

Retry behavior must follow backend rules. The frontend must not independently initiate duplicate collections.

### 11.3 Failure Lifecycle

```mermaid
flowchart TD
    A[Collection Failure] --> B[Backend Updates Transaction]
    B --> C[Retrieve Commitment Status]
    C --> D{Commitment Still Manageable?}
    D -->|Yes| E[Display Payment Issue]
    E --> F{Recovery Available?}
    F -->|Retry| G[Request Authorized Retry]
    F -->|Update Method| H[Payment Method Flow]
    F -->|No Action| I[Display Current Status]
    G --> J[Payment Processing Flow]
    H --> I
    D -->|No| K[Display Restricted or Ended Status]
```

The exact retry policy, maximum attempts, intervals, and automatic suspension rules are open product and backend decisions.

---

## 12. Transaction History and Commitment History

The management interface should maintain a clear distinction between:

**Commitment history**

- Creation.
- Modifications.
- Payment method changes.
- Cancellation.
- Other authorized lifecycle events.

**Payment transaction history**

- Individual collection attempts.
- Payment outcomes.
- Amounts and dates.
- Receipts.
- Pending or unresolved operations.

The donor should not have to infer commitment changes from payment history alone.

Where supported, the interface should make the relevant event chronology understandable and consistent.

---

## 13. Confirmation and Notifications

Management actions should produce feedback appropriate to their actual backend outcome.

### 13.1 Modification Notifications

Where transactional notifications are supported, the donor may receive confirmation of:

- Updated contribution amount.
- Updated payment method.
- Effective date.
- Any required next step.

### 13.2 Cancellation Notifications

A cancellation confirmation may include:

- Commitment reference.
- Campaign name.
- Previous contribution amount and frequency.
- Cancellation confirmation.
- Effective cancellation status.
- Relevant pending transaction information.

### 13.3 Payment Issue Notifications

Payment failure notifications should explain the issue without disclosing sensitive payment credentials or beneficiary information.

### 13.4 Notification Requirements

All JoyFund-controlled notifications must support French and English.

The communication language should follow the donor's applicable language preference or the established transactional communication policy.

Email, SMS, push, and other channels must be validated against the actual notification infrastructure.

---

## 14. Platform-Specific Experience

### 14.1 Web Application

The web experience should support:

- A recurring commitment overview.
- Detailed commitment information.
- Transaction history.
- Modification forms and confirmation summaries.
- Payment method replacement when supported.
- Cancellation confirmation.
- Guest verification and secure management sessions.

The layout may use a wider information hierarchy to display commitment details and payment activity together without obscuring their distinct meanings.

### 14.2 Native Mobile Application

The mobile experience should prioritize:

- Quick access to active commitments.
- Clear status and next collection information.
- Readable transaction history.
- Short, focused management tasks.
- Native keyboard and input behavior.
- Secure verification.
- Clear confirmation of financial changes.

The mobile interface must not be a compressed copy of the web layout.

### 14.3 Cross-Platform Continuity

A donor should be able to understand the same commitment across web and mobile.

The underlying status, amount, currency, frequency, and transaction outcomes must remain consistent.

A management operation completed on one platform must be reflected on the other after the authoritative backend state is refreshed.

---

## 15. Localization Requirements

Recurring management must be fully available in French and English.

Localization applies to:

- Commitment statuses.
- Transaction statuses.
- Management actions.
- Modification summaries.
- Cancellation warnings.
- Verification messages.
- Payment failure explanations.
- Confirmation messages.
- Notifications.
- Dates, amounts, and frequency descriptions.

The interface must not mix languages unintentionally.

Currency values must be formatted for presentation without changing the underlying financial amount.

Language switching must not discard a pending management operation or silently change its financial parameters.

---

## 16. Security and Privacy Requirements

Recurring management involves personal and financial information and must follow privacy-by-design principles.

### 16.1 Authenticated Access

- Require a valid authenticated session.
- Verify ownership or explicit authorization for each commitment.
- Revalidate authorization on every protected backend operation.
- Enforce object-level permissions.
- Handle expired sessions safely.

### 16.2 Guest Access

- Require an approved verification mechanism.
- Use short-lived, scoped access.
- Prevent enumeration of donor records.
- Limit verification attempts according to security policy.
- Avoid exposing sensitive identifiers in URLs.
- Prevent reuse of expired or invalid verification tokens.

### 16.3 Financial Operations

- Treat backend responses as authoritative.
- Use idempotent management operations where appropriate.
- Prevent duplicate modification or cancellation submissions.
- Never treat frontend state as proof of successful financial action.
- Keep transaction and commitment statuses separate.
- Record relevant management events in the backend audit trail.

### 16.4 Sensitive Information

The interface must not expose:

- Full payment credentials.
- Mobile money PINs.
- Full card numbers.
- Reusable authorization tokens.
- Private information unrelated to the donor's commitment.

---

## 17. Loading, Error, and Recovery States

The following states must be designed explicitly.

| State                       | Expected UX Behavior                                                          |
| --------------------------- | ----------------------------------------------------------------------------- |
| Commitment loading          | Display a clear loading state without presenting stale information as current |
| No commitments              | Explain that no recurring commitments are currently available                 |
| Commitment not found        | Display a neutral unavailable state                                           |
| Access denied               | Explain that the requested commitment cannot be accessed                      |
| Guest verification required | Provide a secure verification entry point                                     |
| Invalid OTP                 | Explain the verification failure and available retry path                     |
| Expired OTP                 | Allow a new verification request when permitted                               |
| Expired secure link         | Provide a safe way to request a new link                                      |
| Too many attempts           | Explain temporary restriction without revealing security-sensitive details    |
| Network unavailable         | Preserve safe local form state and allow recovery                             |
| Modification pending        | Clearly indicate that the requested change is not yet confirmed               |
| Modification failed         | Preserve and display the authoritative existing configuration                 |
| Cancellation pending        | Do not claim cancellation is complete                                         |
| Cancellation failed         | Preserve the actual commitment state                                          |
| Payment pending             | Distinguish pending payment from successful payment                           |
| Payment outcome unknown     | Prevent unsafe duplicate actions and retrieve the transaction status          |
| Session expired             | Require reauthentication or guest reverification                              |
| Provider unavailable        | Explain that the operation cannot currently be completed                      |

### 17.1 Unknown Operation Outcomes

If the client loses connectivity after submitting a management operation, it may not know whether the backend processed the request.

In such cases:

1. Do not immediately resubmit the operation.
2. Retrieve the current commitment state.
3. Check the operation result or reference where supported.
4. Display the confirmed state.
5. Offer another attempt only when the backend establishes that it is safe.

This is particularly important for cancellation and payment method replacement.

---

## 18. Accessibility Requirements

Recurring management must support:

- Full keyboard navigation on web.
- Screen-reader-compatible labels and status announcements.
- Accessible OTP and verification inputs.
- Clear focus management after dialogs and confirmation screens.
- Sufficient contrast.
- Text labels in addition to status colors.
- Understandable cancellation consequences.
- Accessible error summaries.
- Touch targets appropriate for native mobile.
- No time pressure that prevents users from completing financial management tasks, except where a security challenge has an explicitly defined expiry.

Cancellation and modification actions must be equally discoverable and understandable.

---

## 19. Edge Cases

The following scenarios must be considered during design and implementation:

1. Donor opens a commitment that has already been cancelled.
2. Donor opens a commitment suspended by backend policy.
3. Guest opens an expired management link.
4. Guest enters an invalid OTP.
5. Guest requests multiple verification messages.
6. Guest attempts to access a commitment using another donor's contact information.
7. Authenticated donor loses their session while modifying a commitment.
8. Donor submits a modification while another modification is being processed.
9. Donor submits cancellation while a modification is pending.
10. Donor requests cancellation during a pending collection.
11. A payment succeeds while cancellation is being processed.
12. Payment provider is temporarily unavailable.
13. A replacement payment method is rejected.
14. Reauthorization is required but not completed.
15. Backend confirms a change but the frontend loses connectivity before receiving the response.
16. The donor refreshes the page during a pending operation.
17. A recurring commitment has no upcoming collection date.
18. The provider returns an unknown transaction outcome.
19. A collection fails while the commitment remains active.
20. A payment retry is already in progress.
21. The donor changes language during management.
22. The same commitment is opened on two devices.
23. A cancellation request is submitted twice.
24. A guest's secure management session expires during a sensitive action.
25. A previously displayed commitment status becomes outdated after a backend update.

---

## 20. Acceptance Criteria

The recurring management experience is acceptable when:

### Access and Discovery

- Authenticated donors can access only commitments they are authorized to manage.
- Guest donors can access their commitments through a verified mechanism without mandatory account creation.
- Commitment details are retrieved from the backend.
- Unauthorized users cannot retrieve private commitment or transaction information.

### Commitment Review

- The interface distinguishes commitment status from transaction status.
- Donors can identify the amount, frequency, campaign, and relevant schedule information.
- Historical payment activity is not confused with future recurring obligations.

### Modification

- Only supported attributes are editable.
- Changes require explicit donor confirmation.
- Any required reauthorization is completed before the change is represented as active.
- The frontend displays the authoritative updated state.
- Failed or uncertain modifications are not presented as successful.

### Payment Method Replacement

- The option is displayed only when supported.
- Available methods are retrieved from authoritative backend capabilities.
- Sensitive credentials are never exposed.
- The replacement outcome is clearly communicated.

### Cancellation

- Cancellation is accessible and understandable.
- The donor reviews the consequences before confirming.
- Future recurring collections stop after confirmed cancellation.
- A pending or successful transaction is not falsely represented as refunded or reversed.
- The cancelled commitment remains distinguishable from active commitments.
- Repeated cancellation requests do not create inconsistent states.

### Recovery and Feedback

- Expired verification sessions can be safely renewed.
- Network failures do not create misleading confirmations.
- Pending and unknown outcomes are handled without unsafe duplicate operations.
- All JoyFund-controlled interface messages are available in French and English.

---

## 21. Open Validation Register

The following items require product, engineering, backend, security, or payment-provider validation before implementation can be finalized.

| ID             | Validation Item                 | Required Confirmation                                |
| -------------- | ------------------------------- | ---------------------------------------------------- |
| JF-FLOW-RM-001 | Guest management access         | Exact entry and recovery mechanism                   |
| JF-FLOW-RM-002 | Guest verification              | OTP, secure link, or supported combination           |
| JF-FLOW-RM-003 | Verification expiry             | Session and challenge expiration rules               |
| JF-FLOW-RM-004 | Verification attempt limits     | Rate limits and lockout behavior                     |
| JF-FLOW-RM-005 | Guest commitment identification | Required donor information and matching rules        |
| JF-FLOW-RM-006 | Commitment status model         | Actual backend lifecycle statuses                    |
| JF-FLOW-RM-007 | Commitment detail endpoint      | Available fields and access rules                    |
| JF-FLOW-RM-008 | Transaction history             | Available history and pagination capabilities        |
| JF-FLOW-RM-009 | Amount modification             | Whether recurring amounts can be changed             |
| JF-FLOW-RM-010 | Modification effective date     | Immediate or next-collection behavior                |
| JF-FLOW-RM-011 | Frequency modification          | Whether frequency changes are supported              |
| JF-FLOW-RM-012 | Schedule modification           | Supported scheduling rules                           |
| JF-FLOW-RM-013 | Reauthorization                 | Provider requirements after a modification           |
| JF-FLOW-RM-014 | Payment method replacement      | CamPay and backend support                           |
| JF-FLOW-RM-015 | Provider method availability    | Supported methods for existing commitments           |
| JF-FLOW-RM-016 | Cancellation endpoint           | Actual cancellation operation and response           |
| JF-FLOW-RM-017 | Cancellation timing             | Immediate prevention of future collections           |
| JF-FLOW-RM-018 | In-flight collection handling   | Behavior when cancellation overlaps a payment        |
| JF-FLOW-RM-019 | Retry policy                    | Automatic and donor-initiated retry rules            |
| JF-FLOW-RM-020 | Failed collection lifecycle     | Whether failures suspend or preserve commitments     |
| JF-FLOW-RM-021 | Concurrent management           | Conflict handling for simultaneous operations        |
| JF-FLOW-RM-022 | Idempotency                     | Safe repeated modification and cancellation requests |
| JF-FLOW-RM-023 | Audit trail                     | Management events recorded by the backend            |
| JF-FLOW-RM-024 | Notification channels           | Supported channels and delivery guarantees           |
| JF-FLOW-RM-025 | Transactional language          | Donor language preference and fallback               |
| JF-FLOW-RM-026 | Mobile continuity               | Cross-device commitment state synchronization        |
| JF-FLOW-RM-027 | Refund policy                   | Separate refund eligibility and support workflow     |
| JF-FLOW-RM-028 | CamPay recurring capability     | Actual recurring collection and management support   |

---

## 22. Dependencies

This flow depends on:

- `01-product-foundations/user-roles-and-permissions.md`
- `01-product-foundations/platform-strategy.md`
- `01-product-foundations/localization-strategy.md`
- `02-information-architecture/application-architecture.md`
- `02-information-architecture/screen-inventory.md`
- `02-information-architecture/route-structure.md`
- `02-information-architecture/content-architecture.md`
- `03-user-experience/user-journeys/recurring-donation.md`
- `03-user-experience/user-journeys/account-management.md`
- `03-user-experience/user-flows/guest-recurring-donation.md`
- `03-user-experience/user-flows/payment-processing.md`
- `03-user-experience/interaction-patterns/forms-and-validation.md`
- `03-user-experience/interaction-patterns/feedback-and-confirmation.md`
- `03-user-experience/interaction-patterns/error-recovery.md`
- `11-security-and-trust/guest-access.md`
- `11-security-and-trust/payment-experience.md`

---

## 23. Maintenance

This document must be reviewed whenever changes affect:

- Recurring commitment lifecycle.
- Guest verification.
- Donor account permissions.
- Payment-provider capabilities.
- Modification and cancellation behavior.
- Payment failure and retry policies.
- Web or native mobile management experiences.
- Localization and transactional notifications.

Any change to the underlying lifecycle must be reflected in the related user journeys, payment flows, interaction patterns, screen specifications, and acceptance criteria.

---

## 24. Final Principle

Recurring donation management must preserve donor autonomy and financial clarity.

A donor must always understand what commitment exists, what will happen next, what has already happened, and what a requested change will actually do.

**JoyFund must make it as clear and reliable to manage or stop a recurring contribution as it is to create one.**
