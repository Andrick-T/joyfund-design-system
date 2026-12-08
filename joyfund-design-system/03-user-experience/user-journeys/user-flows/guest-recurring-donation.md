# Guest Recurring Donation — User Flow

**Document ID:** JF-UX-FLOW-003  
**Document Type:** User Flow Specification  
**Product:** JoyFund  
**Scope:** Web Application and Native Mobile Application  
**Status:** Proposed  
**Version:** 1.0.0  
**Last Updated:** December 2026

---

## 1. Purpose

This document defines the detailed interaction flow for creating and managing a recurring donation on JoyFund without requiring the donor to create an account.

It translates the recurring donation requirements into concrete user interactions, application decisions, transaction states, and recovery scenarios.

The flow covers:

- Entry into the recurring donation experience.
- Selection of a recurring contribution.
- Weekly frequency configuration.
- Collection of donor information.
- Presentation of recurring payment terms.
- Payment method selection.
- Recurring payment authorization.
- Initial payment processing, where applicable.
- Recurring commitment creation and confirmation.
- Secure access to recurring contribution management.
- Modification and cancellation of recurring commitments.
- Failed, pending, and uncertain payment outcomes.
- Notifications and payment history.
- Web and native mobile behavior.

The objective is to make recurring contributions understandable, transparent, manageable, and trustworthy without making account creation a condition of participation.

## 2. Scope and Boundaries

### 2.1 In Scope

This flow covers the creation of a guest recurring contribution and the subsequent management of that commitment.

It includes:

1. Selecting recurring donation mode.
2. Selecting the contribution amount.
3. Reviewing the weekly frequency.
4. Providing donor information.
5. Reviewing recurring commitment terms.
6. Selecting a supported payment method.
7. Authorizing recurring payment, where supported.
8. Processing and verifying the initial payment, where applicable.
9. Confirming the recurring commitment.
10. Accessing the commitment without an account.
11. Modifying supported commitment attributes.
12. Cancelling future recurring contributions.
13. Handling subsequent payment failures and uncertain outcomes.

### 2.2 Out of Scope

The following are covered in separate documents:

- Overall donor experience: `donor-journey.md`.
- General guest donation experience: `guest-donation.md`.
- One-time guest donation: `guest-one-time-donation.md`.
- Authenticated account management: `account-management.md`.
- General payment processing: `payment-processing.md`.
- Payment failure and recovery: `payment-failure.md`.
- Backend payment provider integration.
- Financial reconciliation and refund policies.
- Detailed notification infrastructure.

## 3. Core Product Requirements

The following requirements establish the intended recurring donation experience.

### 3.1 Guest Access

- A donor must be able to create a recurring contribution without creating an account.
- Authentication must not be mandatory during recurring donation setup.
- Public campaign access must remain available without authentication.
- Guest recurring contributions must remain manageable after creation.
- Access to management functions must use a secure verification mechanism.
- OTP or a time-limited secure management link is the intended direction, subject to security validation.

### 3.2 Recurring Frequency

The initial recurring donation frequency is **weekly**.

The donor must be able to understand the frequency before authorizing the commitment.

The interface must not imply that the donor can select monthly, daily, or other schedules unless those options are explicitly supported and approved.

### 3.3 Contribution Amount

The donor must be able to select an available contribution amount or enter a custom amount when supported.

The selected amount must be clearly identified as the amount intended for each recurring payment, not the total lifetime value of the commitment.

### 3.4 Payment Provider

CamPay is the intended payment provider.

Target payment methods:

- MTN Mobile Money.
- Orange Money.
- Bank cards.

The availability of these methods for recurring transactions must be confirmed separately from their availability for one-time donations.

A payment method that supports one-time payments does not automatically support recurring authorization or automated future collection.

### 3.5 Commitment Management

The donor must be able to:

- Review the recurring commitment.
- Access its current status.
- Modify supported commitment attributes.
- Cancel the commitment.
- Understand the effect of cancellation on future payments.

Cancellation of a recurring commitment must stop future scheduled contributions immediately, subject to the actual payment provider and backend execution constraints.

Cancellation does not automatically refund a payment that has already been successfully processed.

## 4. Important Domain Distinction

JoyFund must distinguish between a recurring commitment and its individual payment transactions.

### 4.1 Recurring Commitment

The recurring commitment represents the donor's agreement to contribute a defined amount at a defined frequency.

It includes information such as:

- Commitment identifier.
- Donor reference.
- Campaign reference.
- Contribution amount.
- Currency.
- Frequency.
- Commitment status.
- Creation date.
- Next scheduled collection, where applicable.
- Cancellation date, where applicable.

### 4.2 Payment Transaction

Each individual payment represents a separate financial operation associated with the recurring commitment.

It may have its own:

- Transaction identifier.
- Provider reference.
- Amount.
- Processing date.
- Payment method.
- Payment status.
- Failure reason, where available.
- Reconciliation information.

### 4.3 Relationship Between Both Objects

One recurring commitment may be associated with multiple payment transactions over time.

A successful commitment creation must not automatically be interpreted as successful execution of every future payment.

Similarly:

- A failed payment does not necessarily mean the commitment is cancelled.
- A cancelled commitment does not mean previously successful payments are reversed.
- A pending transaction does not mean that a new payment should immediately be initiated.

The actual commitment and transaction states must be defined and enforced by the backend.

## 5. Actors and Entry Conditions

### 5.1 Primary Actor

**Guest Recurring Donor**

A visitor who wishes to support a public JoyFund campaign through repeated weekly contributions without creating an account.

### 5.2 Supporting Actors

- JoyFund web application.
- JoyFund native mobile application.
- JoyFund backend.
- CamPay payment services.
- Mobile money or banking provider.
- Notification services.
- Secure guest verification mechanism.

### 5.3 Preconditions

- The campaign is publicly accessible.
- The campaign is eligible to receive recurring contributions.
- The recurring contribution option is available for that campaign.
- The donor has selected recurring donation mode.
- The applicable payment method supports the required recurring authorization model.
- The application can retrieve the recurring contribution configuration.

No donor account or authenticated session is required.

If recurring collection is not supported for the selected payment method or campaign, the application must not present an unsupported recurring option as available.

## 6. Recurring Donation Flow Overview

### 6.1 Main Steps

The setup experience follows the same four-stage structure used for guest donations.

| Step | Stage             | Purpose                                                       |
| ---- | ----------------- | ------------------------------------------------------------- |
| 1    | Contribution      | Select amount and weekly frequency                            |
| 2    | Donor Information | Provide essential donor details                               |
| 3    | Payment           | Select payment method and authorize the recurring arrangement |
| 4    | Confirmation      | Display verified setup and payment outcomes                   |

Secure management access, subsequent collections, modification, and cancellation are lifecycle operations after the initial setup. They do not introduce additional registration steps into the donation setup flow.

### 6.2 Main Flow Diagram

```mermaid
flowchart TD
    A([Public campaign detail]) --> B{Recurring donations available?}

    B -->|No| C[Display recurring option unavailable]
    B -->|Yes| D[Select recurring donation]

    D --> E[Step 1: Contribution]
    E --> F[Enter contribution amount]
    F --> G[Display weekly frequency]
    G --> H{Amount valid?}

    H -->|No| F
    H -->|Yes| I[Continue]

    I --> J[Step 2: Donor information]
    J --> K[Enter required donor details]
    K --> L[Validate information]

    L --> M{Information valid?}
    M -->|No| K
    M -->|Yes| N[Review recurring terms]

    N --> O{Donor confirms commitment?}
    O -->|No| E
    O -->|Yes| P[Step 3: Payment]

    P --> Q[Retrieve recurring-capable payment methods]
    Q --> R{Supported method available?}

    R -->|No| S[Explain recurring payment unavailable]
    R -->|Yes| T[Select payment method]

    T --> U[Initiate recurring authorization]
    U --> V{Authorization outcome}

    V -->|Accepted| W[Create or activate commitment]
    V -->|Rejected| X[Display authorization failure]
    V -->|Pending| Y[Verify authorization status]
    V -->|Unknown| Z[Reconcile existing attempt]

    W --> AA{Initial payment required?}
    AA -->|Yes| AB[Process initial payment]
    AA -->|No| AC[Verify commitment activation]

    AB --> AD{Initial payment verified?}
    AD -->|Yes| AC
    AD -->|No| AE[Handle payment failure or pending state]

    AC --> AF[Step 4: Confirmation]
    AF --> AG[Provide secure management access]
    AG --> AH([End])
```

## 7. Step 1 — Contribution Selection

### 7.1 Entry

**Starting point:** Public campaign detail page.

**User action:** The donor selects the recurring donation option.

**System behavior:**

- Verify campaign eligibility for recurring contributions.
- Initialize a recurring donation setup context.
- Retrieve supported contribution configuration.
- Display the recurring contribution interface.

### 7.2 Contribution Amount

The donor selects or enters the amount to contribute on each scheduled occurrence.

The interface must communicate this clearly.

For example:

**5,000 XAF every week**

The donor must not confuse the recurring amount with:

- A one-time contribution.
- A monthly contribution.
- A lifetime commitment.
- An estimated annual total.

Suggested amounts may be displayed when configured for the campaign.

A custom amount may be offered when supported.

### 7.3 Frequency

The initial supported frequency is weekly.

The interface must display:

- The selected frequency.
- The meaning of the frequency.
- The applicable schedule information when available.
- Any relevant collection timing information that has been confirmed.

The application must not invent a collection date or promise a precise processing time before the scheduling model has been validated.

### 7.4 Amount Validation

The amount must satisfy:

- Numeric validity.
- Positive value.
- Configured minimum and maximum limits.
- Supported currency precision.
- Payment provider limits.
- Campaign recurring contribution restrictions.

Validation must occur both in the frontend and authoritatively in the backend.

### 7.5 Decision Branches

| Condition                                         | Expected behavior                  |
| ------------------------------------------------- | ---------------------------------- |
| Valid amount                                      | Allow continuation                 |
| Empty amount                                      | Request an amount                  |
| Invalid amount                                    | Display validation guidance        |
| Amount below minimum                              | Explain the minimum                |
| Amount above maximum                              | Explain the maximum                |
| Campaign does not support recurring contributions | Prevent setup                      |
| Recurring frequency unavailable                   | Do not offer unsupported selection |

### 7.6 Transition

After validating the contribution amount and weekly frequency, the donor proceeds to Step 2.

## 8. Step 2 — Donor Information

### 8.1 Purpose

Collect the information required to identify the donor, process recurring authorization, provide transaction communication, and support secure future management.

The application must avoid collecting information that is not necessary for these purposes.

### 8.2 Candidate Fields

| Field                       | Purpose                                            | Requirement status |
| --------------------------- | -------------------------------------------------- | ------------------ |
| Donor name                  | Identify the donor where required                  | To validate        |
| Phone number                | Mobile money authorization and secure verification | To validate        |
| Email address               | Receipts and transaction communication             | To validate        |
| Public anonymity preference | Control public donor attribution, if applicable    | To validate        |

The actual required fields must be determined from the backend, provider requirements, and applicable operational rules.

### 8.3 Form Behavior

The form must:

- Clearly distinguish required and optional fields.
- Provide suitable labels and input types.
- Validate phone number and email formats.
- Preserve valid information when navigating backward.
- Avoid asking for passwords.
- Avoid presenting account creation as necessary.
- Explain why essential information is requested.

### 8.4 Consent and Authorization Disclosure

Recurring contributions involve an ongoing financial commitment.

The application must clearly distinguish:

1. Information required to process the donation.
2. Acknowledgment of recurring contribution terms.
3. Payment authorization.
4. Optional marketing and fundraising communication consent.

Marketing consent must not be a condition for creating a recurring commitment.

The recurring terms must explain the contribution amount, frequency, payment mechanism, and cancellation conditions before authorization.

### 8.5 Transition

After validating donor information, the application displays the recurring commitment review.

## 9. Recurring Commitment Review

Before proceeding to payment, the donor must be able to understand the commitment being created.

The review should include:

- Campaign name.
- Contribution amount per occurrence.
- Currency.
- Weekly frequency.
- Payment method requirements.
- Expected collection schedule, where confirmed.
- Any applicable provider charges or processing disclosures.
- How future contributions will be processed.
- How the donor can modify the commitment.
- How the donor can cancel future contributions.
- What happens when a scheduled payment fails.
- How the donor can manage the commitment without an account.

### 9.1 Explicit Donor Confirmation

The donor must explicitly confirm the recurring arrangement before authorization.

The confirmation must not be hidden inside an unrelated checkbox or implied by selecting a payment method.

The donor must understand that they are authorizing repeated future contributions rather than making a single payment.

### 9.2 Cancellation Transparency

The interface must communicate that the donor can cancel future recurring contributions.

Cancellation must be easy to locate and must not be obscured by unnecessary retention interactions.

The donor must also understand that cancellation does not automatically reverse a payment already completed.

## 10. Step 3 — Payment and Recurring Authorization

### 10.1 Payment Method Availability

The payment interface must retrieve methods that support the required recurring payment arrangement.

Target methods include:

- MTN Mobile Money.
- Orange Money.
- Bank cards.

However, recurring payment support must be validated independently for each method.

The following must not be assumed:

- That every mobile money method supports automatic weekly collection.
- That a one-time mobile money authorization automatically permits future collections.
- That card support for one-time donations implies support for recurring card payments.
- That CamPay supports every desired recurring authorization model.

### 10.2 Method Selection

**System behavior:**

1. Retrieve recurring-capable payment methods.
2. Display only methods currently enabled for recurring contributions.
3. Explain any method-specific authorization requirements.
4. Allow the donor to select an available method.
5. Initiate the appropriate authorization flow.

If no supported method is available, the application must clearly explain that recurring contributions cannot currently be completed through the available methods.

It may offer a one-time donation alternative without silently changing the donor's selected donation type.

### 10.3 Recurring Authorization

The authorization process must follow the payment provider's confirmed capabilities.

Possible authorization models include:

- Explicit authorization for future automated collections.
- A provider-managed recurring payment agreement.
- Another documented recurring payment mechanism.

The actual mechanism must be validated before implementation.

The application must never represent an ordinary one-time payment authorization as authorization for future recurring collections.

### 10.4 Authorization Requirements

The backend must:

- Validate the recurring contribution configuration.
- Validate the selected payment method.
- Create a unique recurring setup reference.
- Associate the authorization attempt with the donor and campaign.
- Record the agreed amount, frequency, and currency.
- Initiate provider authorization.
- Verify the authorization outcome.
- Protect against duplicate authorization requests.
- Create or activate the recurring commitment only according to the confirmed business and provider rules.

### 10.5 Initial Payment

Whether the first payment is collected during setup must be defined by the actual payment model.

Possible models include:

- Authorization and initial collection during setup.
- Authorization during setup followed by the first scheduled collection.
- Another provider-supported arrangement.

The interface must clearly communicate which model applies.

Commitment creation and initial payment success must be represented as distinct outcomes.

## 11. Step 4 — Confirmation

### 11.1 Successful Commitment Creation

A recurring commitment may be confirmed only after the backend has verified that the required authorization and activation conditions have been satisfied.

The confirmation must display:

- Campaign name.
- Recurring contribution amount.
- Currency.
- Weekly frequency.
- Commitment reference.
- Current commitment status.
- First collection information, when confirmed.
- Payment authorization status.
- Secure management access instructions.

### 11.2 Initial Payment Outcome

If an initial payment is required, its status must be displayed separately from the commitment status.

Examples:

| Commitment status | Initial payment status | Expected communication                                                        |
| ----------------- | ---------------------- | ----------------------------------------------------------------------------- |
| Active            | Successful             | Commitment active and initial payment confirmed                               |
| Pending           | Pending                | Authorization or payment is still being verified                              |
| Active            | Not applicable         | Commitment active; first collection is scheduled according to confirmed rules |
| Not activated     | Failed                 | Recurring setup could not be completed                                        |
| Unknown           | Unknown                | Outcome is being verified; avoid duplicate authorization                      |

The actual combinations depend on the approved backend lifecycle model.

### 11.3 Receipt and Confirmation

Where an initial payment succeeds, the donor must be able to access the corresponding receipt without creating an account.

If no initial payment occurs during setup, the application must not generate a receipt suggesting that a financial transaction has already been completed.

### 11.4 Optional Account Creation

After successful setup, the application may offer account creation.

The invitation may explain that an account makes it easier to:

- View recurring commitments.
- Access payment history.
- Retrieve receipts.
- Update personal preferences.
- Manage future contributions.

Account creation must remain optional.

The donor must retain secure guest management access if they decline registration.

## 12. Secure Guest Management Access

### 12.1 Purpose

A guest recurring donor must be able to access and manage their commitment without creating an account.

Because recurring commitments have financial consequences, management access must be protected by a secure verification mechanism.

### 12.2 Intended Access Mechanisms

The current product direction includes:

- One-time password verification.
- Secure, time-limited management links.

The exact mechanism, or combination of mechanisms, remains subject to security and backend validation.

### 12.3 Access Flow

```mermaid
flowchart TD
    A([Donor wants to manage commitment]) --> B[Open secure management entry]
    B --> C[Enter required identifying information]
    C --> D[Request verification]
    D --> E{Verification mechanism}
    E -->|OTP| F[Send one-time verification code]
    E -->|Secure link| G[Send time-limited secure link]

    F --> H[Donor enters code]
    G --> I[Donor opens secure link]

    H --> J[Validate verification]
    I --> J

    J --> K{Valid and not expired?}
    K -->|No| L[Display verification error]
    L --> D

    K -->|Yes| M[Open authorized commitment]
    M --> N[Display recurring management]
    N --> O([End])
```

### 12.4 Security Requirements

Management access must:

- Verify control of the registered contact channel.
- Use short-lived verification credentials.
- Limit repeated verification attempts.
- Prevent brute-force attempts.
- Protect against token replay.
- Avoid exposing commitment information before verification.
- Restrict access to the specific authorized commitment.
- Invalidate or expire management credentials appropriately.
- Avoid including sensitive information in URLs.
- Support secure session expiration.

A management link must not function as an indefinitely reusable access credential.

The exact authentication and session model must be defined by the security architecture.

## 13. Recurring Commitment Management

### 13.1 Management Overview

After successful verification, the guest donor can access the recurring commitment management interface.

The interface should display:

- Campaign identity.
- Commitment status.
- Contribution amount.
- Currency.
- Weekly frequency.
- Creation date.
- Next scheduled collection, when available.
- Payment history.
- Available modification actions.
- Cancellation action.

Only information relevant to the verified commitment should be displayed.

### 13.2 Modification Flow

The product requirement permits modification of a recurring commitment.

Potential modifiable attributes include:

- Contribution amount.
- Payment method, if supported.
- Other provider-supported commitment settings.

The actual modifiable attributes must be validated.

**Modification flow:**

1. Donor opens the commitment management interface.
2. Donor selects the modification action.
3. Application displays the supported attributes.
4. Donor selects a new value.
5. Application validates the proposed change.
6. Application displays the updated commitment summary.
7. Donor confirms the modification.
8. Backend applies the change according to the approved effective-date rules.
9. Application displays the verified result.

### 13.3 Modification Rules

The application must:

- Clearly show the current value and proposed value.
- Explain when the modification becomes effective.
- Avoid silently changing an already initiated transaction.
- Preserve payment history.
- Require explicit confirmation.
- Report failures without suggesting that an unconfirmed change succeeded.

If a modification requires new payment authorization, the donor must complete the relevant authorization process.

The effective-date and in-flight payment rules remain open for validation.

### 13.4 Modification Flow Diagram

```mermaid
flowchart TD
    A[Verified commitment management] --> B[Select Modify]
    B --> C[Display supported attributes]
    C --> D[Select new amount or supported setting]
    D --> E[Validate proposed change]
    E --> F{Valid?}
    F -->|No| D
    F -->|Yes| G[Display change summary]
    G --> H{Donor confirms?}
    H -->|No| A
    H -->|Yes| I[Submit modification]
    I --> J[Backend applies validated change]
    J --> K{Modification confirmed?}
    K -->|Yes| L[Display updated commitment]
    K -->|No| M[Display recoverable error]
    L --> N([End])
    M --> A
```

## 14. Recurring Commitment Cancellation

### 14.1 Cancellation Requirement

The donor must be able to cancel a recurring commitment.

Cancellation must immediately stop future scheduled contributions.

This requirement applies to future collection authorization and scheduling. The system must still respect payment provider constraints for transactions already initiated or processing.

### 14.2 Cancellation Flow

1. Donor opens verified commitment management.
2. Donor selects Cancel commitment.
3. Application displays the cancellation summary.
4. Application explains the effect on future contributions.
5. Donor explicitly confirms cancellation.
6. Backend processes the cancellation.
7. Backend prevents future scheduled collections according to the confirmed cancellation rules.
8. Application displays the verified cancellation result.

### 14.3 Cancellation Confirmation

The interface should communicate:

- That the recurring commitment has been cancelled.
- The effective cancellation status.
- That future scheduled contributions will stop.
- Whether a payment is already processing, if relevant.
- That previously completed payments are not automatically refunded.
- How to obtain assistance if the status cannot be verified.

### 14.4 Cancellation Flow Diagram

```mermaid
flowchart TD
    A[Verified commitment management] --> B[Select Cancel commitment]
    B --> C[Display cancellation information]
    C --> D{Donor confirms?}
    D -->|No| A
    D -->|Yes| E[Submit cancellation request]
    E --> F[Backend processes cancellation]
    F --> G{Cancellation verified?}
    G -->|Yes| H[Stop future scheduled collections]
    H --> I[Display cancelled status]
    I --> J([End])
    G -->|Pending| K[Display cancellation processing]
    K --> L[Verify cancellation status]
    L --> F
    G -->|Failure| M[Display cancellation error]
    M --> A
```

### 14.5 In-Flight Payments

Cancellation must not imply that a transaction already initiated has automatically been stopped.

The backend must distinguish:

- Future scheduled transactions.
- Transactions already initiated.
- Transactions currently processing.
- Transactions already successful.

The application must explain the treatment of in-flight payments when necessary.

A successful payment already completed must not be silently reversed.

## 15. Subsequent Recurring Payment Lifecycle

### 15.1 Scheduled Collection

After activation, recurring collection follows the approved scheduling and payment authorization model.

Each collection must be independently traceable.

The backend must associate each transaction with the correct recurring commitment.

### 15.2 Payment States

| Payment state | Meaning                             | User-facing behavior                       |
| ------------- | ----------------------------------- | ------------------------------------------ |
| Scheduled     | Future collection expected          | Display schedule information where useful  |
| Initiated     | Collection request created          | Display appropriate processing information |
| Processing    | Payment is being handled            | Communicate that status is being checked   |
| Pending       | Final outcome unavailable           | Preserve pending status                    |
| Successful    | Collection verified                 | Update payment history                     |
| Failed        | Collection verified as unsuccessful | Explain the failure and available action   |
| Cancelled     | Collection attempt cancelled        | Display accurate status                    |
| Unknown       | Outcome cannot be established       | Reconcile before further action            |

These are conceptual states and must be mapped to the actual backend and provider transaction model.

### 15.3 Failed Subsequent Payment

A failed collection must not automatically be interpreted as cancellation of the recurring commitment unless the approved business rules explicitly define that outcome.

The application should:

- Notify the donor where supported.
- Identify the affected collection.
- Explain the issue when reliable information is available.
- Provide an appropriate recovery action.
- Display the current commitment status.
- Avoid presenting an unsuccessful collection as a completed donation.

Retry rules, retry limits, grace periods, and suspension behavior must be validated.

### 15.4 Payment History

The donor should be able to view individual collection outcomes through the guest management interface.

The history must distinguish:

- Successful collections.
- Failed collections.
- Pending collections.
- Cancelled attempts.
- Unresolved transactions.

Only verified payment results may be presented as successful contributions.

## 16. Notifications and Communication

Recurring donors should receive appropriate communication about their commitments and individual collection outcomes.

Potential notifications include:

- Recurring commitment successfully activated.
- Initial payment successfully processed.
- Upcoming collection, if supported and useful.
- Successful recurring collection.
- Failed recurring collection.
- Payment status requiring attention.
- Commitment modification confirmed.
- Commitment cancellation confirmed.
- Important provider or service-related interruption.

The actual communication channels may include email, SMS, or in-application notifications, depending on supported infrastructure.

Notifications must:

- Respect the donor's communication preferences where applicable.
- Use the selected language where available.
- Avoid exposing sensitive payment information.
- Distinguish commitment status from payment status.
- Avoid claiming a transaction succeeded before verification.

## 17. Web and Native Mobile Behavior

### 17.1 Web Application

The web experience must support:

- Public campaign entry.
- Recurring contribution setup.
- Responsive amount and donor information forms.
- Payment authorization and provider handoff.
- Secure guest management access.
- Commitment modification.
- Commitment cancellation.
- Payment history.
- Receipt access where available.

The browser must not expose secure management credentials or sensitive information through URLs, page content, or unnecessary browser history.

### 17.2 Native Mobile Application

The native mobile experience must support:

- Campaign entry without authentication.
- Recurring contribution setup.
- Native input and keyboard behavior.
- Provider payment handoff where required.
- Return from external payment interfaces.
- Application backgrounding and resumption.
- Secure guest management access.
- Commitment modification and cancellation.
- Payment status verification.

The mobile application must not require account registration simply because a donor wants to manage an existing guest commitment.

### 17.3 Cross-Platform Continuity

The same recurring commitment must be accessible through supported web and mobile entry points.

The backend remains the authoritative source of:

- Commitment state.
- Contribution amount.
- Frequency.
- Payment authorization state.
- Payment history.
- Modification results.
- Cancellation status.

Web and mobile must not independently calculate or determine the authoritative recurring lifecycle.

## 18. Localization Requirements

The recurring donation experience must be available in French and English from launch.

All system-controlled content must be localized, including:

- Recurring donation labels.
- Weekly frequency descriptions.
- Contribution amount explanations.
- Commitment summaries.
- Payment authorization instructions.
- Verification messages.
- Pending and failed payment states.
- Modification and cancellation actions.
- Confirmation messages.
- Notifications.
- Receipts where supported.

Financial amounts, dates, and schedules must use locale-aware formatting without altering the underlying financial values.

The donor must be able to understand the recurring commitment in the selected interface language before authorizing it.

## 19. Accessibility Requirements

The recurring donation flow must:

- Provide accessible form labels.
- Clearly identify recurring contribution amounts and frequency.
- Distinguish one-time and recurring donation modes.
- Associate validation messages with relevant fields.
- Support keyboard navigation on web.
- Support screen readers.
- Announce important payment and commitment status changes.
- Provide visible focus indicators.
- Avoid relying exclusively on color for status communication.
- Provide suitable mobile touch targets.
- Keep cancellation controls understandable and accessible.
- Ensure that verification and confirmation interactions are usable by assistive technology.

The ongoing financial nature of recurring contributions makes clarity and accessibility particularly important.

## 20. Security and Privacy Requirements

Guest recurring contributions require stronger management protections than ordinary public browsing.

The implementation must:

- Avoid mandatory account creation.
- Verify donor control of the relevant contact channel before management access.
- Use secure, time-limited verification credentials.
- Limit verification attempts.
- Protect against replay and brute-force attacks.
- Enforce commitment-level authorization on the backend.
- Prevent access to another donor's commitments.
- Avoid exposing sensitive data in URLs.
- Protect payment authorization information.
- Validate provider callbacks.
- Protect against duplicate payment collection.
- Preserve transaction auditability.
- Enforce cancellation on future scheduled collections.
- Avoid exposing sensitive payment information in notifications.
- Apply appropriate data retention and deletion rules.

The frontend must never be treated as the authority for recurring commitment access or modification.

## 21. Edge Cases and Recovery Scenarios

The implementation and QA process must consider:

1. Campaign does not support recurring donations.
2. Campaign becomes unavailable during setup.
3. The selected payment method supports one-time payments but not recurring authorization.
4. No recurring-capable payment method is available.
5. The donor enters an invalid contribution amount.
6. The donor changes the amount before authorization.
7. Required donor information is missing.
8. The donor does not complete payment authorization.
9. Authorization succeeds but the application does not receive the response.
10. The initial payment fails after authorization.
11. Commitment creation succeeds but the confirmation screen fails to load.
12. The donor loses connectivity during setup.
13. The donor attempts to create the same commitment repeatedly.
14. OTP delivery is delayed.
15. A secure management link expires.
16. The donor enters an invalid verification code.
17. A donor attempts to access a commitment belonging to another person.
18. A modification is requested while a collection is processing.
19. A modification requires renewed payment authorization.
20. Cancellation is requested while a payment is already processing.
21. Cancellation succeeds but the client does not receive confirmation.
22. A scheduled collection fails.
23. A payment remains pending beyond the expected verification period.
24. A payment result is unknown.
25. A donor cancels the commitment but a previously initiated collection completes.
26. A donor declines optional account creation.
27. The donor changes language while managing the commitment.
28. A notification cannot be delivered.
29. The provider becomes temporarily unavailable.
30. The backend and provider report conflicting transaction states.

Each scenario must have a defined recovery path that protects the donor from misleading information and unintended financial operations.

## 22. Acceptance Criteria

The guest recurring donation flow is ready for implementation acceptance when:

- [ ] A donor can initiate a recurring contribution without an account.
- [ ] The weekly frequency is clearly communicated.
- [ ] The contribution amount is understood as the amount per occurrence.
- [ ] The flow contains no more than four main setup steps.
- [ ] Donor information collection is limited to validated requirements.
- [ ] Recurring terms are displayed before authorization.
- [ ] Explicit donor confirmation is required.
- [ ] Only recurring-capable payment methods are displayed.
- [ ] Payment authorization follows a confirmed provider-supported model.
- [ ] Commitment creation is distinct from payment transaction success.
- [ ] Initial payment status is communicated accurately.
- [ ] The donor can access the commitment without creating an account.
- [ ] Guest management access uses secure verification.
- [ ] The donor can view commitment details and payment history.
- [ ] Supported commitment attributes can be modified.
- [ ] Modification outcomes are verified before being presented as successful.
- [ ] The donor can cancel the commitment.
- [ ] Cancellation stops future scheduled contributions according to the approved rules.
- [ ] In-flight payments are handled separately from future scheduled payments.
- [ ] Failed and uncertain collections are handled safely.
- [ ] Duplicate authorization and collection attempts are prevented.
- [ ] Receipts are accessible without account creation where applicable.
- [ ] French and English are supported throughout the experience.
- [ ] Web and native mobile follow the same authoritative transaction logic.
- [ ] Accessibility and privacy requirements are satisfied.

## 23. Open Validation Register

The following items must be validated before the flow is considered implementation-ready.

| ID              | Validation item                                                  | Priority |
| --------------- | ---------------------------------------------------------------- | -------- |
| JF-FLOW-GRD-001 | Confirm recurring donation eligibility per campaign              | Critical |
| JF-FLOW-GRD-002 | Validate weekly scheduling model                                 | Critical |
| JF-FLOW-GRD-003 | Confirm minimum and maximum recurring contribution amounts       | High     |
| JF-FLOW-GRD-004 | Confirm required donor information fields                        | High     |
| JF-FLOW-GRD-005 | Validate recurring commitment data model                         | Critical |
| JF-FLOW-GRD-006 | Confirm CamPay recurring payment capabilities                    | Critical |
| JF-FLOW-GRD-007 | Confirm MTN Mobile Money recurring authorization support         | Critical |
| JF-FLOW-GRD-008 | Confirm Orange Money recurring authorization support             | Critical |
| JF-FLOW-GRD-009 | Confirm recurring card payment support                           | Critical |
| JF-FLOW-GRD-010 | Confirm whether automated weekly collection is supported         | Critical |
| JF-FLOW-GRD-011 | Validate recurring authorization mechanism                       | Critical |
| JF-FLOW-GRD-012 | Confirm whether initial payment is collected during setup        | High     |
| JF-FLOW-GRD-013 | Confirm the first collection schedule                            | High     |
| JF-FLOW-GRD-014 | Define commitment activation conditions                          | Critical |
| JF-FLOW-GRD-015 | Validate guest management verification mechanism                 | Critical |
| JF-FLOW-GRD-016 | Confirm OTP delivery and expiration rules                        | High     |
| JF-FLOW-GRD-017 | Confirm secure management link architecture, if used             | High     |
| JF-FLOW-GRD-018 | Define modifiable commitment attributes                          | High     |
| JF-FLOW-GRD-019 | Define modification effective-date rules                         | High     |
| JF-FLOW-GRD-020 | Define payment method replacement and reauthorization rules      | High     |
| JF-FLOW-GRD-021 | Validate immediate cancellation behavior                         | Critical |
| JF-FLOW-GRD-022 | Define treatment of in-flight payments after cancellation        | Critical |
| JF-FLOW-GRD-023 | Define failed collection retry policy                            | Critical |
| JF-FLOW-GRD-024 | Define suspension and reactivation behavior                      | High     |
| JF-FLOW-GRD-025 | Validate provider callback and reconciliation mechanisms         | Critical |
| JF-FLOW-GRD-026 | Confirm notification channels and delivery capabilities          | Medium   |
| JF-FLOW-GRD-027 | Confirm recurring payment receipt generation                     | High     |
| JF-FLOW-GRD-028 | Validate guest-to-account association and ownership verification | High     |
| JF-FLOW-GRD-029 | Confirm commitment and transaction audit requirements            | High     |
| JF-FLOW-GRD-030 | Validate web and mobile recurring payment handoff behavior       | High     |

## 24. Related Documentation

This document must be read alongside:

- `01-product-foundations/product-vision.md`
- `01-product-foundations/ux-vision.md`
- `01-product-foundations/user-roles-and-permissions.md`
- `01-product-foundations/experience-principles.md`
- `01-product-foundations/localization-strategy.md`
- `02-information-architecture/application-architecture.md`
- `02-information-architecture/screen-inventory.md`
- `02-information-architecture/route-structure.md`
- `02-information-architecture/content-architecture.md`
- `03-user-experience/user-journeys/donor-journey.md`
- `03-user-experience/user-journeys/guest-donation.md`
- `03-user-experience/user-journeys/recurring-donation.md`
- `03-user-experience/user-journeys/account-management.md`
- `03-user-experience/user-flows/guest-one-time-donation.md`
- `03-user-experience/user-flows/payment-processing.md`
- `03-user-experience/user-flows/payment-failure.md`
- `03-user-experience/user-flows/recurring-management.md`
- `03-user-experience/interaction-patterns/forms-and-validation.md`
- `03-user-experience/interaction-patterns/feedback-and-confirmation.md`
- `03-user-experience/interaction-patterns/error-recovery.md`
- `11-security-and-trust/guest-access.md`
- `11-security-and-trust/payment-experience.md`
- `11-security-and-trust/privacy-by-design.md`
- `11-security-and-trust/authentication-and-authorization.md`

## 25. Maintenance

This document must be reviewed whenever changes affect:

- Recurring donation eligibility.
- Weekly scheduling.
- Recurring payment provider capabilities.
- Payment authorization.
- Commitment creation and lifecycle.
- Guest verification and management access.
- Commitment modification.
- Cancellation and in-flight payment handling.
- Failed collection recovery.
- Notifications and receipts.
- Web or native mobile payment behavior.
- Localization, accessibility, or privacy requirements.

All changes must follow the governance and versioning rules defined in `00-governance/`.

---

**End of Document**

**Document Status:** Proposed  
**Document Version:** 1.0.0  
**Next Review:** Following validation of CamPay recurring capabilities, weekly collection scheduling, guest verification, commitment lifecycle, modification, and cancellation rules.
