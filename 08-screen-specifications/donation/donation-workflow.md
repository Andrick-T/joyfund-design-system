# Donation Workflow

**Document ID:** `JF-DON-001`  
**Version:** `1.0.0`  
**Status:** Draft for Review  
**Classification:** Workflow  
**Access:** Public / Guest  
**Authentication:** Not Required  
**Platforms:** Web and Native Mobile  
**Primary Currency:** XAF  
**Languages:** French and English

---

## 1. Purpose and Scope

This specification defines the user experience for making a donation to a JoyFund campaign.

The donation workflow is a single cross-platform experience shared by the Web application and the Native Mobile application. It consists of four main stages:

1. Contribution
2. Donor Information
3. Payment
4. Confirmation

The workflow supports one-time and recurring contributions, provided the required payment capabilities are available and verified.

Donors must be able to complete eligible donations without creating a JoyFund account or signing in. Account creation may be offered after a successful donation, but it must remain optional.

This document defines the user-facing structure, interactions, validation behavior, states, and platform adaptations. It does not define backend APIs, payment-provider integration contracts, database structures, or visual design tokens.

### 1.1 In Scope

- Entry into the donation workflow from a public campaign.
- Selection of contribution type and amount.
- Collection of minimum donor information.
- Presentation and selection of available payment methods.
- Payment authorization and processing feedback.
- Successful, pending, failed, cancelled, and uncertain payment states, where applicable.
- Receipt access, subject to validated delivery and retrieval capabilities.
- Optional account creation after a successful donation.
- Recurring contribution setup, where supported by the active payment configuration.
- Web and Native Mobile adaptations.
- Accessibility, localization, privacy, and acceptance requirements.

### 1.2 Out of Scope

- Authenticated donor workspace and donation history.
- Recurring commitment management after setup, including dedicated modification and cancellation interfaces.
- Campaign creation and administration.
- Payment-provider API and webhook implementation details.
- Refund processing and dispute management.
- Mandatory donor registration or account creation.
- A separate mobile donation backend or independent mobile business workflow.

These capabilities may be referenced where they affect the donation experience, but must be specified in their respective documents.

---

## 2. Experience Principles

### 2.1 No Account Barrier

A guest donor must be able to complete an eligible donation without signing in, creating a password, or completing account registration.

Donor information collection must remain separate from account creation.

### 2.2 Financial Clarity

Before initiating payment, donors must understand:

- Which campaign receives the contribution.
- The contribution amount and currency.
- Whether the contribution is one-time or recurring.
- The weekly frequency when recurring is selected.
- The selected payment method.
- Any applicable fee or additional amount, but only when confirmed and relevant.

Recurring contributions must never be presented in a way that could be mistaken for one-time donations.

### 2.3 Minimum Necessary Information

Only information required to process the donation, meet validated operational requirements, or provide an explicitly supported transaction service may be collected.

Every required field must have a clear purpose.

### 2.4 Trustworthy Payment Feedback

The interface must distinguish payment initiation from payment confirmation.

A payment must only be presented as successful after the backend has established the authoritative transaction outcome.

### 2.5 Safe Recovery

A pending or uncertain payment must not trigger an unsafe request to pay again.

The workflow must preserve transaction context and provide a safe way to retrieve its status, where supported.

### 2.6 Platform-Appropriate Consistency

Web and Native Mobile must share the same business rules and four-stage structure while using interaction patterns appropriate to each platform.

### 2.7 Accessible and Localized Experience

All JoyFund-controlled interface content must be available in French and English.

The experience must support accessible navigation, input, validation, and payment status communication.

---

## 3. Entry Points and Preconditions

### 3.1 Entry Points

A donor may enter the workflow from:

- A public Campaign Details page.
- A direct campaign URL.
- A campaign sharing link.
- A campaign QR code.
- A public campaign listing, through the selected campaign.
- The Native Mobile application.

The workflow must preserve the selected campaign context from entry through confirmation.

The donor must not be redirected through the homepage or an authentication screen before donating.

### 3.2 Preconditions

Before allowing the donor to proceed, the application must establish that:

- The campaign exists and can be retrieved.
- The campaign is currently eligible to receive the selected type of contribution.
- The donation amount and currency are valid for the operation.
- The relevant payment configuration is available.
- The selected contribution type is supported for the campaign and payment configuration.

The backend remains authoritative for campaign eligibility, amount constraints, and payment capabilities.

### 3.3 Campaign Unavailability

If a campaign is no longer accepting contributions:

- The application must prevent a new payment from being initiated.
- The donor must receive a clear explanation.
- The selected campaign context should remain identifiable.
- The interface may provide a safe return to campaign discovery or another relevant public destination.

Campaign Unavailable is a contextual UI state, not an additional donation step or a separate donation page.

---

## 4. Workflow Overview

### 4.1 Main Stages

| Stage | Name              | Purpose                                                                     |
| ----- | ----------------- | --------------------------------------------------------------------------- |
| 1     | Contribution      | Select the contribution type and amount                                     |
| 2     | Donor Information | Provide the minimum information required for the donation                   |
| 3     | Payment           | Review financial details, select an available method, and authorize payment |
| 4     | Confirmation      | Communicate the verified outcome and provide relevant next actions          |

The four stages are the only main stages of the donation workflow.

Payment-provider handoffs, phone authorization, verification, and recovery interactions are subordinate interactions or states. They must not be represented as additional mandatory product stages.

### 4.2 Workflow Diagram

```mermaid
flowchart TD
    A["Public Campaign"] --> B["1. Contribution"]
    B --> C["2. Donor Information"]
    C --> D["3. Payment"]
    D --> E{"Authoritative payment outcome"}

    E -->|Success| F["4. Confirmation: Successful"]
    E -->|Pending| G["Payment Pending"]
    E -->|Failure| H["Payment Failed"]
    E -->|Unknown| I["Outcome Uncertain"]
    E -->|Cancelled| J["Payment Cancelled"]

    G --> K["Retrieve or Verify Status"]
    I --> K
    K --> E

    H --> L["Safe Recovery or Retry"]
    L --> D

    F --> M["Optional Account Creation"]
    F --> N["Return to Campaign or Leave"]
```

### 4.3 Progress Indication

The workflow should communicate the current stage and the overall four-stage structure.

- The active stage must be visually identifiable.
- Completed stages may be indicated where this helps orientation.
- Payment processing states must not be counted as additional stages.
- The progress indicator must remain understandable on narrow mobile screens.
- Progress must not imply that payment has succeeded before authoritative confirmation.

---

## 5. Step One — Contribution

### 5.1 Purpose

Allow the donor to select the type and amount of contribution for the selected campaign.

### 5.2 Campaign Context

The campaign must remain identifiable during the workflow.

Where space permits, show a compact campaign context containing relevant information such as:

- Campaign image.
- Campaign title.
- Beneficiary or organizing institution, when available and appropriate.

The campaign context must not compete visually with the amount and contribution controls.

### 5.3 Contribution Type

The donor may choose between:

**One-Time Contribution**

A single contribution that does not establish a recurring commitment.

**Recurring Contribution**

A contribution intended to repeat at the supported frequency. The initial intended frequency is weekly.

One-time contribution must be selected by default.

Recurring contribution must require an explicit donor choice and must only be available when the campaign and active payment configuration support it.

### 5.4 Amount Selection

The amount interface must support:

- Configured suggested amounts, when provided for the campaign.
- Custom amount entry, where permitted.
- Clear display of the selected amount.
- Clear identification of XAF as the primary currency.
- Inline validation and guidance.
- Preservation of a valid amount when the donor navigates backward or corrects another field.

Suggested amounts must be presented as optional choices, not as required tiers or guaranteed outcomes.

The application must not imply that a particular amount guarantees a specific beneficiary outcome unless that relationship has been verified and approved.

### 5.5 Amount Validation

The amount must be validated against authoritative constraints, including where applicable:

- Numeric validity.
- Positive value.
- Configured minimum and maximum.
- Supported currency precision.
- Payment-provider limits.
- Campaign-specific restrictions.
- Contribution-type restrictions.

Frontend validation should provide immediate guidance. The backend must repeat validation authoritatively before payment initiation.

If an amount is invalid:

- Keep the donor on the Contribution stage.
- Identify the relevant field.
- Explain how to correct the value.
- Preserve the selected contribution type and other valid input.

Exact minimums, maximums, suggested values, and precision rules must come from approved product configuration and backend rules. They must not be invented in the interface specification.

### 5.6 Recurring Contribution Disclosure

When recurring contribution is selected, clearly communicate:

- The amount per installment.
- The weekly frequency.
- That the donor is setting up a recurring commitment rather than making a one-time contribution.
- The recurring nature of future payments.
- Applicable authorization and management information, once verified.

The donor must explicitly confirm the recurring nature of the contribution before payment authorization.

Do not promise automated weekly collection, a specific renewal date, or a precise collection time until the payment provider and backend scheduling capabilities have been validated.

If recurring payments are not available for the selected campaign or payment methods:

- Do not present recurring contribution as a selectable option.
- Explain its unavailability where useful.
- Keep the one-time contribution path available when supported.

### 5.7 Primary and Secondary Actions

Primary action:

- Continue to Donor Information.

Secondary actions:

- Switch between one-time and recurring contribution.
- Return to the campaign, with appropriate handling if the donor has entered information.

The primary action remains unavailable until the selected contribution details pass client-side validation.

---

## 6. Step Two — Donor Information

### 6.1 Purpose

Collect the minimum donor information required to process the selected contribution and provide transaction-related services that JoyFund actually supports.

### 6.2 Field Strategy

The form must follow a minimal-collection approach.

Potential fields include:

| Field                         | Purpose                                                                    | Requirement                                                                                     |
| ----------------------------- | -------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Full name                     | Donor identification where required                                        | Required only when justified by approved transaction or operational requirements                |
| Phone number                  | Payment authorization, provider requirements, or secure transaction access | Required only when necessary for the selected operation                                         |
| Email address                 | Receipt or transaction communication                                       | Optional by default; required only if a validated feature or provider requirement depends on it |
| Public attribution preference | Control whether donor identity is displayed publicly                       | Not included unless the product explicitly validates this requirement                           |

The final required-field configuration must be confirmed against the active payment integration, receipt capabilities, and approved operational requirements.

The interface must not make all candidate fields mandatory by default.

### 6.3 Form Behavior

The form must:

- Clearly identify required and optional fields.
- Use appropriate input types and labels.
- Provide contextual explanations where the purpose of a field may not be obvious.
- Validate formats before allowing progression.
- Display validation feedback adjacent to the relevant field.
- Preserve valid information when navigating backward.
- Avoid requesting a password or account credentials.
- Avoid implying that donor information creates a JoyFund account.

Where a field is not needed for the selected payment method or operation, it should not be collected solely for convenience.

### 6.4 Phone Number

If a phone number is required:

- Use the shared Phone Input component.
- Support the approved country-code and formatting behavior.
- Do not assume that every donor uses a Cameroonian phone number.
- Validate the value according to the requirements of the selected payment method.
- Explain any payment-specific phone-number requirement.

Phone verification must not be introduced as a general account-registration step. Any required provider or transaction verification must remain within the donation process.

### 6.5 Email Address

If email is collected:

- Explain its purpose, such as receipt or transaction communication, when applicable.
- Do not promise email delivery until the corresponding service is implemented and validated.
- Do not require an email address merely because a receipt exists.
- Apply the approved privacy and consent rules.

### 6.6 Consent and Privacy Information

The interface must provide access to relevant privacy information and collect explicit consent only where required by approved legal and product requirements.

Do not combine transaction processing requirements with optional marketing consent.

Optional communications must not be preselected or treated as a condition for donating.

### 6.7 Primary and Secondary Actions

Primary action:

- Continue to Payment.

Secondary actions:

- Return to Contribution.
- Correct entered information.

The primary action remains unavailable while required fields contain invalid or incomplete values.

---

## 7. Step Three — Payment

### 7.1 Purpose

Allow the donor to review the complete financial details, select a supported payment method, and authorize the payment operation.

### 7.2 Financial Summary

The Payment stage must display a clear summary before the donor initiates payment.

The summary must include:

- Campaign identity.
- Contribution amount.
- Currency.
- Contribution type.
- Weekly frequency, when recurring.
- Selected payment method, once selected.
- Any applicable fee or additional amount, only when its value and treatment are confirmed.

For recurring contributions, the summary must distinguish the amount of each installment from a one-time total.

Do not invent fees, taxes, totals, or payment schedule details.

The donor must be able to return to an earlier stage to correct the contribution or donor information before payment is initiated.

### 7.3 Payment Provider

CamPay is the intended payment provider.

The interface must reflect the methods and capabilities actually supported by the active CamPay integration and merchant configuration.

### 7.4 Intended Payment Methods

The target payment ecosystem includes:

- MTN Mobile Money.
- Orange Money.
- Bank cards.

These are intended methods, not a guarantee that every method is operational.

The application must retrieve or otherwise use authoritative availability information for the current operation.

Availability may depend on:

- Provider configuration.
- Merchant configuration.
- Transaction currency.
- Contribution type.
- Recurring-payment capability.
- Temporary provider availability.
- Applicable transaction restrictions.

Only methods available for the current operation may be selectable.

A method that supports one-time payments must not automatically be presented as supporting recurring payments.

If no compatible payment method is available:

- Do not allow payment initiation.
- Explain that payment is currently unavailable.
- Preserve the contribution context.
- Provide a safe way to return or try again later.

### 7.5 Payment Method Selection

The donor must be able to identify the available methods and select one.

The selected method must be clearly distinguished from unselected methods.

The interface must not:

- Display unavailable methods as active choices.
- Imply that all methods have identical authorization steps.
- Assume that the donor's phone number is the payment number unless the method and flow establish that.
- Store or expose sensitive payment credentials unnecessarily.

Payment-method-specific instructions must be displayed only when they are confirmed for the active integration.

### 7.6 Recurring Payment Authorization

For recurring contributions, the Payment stage must clearly explain the authorization being requested.

Before authorization, the donor must be able to review:

- The amount per installment.
- The weekly frequency.
- The recurring nature of the commitment.
- The selected payment method.
- Relevant terms and cancellation information, once the operational policy and management mechanism are confirmed.

The donor must provide explicit authorization for the recurring arrangement.

Do not treat a successful initial payment as proof that future automated collections are configured unless the backend confirms that the recurring commitment has been successfully established.

The interface must distinguish, where applicable:

- Authorization accepted.
- Initial payment successful.
- Recurring commitment activated.
- Authorization pending or unresolved.
- Authorization failed.

The exact sequence depends on the validated provider and backend capabilities.

### 7.7 Payment Initiation

When the donor confirms the payment action:

1. The application submits the donation details to the backend.
2. The backend validates campaign eligibility, amount, currency, contribution type, payment method, and donor authorization.
3. The backend creates or identifies the corresponding donation and payment attempt.
4. The backend initiates the provider operation.
5. The application displays the appropriate processing or donor-action state.
6. The donor completes any required provider authorization.
7. The backend verifies the transaction outcome using authoritative provider information.
8. The application retrieves and displays the verified outcome.

The client must not determine transaction success from a button press, redirect, provider page closure, animation, or unverified client response.

### 7.8 Duplicate Submission Protection

While a payment operation is being initiated or resolved:

- Disable or otherwise protect the primary payment action against repeated submission.
- Communicate that the operation is in progress.
- Preserve the transaction context.
- Do not create a new financial operation merely because the donor repeats an action or refreshes the interface.

Backend idempotency and transaction reconciliation are mandatory safeguards. The exact mechanism belongs to the payment architecture.

### 7.9 Payment States

The Payment stage must support the following states as applicable:

| State                   | User-facing meaning                                                    | Expected behavior                                               |
| ----------------------- | ---------------------------------------------------------------------- | --------------------------------------------------------------- |
| Ready                   | Payment has not been initiated                                         | Allow review and selection                                      |
| Initiating              | The payment request is being submitted                                 | Prevent duplicate submission                                    |
| Awaiting donor action   | The donor must complete an authorization step                          | Explain the required action                                     |
| Processing              | The operation is being resolved                                        | Communicate progress without implying success                   |
| Pending                 | The provider has not yet confirmed the final result                    | Preserve reference and support status retrieval                 |
| Successful              | The backend has verified success                                       | Proceed to successful confirmation                              |
| Failed                  | The backend has verified failure                                       | Explain the result and provide safe recovery                    |
| Cancelled               | The operation has been cancelled, where supported                      | Explain that the donation was not completed                     |
| Outcome uncertain       | The final transaction outcome cannot yet be established                | Reconcile or retrieve status; do not prompt immediate repayment |
| Temporarily unavailable | The provider or payment service cannot currently process the operation | Preserve context and explain the next safe action               |

A pending or uncertain state must never be represented as successful.

### 7.10 Provider Handoff and Return

If the payment method requires an external provider interface:

- Explain that the donor is being redirected or handed off to complete payment.
- Use the provider's validated integration behavior.
- Return the donor to the relevant donation context where supported.
- Retrieve the authoritative transaction status after return.
- Do not treat the return itself as proof of success.

On Native Mobile, the integration must use the supported native handoff mechanism. The user must be able to return to JoyFund without losing the transaction context.

### 7.11 Recovery and Retry

A retry may be offered only when the backend has established that the previous attempt failed or that a new attempt is safe.

For pending or uncertain outcomes:

- Preserve the original transaction reference.
- Offer status retrieval or a clear waiting instruction.
- Do not initiate another payment automatically.
- Do not encourage the donor to pay again while the original outcome remains unresolved.

When a confirmed failure allows retry:

- Preserve the campaign, contribution type, amount, and valid donor information.
- Explain whether the donor must reselect a payment method.
- Follow backend rules for creating or reusing a payment attempt.

---

## 8. Step Four — Confirmation

### 8.1 Purpose

Communicate the verified donation outcome and provide the donor with appropriate next actions.

The Confirmation stage is the final stage of the workflow, but its content and actions depend on the authoritative transaction state.

### 8.2 Successful Donation

Display a successful confirmation only after the backend has verified the relevant payment outcome.

The successful confirmation should include, when available:

- A clear success message.
- Campaign identity.
- Confirmed contribution amount and currency.
- Contribution type.
- Weekly frequency, when recurring.
- Transaction reference, where appropriate.
- Receipt access, if supported.
- A relevant next action, such as returning to the campaign.

For recurring contributions, distinguish clearly between:

- A successful initial payment, if one occurred.
- A successfully established recurring commitment.
- Future installments, which may be scheduled or eligible for processing only if confirmed by the backend.

Do not display a recurring commitment as active solely because an authorization screen was completed.

### 8.3 Pending Confirmation

When payment remains pending:

- State clearly that the payment has not yet been confirmed.
- Avoid success language, success iconography, or messaging that implies completion.
- Display a transaction reference when available.
- Explain whether the donor should wait or retrieve the status.
- Preserve the original transaction context.
- Avoid prompting another payment while the outcome is unresolved.

The donor must be able to understand that the result is not yet final.

### 8.4 Failed Payment

When failure is authoritatively confirmed:

- Explain that the donation was not completed.
- Avoid implying that funds were successfully collected.
- Provide a safe retry path when supported.
- Preserve the campaign and contribution context.
- Explain any action the donor needs to take, if known.

A retry must follow backend transaction rules and must not duplicate a successful or unresolved operation.

### 8.5 Cancelled Payment

If the provider or payment flow supports a confirmed cancellation state:

- Explain that the payment operation was cancelled.
- Do not present the donation as successful.
- Preserve the donation context where a safe retry is possible.
- Distinguish cancellation of the payment attempt from cancellation of a recurring commitment.

### 8.6 Uncertain Outcome

When the final outcome cannot yet be determined:

- Explain that JoyFund cannot currently confirm the payment result.
- Display the original transaction reference when available.
- Provide a status-check or safe follow-up mechanism when supported.
- Do not automatically initiate a new payment.
- Avoid language suggesting either success or failure until resolved.

### 8.7 Receipt Access

Receipt access must not depend on creating a JoyFund account.

The Confirmation stage should provide a receipt access area when a receipt is available.

However, the exact delivery and retrieval channels remain conditional on validated capabilities.

Potential channels such as email delivery, direct download, or secure retrieval must not be promised until they are implemented and approved.

If a receipt is not yet available:

- Do not display a broken or non-functional receipt action.
- Explain its availability status where useful.
- Provide an appropriate next step only if one is supported.

Receipt content, identifiers, and financial details must be generated from authoritative transaction data.

### 8.8 Optional Account Creation

After a successful donation, JoyFund may invite the donor to create an account.

This invitation must:

- Remain optional.
- Never block access to the successful confirmation.
- Never be required to access an available receipt.
- Not imply that the donation is incomplete without registration.
- Clearly distinguish account creation from the completed donation.

The donor must be able to leave the workflow or return to public campaign browsing without creating an account.

---

## 9. Navigation and State Preservation

### 9.1 Backward Navigation

Where safe, the donor may navigate to a previous stage to correct information.

The workflow should preserve:

- Selected campaign.
- Contribution type.
- Valid contribution amount.
- Valid donor information.
- Other non-sensitive selections that remain valid.

The application must revalidate information when returning to a stage if campaign or payment conditions may have changed.

### 9.2 Payment Boundary

Once a payment operation has been initiated, backward navigation must not silently discard or invalidate the transaction.

If the donor attempts to leave or restart the workflow while payment is unresolved:

- Explain that the payment status may still be processing.
- Preserve the transaction reference and context.
- Avoid creating a second payment operation.
- Provide a safe way to return to status information where supported.

### 9.3 Abandonment

If the donor attempts to leave before payment initiation, the application may preserve non-sensitive workflow input for the current session where appropriate.

The interface should not imply that a donation has been created or completed merely because the donor entered information.

Sensitive payment credentials must not be retained in client-side workflow state beyond what the validated provider integration requires.

### 9.4 Session and Interruption Recovery

If the browser or mobile application is closed, refreshed, backgrounded, or interrupted during payment:

- The application must retrieve the existing transaction state where supported.
- It must not assume that the payment failed.
- It must not automatically initiate another payment.
- It must show the most recent authoritative status available.
- It must provide a safe next action based on that status.

---

## 10. Web and Native Mobile Adaptation

The business rules, stage definitions, payment states, validation requirements, and financial disclosures are shared across platforms.

The presentation and interaction model must be adapted to each platform.

### 10.1 Web

The Web experience should:

- Use a clear four-stage workflow layout.
- Keep campaign context visible without overwhelming the form.
- Use a responsive content width appropriate to the task.
- Provide a visible progress indication.
- Support browser navigation without silently losing valid input.
- Handle external provider redirects and return navigation safely.
- Present validation feedback close to the relevant controls.
- Keep the financial summary prominent in the Payment stage.

At narrow viewport widths, the layout must prioritize the amount, essential form fields, payment action, and status feedback.

### 10.2 Native Mobile

The Native Mobile experience should:

- Use native navigation and interaction conventions.
- Keep the current stage and primary action easy to understand.
- Adapt the progress indication to limited screen space.
- Use suitable numeric, telephone, and email keyboards.
- Keep important financial information visible before payment authorization.
- Support provider handoff and return without losing transaction context.
- Handle application backgrounding and restoration safely.
- Avoid reproducing the Web layout as a compressed desktop form.

The mobile workflow must remain task-focused and must not introduce additional navigation destinations for the four donation stages.

### 10.3 Shared Components

The workflow should reuse approved shared components where applicable, including:

- Amount Input.
- Phone Input.
- Text and email inputs.
- Selection controls.
- Form validation patterns.
- Progress indicators.
- Status indicators.
- Alerts and loading states.
- Confirmation and error feedback patterns.

Platform-specific component implementations may differ while preserving equivalent meaning and behavior.

---

## 11. Accessibility

The donation workflow must support accessible completion from beginning to end.

Requirements include:

- All fields have persistent, programmatically associated labels.
- Required and optional fields are clearly identified in text, not color alone.
- Keyboard navigation is supported on Web.
- Native screen readers can identify controls, labels, errors, and status changes.
- Focus moves predictably when progressing between stages and when validation fails.
- Payment status changes are announced accessibly without overwhelming the user with repeated announcements.
- Color contrast meets the project's accessibility requirements.
- Touch targets are appropriate for Native Mobile.
- Amounts and currency are announced in an understandable format.
- Error messages explain the problem and how to correct it.
- Time-sensitive or pending states do not rely solely on animation.

---

## 12. Localization and Content

### 12.1 Languages

All JoyFund-controlled content must support French and English from launch.

This includes:

- Stage names and progress labels.
- Field labels and helper text.
- Validation messages.
- Contribution type and frequency disclosures.
- Payment method instructions.
- Processing and transaction status messages.
- Confirmation and failure messages.
- Receipt availability information.
- Optional account creation invitation.

### 12.2 Monetary Formatting

XAF is the primary currency.

Amounts must use the approved localized formatting conventions. The interface must not rely on ambiguous decimal or thousands separators.

The currency must remain identifiable wherever an amount is shown.

### 12.3 Content Ownership

JoyFund controls its interface copy and translations.

Provider-generated content may be displayed where required by the validated payment integration. It must not replace JoyFund's responsibility to explain the donation and transaction state.

### 12.4 Translation Fallback

If campaign content is unavailable in the selected language, use the approved campaign-content fallback behavior.

The donation interface itself must not silently fall back to an unrelated language.

---

## 13. Privacy and Financial Trust

The workflow must protect donor information and communicate financial actions transparently.

Requirements:

- Collect only information necessary for the operation or a validated service.
- Explain why sensitive or unexpected information is requested.
- Do not expose private donor information in public campaign content.
- Do not include sensitive personal or payment information in URLs, analytics events, or client-visible error details.
- Do not store sensitive payment credentials unnecessarily.
- Keep transaction references and receipt access appropriately protected.
- Separate optional marketing consent from transaction processing.
- Do not require account creation to donate or access an available receipt.
- Do not claim payment success before backend verification.
- Do not imply that cancellation of a recurring commitment refunds already executed transactions.

Public donor attribution and anonymity behavior must follow the separately approved campaign and privacy rules. This workflow must not invent a public anonymity feature or default.

---

## 14. Analytics

Analytics should help JoyFund understand workflow completion and friction without collecting unnecessary personal or payment data.

Potential events include:

| Event                                  | When it occurs                                       |
| -------------------------------------- | ---------------------------------------------------- |
| `donation_workflow_started`            | The donor enters the workflow                        |
| `donation_contribution_selected`       | The donor selects contribution type and amount       |
| `donation_donor_information_completed` | The donor completes the information stage            |
| `donation_payment_method_selected`     | The donor selects an available method                |
| `donation_payment_initiated`           | A payment attempt is initiated                       |
| `donation_payment_pending`             | The verified transaction state is pending            |
| `donation_payment_succeeded`           | The backend confirms success                         |
| `donation_payment_failed`              | The backend confirms failure                         |
| `donation_payment_outcome_uncertain`   | The outcome cannot yet be established                |
| `donation_receipt_accessed`            | An available receipt is accessed                     |
| `donation_account_creation_selected`   | The donor chooses the optional account-creation path |

Analytics implementation must:

- Avoid collecting full names, phone numbers, email addresses, payment credentials, or receipt contents.
- Use approved identifiers and privacy-safe event properties.
- Distinguish one-time and recurring contribution types without exposing unnecessary donor data.
- Record payment outcomes only from authoritative application state.
- Follow the project's consent and analytics policy.

The event names are proposed conventions and must be aligned with the approved analytics taxonomy before implementation.

---

## 15. Acceptance Criteria

The donation workflow is ready for design handoff when the following criteria are satisfied.

### 15.1 Entry and Structure

- [ ] A donor can start from an eligible public campaign without authentication.
- [ ] The selected campaign remains identifiable throughout the workflow.
- [ ] The workflow contains exactly four main stages: Contribution, Donor Information, Payment, and Confirmation.
- [ ] Payment-provider handoffs and payment states are not represented as additional main stages.

### 15.2 Contribution

- [ ] One-time contribution is selected by default.
- [ ] Configured suggested amounts are displayed when available.
- [ ] Custom amount entry is available where permitted.
- [ ] The selected amount and currency are clear.
- [ ] Amount constraints are validated against authoritative rules.
- [ ] Recurring contribution is offered only when supported.
- [ ] Weekly frequency and recurring commitment are clearly disclosed.
- [ ] Recurring contribution requires explicit donor choice and authorization.

### 15.3 Donor Information

- [ ] The form collects only the minimum information required for the selected operation.
- [ ] Required and optional fields are clearly distinguished.
- [ ] Each required field has a justified purpose.
- [ ] Field validation is clear and actionable.
- [ ] Valid information is preserved when navigating backward.
- [ ] No password or account registration is required.

### 15.4 Payment

- [ ] The donor sees a financial summary before initiating payment.
- [ ] Only payment methods available for the current operation are selectable.
- [ ] One-time and recurring payment capabilities are distinguished.
- [ ] Payment initiation is protected against duplicate submissions.
- [ ] Provider handoff and return preserve transaction context.
- [ ] Payment success is displayed only after authoritative verification.
- [ ] Pending and uncertain outcomes do not prompt unsafe repayment.
- [ ] Confirmed failures provide a safe recovery path.

### 15.5 Confirmation

- [ ] Successful confirmation reflects the verified transaction outcome.
- [ ] Pending, failed, cancelled, and uncertain outcomes are clearly distinguished where supported.
- [ ] A receipt does not require account creation.
- [ ] Receipt delivery channels are displayed only when supported.
- [ ] Account creation remains optional and does not block confirmation.
- [ ] Recurring setup is not presented as active unless the backend confirms activation.

### 15.6 Cross-Platform, Accessibility, and Privacy

- [ ] Web and Native Mobile share the same business rules.
- [ ] Layout and interaction are adapted to each platform.
- [ ] The workflow supports French and English.
- [ ] Inputs, errors, progress, and payment states are accessible.
- [ ] Sensitive donor and payment information is not exposed through public interfaces or analytics.
- [ ] Transaction recovery does not create duplicate payment operations.

---

## 16. Dependencies and Validation Boundaries

The following items must be confirmed before the corresponding interface behavior is presented as an operational guarantee.

| Dependency                      | Required validation                                                                                         | UX constraint until validated                                                        |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| CamPay payment methods          | Confirm enabled MTN Mobile Money, Orange Money, and card methods for the merchant configuration             | Display methods dynamically; do not imply universal availability                     |
| Recurring payment capability    | Confirm supported methods, authorization model, scheduling, and recurring collection behavior               | Keep recurring contribution conditional                                              |
| Weekly schedule semantics       | Confirm when the first and subsequent installments are initiated and how dates are calculated               | Do not invent next-payment dates or exact collection times                           |
| Initial recurring payment       | Confirm whether authorization includes an initial charge and how activation is represented                  | Distinguish initial payment from commitment activation                               |
| Donor information requirements  | Confirm provider, legal, and operational field requirements                                                 | Use minimum collection; do not make candidate fields mandatory without justification |
| Receipt generation              | Confirm receipt content, generation timing, and authoritative source                                        | Do not present a receipt as available before it exists                               |
| Receipt delivery and retrieval  | Confirm email, download, or secure retrieval capabilities                                                   | Do not promise an unimplemented delivery channel                                     |
| Guest transaction access        | Confirm the secure mechanism for retrieving donation or recurring-commitment information without an account | Do not expose records through guessable or public identifiers                        |
| Recurring commitment management | Confirm secure access, modification capabilities, and immediate cancellation behavior                       | Do not promise unsupported management actions                                        |
| Fees and additional charges     | Confirm whether any fee applies and how it is represented                                                   | Do not invent fees or totals                                                         |
| Campaign-specific amount rules  | Confirm suggested amounts, minimums, maximums, and restrictions                                             | Use only configured and authoritative values                                         |

### 16.1 Payment Integrity Requirements

The following are non-negotiable experience dependencies:

- Backend validation must be authoritative.
- Payment initiation must be idempotent.
- Provider callbacks or status responses must be verified by the backend.
- Client-side redirects or animations must never establish payment success.
- Pending and uncertain transactions must be reconciled before a new payment is initiated.
- Donation, payment attempt, and recurring commitment states must remain distinguishable.

### 16.2 Recurring Commitment Policy Boundary

The intended product policy is that cancellation of a recurring commitment stops future installments immediately.

This does not automatically refund previously executed transactions. A payment already initiated may require separate status resolution.

The recurring management experience must communicate these consequences clearly. It is not part of the four-stage donation setup workflow.

---

## 17. Related References

- `02-information-architecture/screen-inventory.md`
- `02-information-architecture/sitemap.md`
- `02-information-architecture/navigation-model.md`
- `03-user-experience/user-journeys/guest-donation.md`
- `03-user-experience/user-journeys/user-flows/guest-one-time-donation.md`
- `03-user-experience/user-journeys/user-flows/guest-recurring-donation.md`
- `03-user-experience/user-journeys/user-flows/payment-processing.md`
- `07-patterns-and-templates/donation-experience.md`
- `07-patterns-and-templates/recurring-donation-management.md`
- `06-components/inputs-and-forms/amount-input.md`
- `06-components/inputs-and-forms/phone-input.md`
- `06-components/inputs-and-forms/form-validation.md`
- `06-components/data-display/progress-indicators.md`
- `06-components/data-display/status-indicators.md`
- `06-components/feedback/alerts.md`
- `06-components/feedback/loading-states.md`

---

**End of specification**
