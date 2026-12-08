# JF-DON-001 — Guest Donation Workflow (Mobile)

## 1. Purpose

The Guest Donation Workflow allows visitors to make donations to eligible JoyFund campaigns without creating an account or signing in.

The mobile workflow provides a focused, native donation experience consisting of four sequential steps:

1. Contribution
2. Donor Information
3. Payment
4. Confirmation

The workflow supports one-time donations by default and recurring contributions when the backend and payment provider support the requested configuration.

The mobile implementation follows the shared donation business rules and transaction lifecycle defined for JoyFund. Its navigation, layout, input controls, and payment interactions are adapted to native iOS and Android conventions.

## 2. Entry Point

The primary entry point is the **Donate** action on `JF-MOB-003 — Campaign Details`.

The workflow is available to visitors without authentication.

The selected campaign must remain associated with the donation throughout the process. Its identity should remain visible in the workflow so that donors can maintain context.

The donation workflow opens as a dedicated experience, separate from the regular public and authenticated application navigation.

## 3. Workflow Structure

The donation workflow consists of four sequential steps:

| Step | Screen            | Purpose                                                                 |
| ---- | ----------------- | ----------------------------------------------------------------------- |
| 1    | Contribution      | Select the donation amount and contribution type.                       |
| 2    | Donor Information | Provide the information required to process the donation.               |
| 3    | Payment           | Review the donation and complete the payment process.                   |
| 4    | Confirmation      | Display the verified donation result and available receipt information. |

The workflow must prevent navigation directly to future steps before the required information and operations from previous steps have been completed.

The interface must preserve entered information when navigating backward, provided that doing so does not conflict with an ongoing or completed payment operation.

## 4. Mobile Workflow Navigation

### 4.1 Dedicated Donation Experience

The donation workflow uses a dedicated mobile layout.

During the workflow:

- The regular donor bottom navigation is hidden.
- Public application navigation elements are not displayed as primary navigation.
- The campaign context is preserved.
- Navigation controls are limited to actions relevant to the current donation step.

This separation reduces accidental exits and helps donors complete the transaction without unnecessary navigation distractions.

### 4.2 Back Navigation

A native back action is available where appropriate.

The donor may return to a previous step when the operation is transactionally safe.

The interface must not allow backward navigation to interrupt an active payment operation or create uncertainty about the transaction result.

Leaving the workflow before payment initialization must not create a donation transaction or initiate a payment.

### 4.3 Progress Indicator

A compact native progress indicator displays the four workflow steps:

1. Contribution
2. Donor Information
3. Payment
4. Confirmation

The current step must be visually distinguishable.

Previously completed steps may be represented as completed. Future steps must remain visually inactive.

The progress indicator is informational and must not provide unrestricted direct navigation between steps.

## 5. Step 1 — Contribution

The Contribution step allows the donor to configure the intended donation.

### 5.1 Campaign Context

Display the identity of the selected campaign, including:

- Campaign title.
- Campaign image when available.

The campaign identity must remain consistent with the campaign selected on Campaign Details.

### 5.2 Donation Amount

The donor can select a suggested contribution amount or enter a custom amount.

Suggested amounts must come from the campaign or system configuration. The interface must not invent suggested values.

The amount input must:

- Display the applicable currency.
- Accept valid monetary input.
- Provide clear validation feedback.
- Prevent progression when the amount is invalid or outside the accepted limits.

The supported currency and amount constraints must follow the backend donation rules.

### 5.3 Contribution Type

The donor can select between:

- **One-time**
- **Recurring**

One-time is selected by default.

Recurring is displayed only when recurring contributions are supported for the selected campaign and the backend/payment integration can process the requested configuration.

For recurring contributions:

- The V1 frequency is Weekly.
- The frequency must be clearly displayed.
- The interface must not offer unsupported frequency options.

The availability of recurring contributions must reflect actual system capabilities rather than a purely visual selection.

### 5.4 Continue Action

The **Continue** action validates the contribution configuration and proceeds to Donor Information.

The selected amount, currency, contribution type, frequency when applicable, and campaign context must be preserved throughout the workflow.

## 6. Step 2 — Donor Information

The Donor Information step collects the information required to process the donation.

### 6.1 Form Structure

The form must remain short and focused.

Only information required by the donation process should be requested.

The interface must not introduce additional profile fields, unnecessary personal information, or mandatory account credentials.

### 6.2 Guest Donor Information

Visitors can provide the required donor information without creating an account.

Account registration, password creation, and sign-in must not be prerequisites for completing a donation.

### 6.3 Authenticated Donors

When an authenticated donor enters the workflow, existing information may be prefilled when usable data is available.

The donor must be able to review and correct prefilled information where the workflow permits it.

### 6.4 Validation

The form must:

- Validate required fields.
- Validate applicable field formats.
- Display validation messages near the corresponding fields.
- Preserve valid information when correcting errors.
- Prevent progression when required information is invalid.

Validation rules must follow the backend donation requirements.

### 6.5 Continue Action

The **Continue** action validates the donor information and proceeds to Payment.

The selected campaign and contribution configuration must remain unchanged.

## 7. Step 3 — Payment

The Payment step allows the donor to review the donation and initiate payment through Campay.

### 7.1 Donation Summary

Display a clear summary containing:

- Campaign name.
- Contribution amount.
- Currency.
- Contribution type.
- Contribution frequency when applicable.

The donor must be able to verify the intended donation before initiating payment.

### 7.2 Financial Breakdown

Display the applicable financial information:

- Donation amount.
- Payment fees, when provided by the system.
- Total payable amount, when available and reliably calculated.

The interface must not invent fees, calculate unsupported charges, or display an assumed final amount.

All displayed financial values must remain consistent with the transaction information supplied by the backend and payment integration.

### 7.3 Payment Methods

Campay is the payment provider for V1.

The supported payment method categories are:

- MTN Mobile Money.
- Orange Money.
- Card.

Only payment methods actually available for the selected contribution type and supported by the current Campay integration may be displayed.

A payment method that does not support the selected contribution configuration must not be offered.

The availability of payment methods must be based on the actual provider and backend capabilities.

### 7.4 Payment Confirmation Action

The payment confirmation action initiates the payment process through the appropriate backend integration.

Before submission, the interface must ensure that:

- The contribution configuration is valid.
- The donor information is valid.
- A compatible payment method has been selected.
- The displayed financial summary corresponds to the intended transaction.

The interface must prevent repeated submissions while a payment initialization or submission operation is in progress.

## 8. Payment Provider Interaction

Payment interactions must adapt to the selected payment method and the Campay integration.

### 8.1 MTN Mobile Money

When MTN Mobile Money is selected, the interface follows the payment authorization and instruction process supported by Campay.

The donor must receive clear instructions about any action required to authorize the payment.

The interface must distinguish between payment initiation, donor authorization, provider processing, and final transaction confirmation.

### 8.2 Orange Money

When Orange Money is selected, the interface follows the payment authorization and instruction process supported by Campay.

Instructions must clearly communicate any action required from the donor.

The interface must not assume that initiating the payment means the transaction has succeeded.

### 8.3 Card Payments

When Card is selected, the payment interaction follows the secure payment flow supported by the Campay integration.

Card information must be handled through the approved payment provider interface or secure integration.

The JoyFund application must not introduce unsupported card-data collection or storage mechanisms.

### 8.4 Payment State Handling

The workflow must distinguish between the following payment states:

| State                           | Expected Interface Behavior                                                     |
| ------------------------------- | ------------------------------------------------------------------------------- |
| Initializing                    | Indicate that payment initialization is in progress.                            |
| Awaiting Action                 | Explain the action required from the donor.                                     |
| Pending                         | Inform the donor that the payment is still being processed.                     |
| Successful                      | Proceed to the successful confirmation state after backend verification.        |
| Failed                          | Explain that the payment failed and provide a safe retry path when appropriate. |
| Cancelled                       | Inform the donor that the payment was cancelled.                                |
| Outcome Uncertain               | Explain that the result must be verified before another payment attempt.        |
| Provider or Network Unavailable | Display an understandable error and preserve the donation context.              |

The application must use actual transaction and provider states.

A timeout, interrupted connection, or missing provider response must not automatically be interpreted as payment failure or success.

## 9. Payment Recovery and Duplicate Prevention

Payment recovery must protect donors from accidental duplicate payments and inconsistent transaction states.

### 9.1 Duplicate Submission Prevention

The implementation must:

- Prevent repeated payment submissions while an operation is in progress.
- Use backend-supported idempotency or equivalent duplicate-prevention mechanisms.
- Avoid automatically creating a second payment attempt when the first attempt has an uncertain result.
- Preserve the original transaction context while its result is being verified.

### 9.2 Failed Payments

When a payment is confirmed as failed, the interface may allow the donor to retry through a safe payment flow.

The retry action must not create duplicate successful transactions.

The donor must be able to review the payment method and donation summary before retrying.

### 9.3 Cancelled Payments

When the payment provider or donor cancels the payment, the interface must display the corresponding result.

The donor may return to the appropriate workflow step or leave the workflow.

The interface must not display a successful donation confirmation.

### 9.4 Uncertain Payment Outcomes

When the payment result cannot be determined immediately:

- Display an explicit pending or verification message.
- Preserve the transaction reference and context when available.
- Avoid presenting the donation as successful.
- Avoid presenting the donation as definitively failed without confirmation.
- Prevent an unsafe second payment attempt.
- Allow the system to retrieve or verify the transaction result through the supported backend process.

The donor must receive clear feedback explaining that the payment result is not yet confirmed.

## 10. Step 4 — Confirmation

The Confirmation step communicates the final donation result.

The interface must distinguish between a verified successful donation and a donation whose payment remains pending.

### 10.1 Successful Donation

A successful confirmation is displayed only after the backend has verified the transaction as successful.

The screen displays, when available:

- Success confirmation.
- Campaign name.
- Donation amount and currency.
- Transaction reference.
- Transaction date.
- Receipt access.

The success message must be clear and reassuring without introducing unsupported transaction details.

### 10.2 Pending Donation

When the payment remains pending, the interface must communicate that the transaction has not yet been confirmed.

The screen must not use successful donation messaging or imply that the payment has been completed.

The application must reflect subsequent transaction updates when the supported backend process makes them available.

### 10.3 Failed or Cancelled Donation

Failed and cancelled transactions must not be presented as successful confirmations.

The interface must communicate the actual transaction result and provide an appropriate next action when available.

## 11. Receipt Access

A receipt may be accessed after a donation when the backend or receipt service has generated and made it available.

Receipt actions must only be displayed when an actual receipt is available.

Depending on the available receipt format and mobile platform capabilities, the donor may be able to:

- View the receipt.
- Download the receipt.
- Share the receipt through the native sharing interface.

A visitor must be able to access an available receipt without being forced to create an account.

The receipt must correspond to the actual recorded transaction.

The interface must not generate a fabricated receipt or display a receipt action when no receipt exists.

## 12. Optional Account Creation

Account creation is optional and must not interrupt the donation process.

After a successful donation, the application may present an optional account creation opportunity.

The proposal must:

- Appear after successful donation confirmation.
- Clearly communicate that registration is optional.
- Never block access to the donation confirmation.
- Never prevent receipt access.
- Never create an account automatically.
- Allow the donor to dismiss the proposal and leave the workflow.

Declining account creation must not affect the completed donation.

Account creation and authentication must follow the dedicated authentication specifications.

## 13. Screen States and Error Handling

Each workflow step must provide clear loading, validation, and error feedback.

### 13.1 Contribution

Supported states:

- Initial loading when campaign or contribution configuration is being retrieved.
- Contribution form available.
- Invalid amount.
- Unsupported contribution configuration.
- Loading or configuration error.

### 13.2 Donor Information

Supported states:

- Form available.
- Validation errors.
- Submission in progress.
- Information submission error.

### 13.3 Payment

Supported states:

- Payment summary available.
- Payment method selection.
- Payment initialization in progress.
- Awaiting donor action.
- Pending payment.
- Successful payment.
- Failed payment.
- Cancelled payment.
- Uncertain payment outcome.
- Provider unavailable.
- Network error.

### 13.4 Confirmation

Supported states:

- Verified successful donation.
- Pending donation.
- Failed donation.
- Cancelled donation.
- Receipt available.
- Receipt unavailable.
- Confirmation retrieval error.

The interface must preserve the relevant donation context during recoverable errors.

Errors must be communicated in clear language and must not expose unnecessary technical or provider-specific implementation details.

## 14. Navigation and State Preservation

The workflow must preserve the donor's progress when navigating between steps.

The following information must remain associated with the donation:

- Selected campaign.
- Contribution amount.
- Currency.
- Contribution type.
- Frequency when applicable.
- Donor information.
- Selected payment method.
- Transaction reference when available.

Backward navigation is allowed when transactionally safe.

After payment initialization, navigation behavior must account for the actual payment state. The application must not discard an active or uncertain transaction context.

The donor must not be required to restart the entire workflow simply because a secondary screen or provider interaction was interrupted.

## 15. Native Mobile Requirements

The mobile implementation must follow native iOS and Android interaction conventions.

This includes:

- Native screen transitions.
- Native input controls.
- Appropriate keyboard types for monetary and personal information fields.
- Clear focus and validation behavior.
- Native confirmation dialogs where appropriate.
- Native sharing and receipt viewing capabilities when supported.
- Appropriate loading and progress indicators.
- Touch targets suitable for mobile use.
- Platform-consistent payment instructions and error feedback.

The workflow must remain visually and behaviorally consistent across iOS and Android while respecting platform-specific conventions.

The dedicated donation experience must remain focused and free from unnecessary navigation elements.

## 16. Accessibility

The workflow must support:

- Screen reader identification of form fields and controls.
- Accessible labels for payment methods and actions.
- Clear identification of the current workflow step.
- Sufficient contrast between text and background.
- Status communication that does not rely exclusively on color.
- Accessible validation and error messages.
- Logical focus order.
- Appropriate touch target sizes.
- Clear feedback for loading, pending, successful, failed, and cancelled payment states.

Payment instructions and transaction results must remain understandable to users relying on assistive technologies.

## 17. Functional Boundaries

The V1 implementation must respect the following boundaries:

- Visitors can complete donations without authentication.
- Account creation is optional.
- One-time donations are selected by default.
- Recurring contributions are available only when supported by the campaign, backend, and payment integration.
- The recurring frequency is Weekly.
- Suggested donation amounts must come from system or campaign configuration.
- Custom amounts must follow backend validation rules.
- Donor information is limited to what is required to process the donation.
- Campay is the V1 payment provider.
- Supported payment methods include MTN Mobile Money, Orange Money, and cards, subject to actual integration availability.
- Payment method compatibility must be respected for each contribution type.
- Payment success must be verified by the backend.
- Payment timeouts and uncertain outcomes must not be interpreted as confirmed failures or successes.
- Duplicate payment prevention is mandatory.
- Receipts are accessible only when genuinely available.
- Receipt access must not require account creation.
- Account creation may be offered after a successful donation but must remain optional.
- The application must not invent payment fees, transaction references, dates, or financial values.
- The application must not fabricate successful transactions, payment history, or receipts.
- Payment and transaction statuses must reflect actual backend records.

## 18. Related Specifications

| Specification                 | Reference                                                          |
| ----------------------------- | ------------------------------------------------------------------ |
| Mobile Application Shell      | `08-screen-specifications/mobile/application-shell.md`             |
| Campaign Discovery            | `08-screen-specifications/mobile/public/campaign-discovery.md`     |
| Campaign Details              | `08-screen-specifications/mobile/public/campaign-details.md`       |
| Donor Home                    | `08-screen-specifications/mobile/donor/donor-home.md`              |
| My Donations                  | `08-screen-specifications/mobile/donor/my-donations.md`            |
| Recurring Contributions       | `08-screen-specifications/mobile/donor/recurring-contributions.md` |
| Account Settings              | `08-screen-specifications/mobile/donor/account-settings.md`        |
| Authentication Specifications | `08-screen-specifications/authentication/`                         |
