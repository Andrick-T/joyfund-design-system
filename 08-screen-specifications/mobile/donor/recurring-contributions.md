# JF-MDO-006 — Recurring Contributions

## 1. Purpose

The Recurring Contributions screen allows authenticated donors to view and manage their recurring donation commitments.

Donors can review their recurring contributions, inspect individual commitment details, modify supported settings, and cancel future recurring payments.

This screen manages recurring commitments, not individual payment transactions. Executed payments remain part of the donor's donation history and are accessible through `JF-MDO-004 — My Donations`.

## 2. Entry Points

The screen can be accessed through:

- The **Recurring** destination in the authenticated donor bottom navigation.
- The **Manage Recurring Contributions** quick action on Donor Home (`JF-MDO-001`).

Selecting an individual recurring contribution opens its dedicated details screen.

## 3. Screen Structure

The screen uses a native mobile layout with:

1. Screen header.
2. Recurring contribution list.
3. Individual recurring contribution details.
4. Contribution modification screen.
5. Relevant loading, empty, and error states.

The main list displays all recurring contributions available to the authenticated donor, regardless of their current status.

Contributions are presented in a vertical list. Each entry provides a concise summary without unnecessary decorative containers or duplicated information.

## 4. Screen Header

The screen header includes:

- Screen title: **Recurring Contributions**.
- Navigation behavior consistent with the authenticated donor application shell.

The screen must retain the shared donor bottom navigation when displaying the main list.

Secondary screens, including contribution details and modification, follow native mobile navigation conventions while preserving the donor application context.

## 5. Recurring Contribution List

Each recurring contribution entry displays:

- Campaign name.
- Contribution amount and currency.
- Frequency.
- Current status.

The frequency displayed for V1 recurring contributions is **Weekly**.

All available contributions are displayed in the same vertical list. The interface does not introduce status-based tabs or additional filtering controls in V1.

Selecting an entry opens its dedicated details screen.

The list must use the actual contribution records returned by the backend. It must not create placeholder commitments or infer missing contribution information.

## 6. Contribution Details

Each recurring contribution has a dedicated details screen.

The screen displays the following information when available:

- Campaign name.
- Contribution amount and currency.
- Contribution frequency.
- Current contribution status.
- Payment method.
- Next scheduled payment.
- Last executed payment.
- Associated payment history.

The next scheduled payment must only be displayed when the backend provides a reliable value.

Unavailable information must not be replaced with estimated dates, assumed payment details, or fabricated values.

The details screen provides the following actions when supported by the contribution's current state:

- **Edit Contribution**
- **Cancel Contribution**

Actions that are not applicable to a contribution's current state must not be presented as available operations.

## 7. Contribution Statuses

The interface must reflect the actual recurring contribution status returned by the backend.

The following status concepts are used in the V1 interface:

| Status        | Meaning                                                    |
| ------------- | ---------------------------------------------------------- |
| Active        | The recurring contribution is active.                      |
| Pending       | An activation or related operation is awaiting completion. |
| Payment Issue | A payment-related problem requires attention.              |
| Cancelled     | The recurring contribution has been cancelled.             |
| Completed     | The recurring contribution has reached completion.         |

The displayed labels must be mapped to the actual backend status values.

A failed payment must not automatically be interpreted as a cancelled recurring contribution.

Status changes must only be displayed after the corresponding backend operation has been confirmed.

## 8. Editing a Recurring Contribution

Donors can modify an existing recurring contribution when the backend and payment provider support the requested changes.

The modification screen displays the current contribution configuration and allows changes to:

- Contribution amount.
- Payment method.

The available payment methods depend on the supported Campay integration:

- Mobile Money.
- Orange Money.
- Card.

The payment method options must reflect the methods actually supported and available for the donor's transaction.

The contribution frequency remains **Weekly** throughout V1 and cannot be modified.

### 8.1 Editing Interaction

The editing screen must:

1. Display the current contribution amount and payment method.
2. Allow the donor to change supported values.
3. Validate the entered amount and selected payment method.
4. Provide a clear confirmation action.
5. Submit the modification through the appropriate backend operation.
6. Display the updated contribution details after successful confirmation.

The screen must prevent accidental submission through a clear confirmation interaction.

### 8.2 Editing States

The interface must handle:

- Initial loading.
- Editable contribution details.
- Validation errors.
- Submission in progress.
- Successful modification.
- Modification failure.

A failed modification must not cause the interface to display unconfirmed values as saved contribution settings.

## 9. Cancelling a Recurring Contribution

Donors can cancel an eligible recurring contribution through the **Cancel Contribution** action on its details screen.

Cancellation requires an explicit confirmation.

### 9.1 Cancellation Confirmation

Before proceeding, the interface must clearly communicate that:

- The recurring contribution will be cancelled immediately after confirmation.
- Future recurring payments will be stopped.
- Payments already executed will not be automatically refunded.

The donor must explicitly confirm the cancellation before the operation is submitted.

### 9.2 Cancellation Result

After successful cancellation:

- The recurring contribution status is updated to **Cancelled**.
- Future payments associated with the commitment are stopped.
- Previously executed transactions remain in the donor's donation history.
- The donor is returned to the contribution details screen with the updated status.

A cancelled contribution remains visible in the recurring contribution list.

If cancellation fails:

- The last confirmed contribution status remains unchanged.
- The interface displays an appropriate error message.
- The donor can retry the operation when appropriate.

The interface must never display a successful cancellation before receiving confirmation from the backend.

## 10. Payment History

The contribution details screen includes a compact history of payments associated with that recurring contribution.

Each available payment entry displays:

- Payment amount and currency.
- Payment date.
- Actual payment status.

The history contains executed or recorded payment transactions only.

Future scheduled payments must not be presented as completed transactions.

Recurring payments that have been executed are also represented individually in `JF-MDO-004 — My Donations`.

Selecting a payment entry may provide access to its corresponding transaction details where supported by the application.

The payment history must use the same underlying transaction information as the donor's donation history. It must not create separate or inconsistent transaction records.

## 11. Screen States and Error Handling

### 11.1 Main List

The main screen supports the following states:

**Loading**

Display an appropriate native loading indicator while recurring contributions are being retrieved.

**Contributions Available**

Display all available recurring contributions with their corresponding summary information.

**No Contributions**

Display a clear empty state explaining that the donor has no recurring contributions yet.

Provide a relevant path back to campaign discovery where appropriate.

**Loading Error**

Display an understandable error message and a retry action.

**Partial Data**

Display the available contribution information when some secondary fields cannot be retrieved. Missing values must not be invented.

### 11.2 Contribution Details

The details screen supports:

- Loading.
- Details available.
- Details loading error.
- Partial information.
- Operation in progress.
- Modification error.
- Cancellation error.

An unavailable secondary field must not prevent the rest of the contribution details from being displayed.

### 11.3 Operation Feedback

During modification or cancellation:

- Prevent duplicate submissions.
- Indicate that the operation is in progress.
- Preserve the last confirmed contribution information.
- Display the actual operation result.

The interface must distinguish between a failed operation and an operation whose result has not yet been confirmed.

## 12. Navigation and State Preservation

The main Recurring Contributions screen is accessible through the **Recurring** bottom navigation destination.

Navigation behavior:

- Selecting a contribution opens its details screen.
- Selecting **Edit Contribution** opens the modification screen.
- Successful modification returns the donor to the contribution details screen with updated information.
- Returning from details restores the main list position.
- Successful cancellation returns the donor to the contribution details screen with the updated cancellation status.
- The cancelled contribution remains visible in the main list.

The authenticated donor application shell and its navigation context must remain consistent throughout these interactions.

## 13. Native Mobile Requirements

The implementation must follow native iOS and Android interaction conventions.

This includes:

- Native navigation transitions.
- Native confirmation dialogs or action sheets where appropriate.
- Native input controls for editable values.
- Appropriate keyboard behavior for monetary input.
- Clear loading and operation feedback.
- Touch targets suitable for mobile interaction.
- Platform-consistent error and validation presentation.

The implementation must remain consistent across iOS and Android while respecting platform-specific interaction patterns.

## 14. Accessibility

The screen must support:

- Screen reader identification of contribution details and statuses.
- Accessible labels for all actions.
- Sufficient contrast between text and background.
- Clear visual distinction between statuses without relying exclusively on color.
- Accessible form labels and validation messages.
- Appropriate touch target sizes.
- Logical focus and navigation order.

Status information and operation results must be understandable without relying exclusively on visual indicators.

## 15. Functional Boundaries

The V1 implementation must respect the following boundaries:

- Recurring contributions are available to authenticated donors.
- The recurring frequency is weekly.
- Campay is the payment provider.
- Supported payment methods include Mobile Money, Orange Money, and cards, subject to actual integration availability.
- Donors can modify supported contribution settings.
- Contribution amount and payment method are the editable settings defined for V1.
- Frequency modification is not supported.
- Cancellation takes effect immediately after successful confirmation.
- Future payments are stopped following successful cancellation.
- Previously executed payments are not automatically refunded.
- Executed recurring payments remain individual transactions in My Donations.
- Contribution statuses must reflect backend records.
- Future payment dates must not be inferred.
- The interface must not fabricate payment history, receipts, or transaction records.
- Payment operations must only be presented as successful after backend confirmation.

## 16. Related Specifications

| Specification            | Reference                                                             |
| ------------------------ | --------------------------------------------------------------------- |
| Mobile Application Shell | `08-screen-specifications/mobile/application-shell.md`                |
| Donor Home               | `08-screen-specifications/mobile/donor/donor-home.md`                 |
| My Donations             | `08-screen-specifications/mobile/donor/my-donations.md`               |
| Account Settings         | `08-screen-specifications/mobile/donor/account-settings.md`           |
| Campaign Discovery       | `08-screen-specifications/mobile/public/campaign-discovery.md`        |
| Campaign Details         | `08-screen-specifications/mobile/public/campaign-details.md`          |
| Guest Donation Workflow  | `08-screen-specifications/mobile/donation/guest-donation-workflow.md` |
