# Recurring Contributions — Screen Specification

**Document ID (Web):** `JF-DAC-004`  
**Document ID (Mobile):** `JF-MDO-006`  
**Classification:** `PAGE`  
**Workspace:** Donor Workspace  
**Access:** Authenticated Donor  
**Platforms:** Web and Native Mobile  
**Languages:** French and English  
**Status:** Specification Draft  
**Version:** 1.0.0

---

## 1. Purpose

Recurring Contributions allows authenticated donors to review and manage their existing recurring donation commitments.

The screen provides access to commitment details, supported modifications, and cancellation of future contributions.

It is a shared functional destination across Web and Native Mobile, with platform-specific presentation and navigation.

The screen manages recurring commitments, not individual payment transactions. Their creation belongs to the Donation Workflow.

## 2. Structure and Navigation

The screen consists of:

1. **Recurring Contributions List:** all recurring commitments accessible to the authenticated donor.
2. **Commitment Details:** a contextual subview of a selected commitment.
3. **Modification:** an inline or contextual editing interaction with explicit confirmation.
4. **Cancellation:** a confirmation interaction for stopping future collections.

Modification and cancellation must not become independent pages.

### Entry Points

- Donor Workspace navigation.
- Donor Overview quick action.
- Relevant commitment entry points within the authenticated donor experience.

### Navigation

- Web: Commitment Details remains within the Recurring Contributions destination, using an appropriate contextual detail layout.
- Native Mobile: Commitment Details uses native navigation.

Returning to the list must preserve its browsing context.

## 3. Recurring Contributions List

Display all recurring commitments associated with the authenticated donor, regardless of their current status, provided they remain accessible through the platform.

Each list item should show:

| Information  | Requirement                                       |
| ------------ | ------------------------------------------------- |
| Campaign     | Campaign associated with the commitment           |
| Amount       | Current contribution amount and currency          |
| Frequency    | Confirmed recurring frequency                     |
| Status       | Current authoritative commitment status           |
| Next Payment | Next expected collection, when reliably available |
| Last Payment | Most recent payment outcome, when available       |
| Details      | Action to open Commitment Details                 |

### Status

Use the shared Status Indicators component and the authoritative commitment status returned by the backend.

Potential statuses include:

- Active
- Payment Issue
- Pending Change
- Cancelled
- Completed, if supported

Only statuses supported by the actual commitment model may be displayed.

A failed or pending individual payment must not automatically change the commitment status to Cancelled or imply that the commitment has ended.

### List Behaviour

- Display commitments in a predictable order, preferably most recently created or updated first.
- Use a structured list rather than a grid of generic cards.
- Do not introduce filters or search in the initial implementation.
- Make commitment status visible without requiring the donor to open its details.
- Provide an appropriate empty state when no recurring commitments exist.

## 4. Commitment Details

Commitment Details provides the information required to understand and manage one recurring commitment.

### Information

Display the following when available:

- Campaign identity.
- Current contribution amount and currency.
- Recurring frequency.
- Commitment status.
- Payment method, using only safe display information.
- Creation date.
- Next expected payment date.
- Most recent successful payment date.
- Relevant payment activity.

Do not estimate a payment date or display an unconfirmed schedule.

### Payment Activity

Show relevant individual payment transactions associated with the commitment.

Each entry should display available transaction information, such as date, amount, and payment status.

This history is contextual and must not duplicate the full functionality of My Donations. Provide a route to My Donations when the donor needs to inspect their complete transaction history.

The status of an individual payment must remain distinct from the status of the recurring commitment.

### Available Actions

Display only actions supported by the current commitment state and backend capabilities:

- Modify commitment.
- Update payment method, when supported.
- Cancel commitment.

Do not expose unavailable actions as active controls.

## 5. Modification

Donors may modify supported attributes of an existing commitment.

### Supported Scope

The initial interface may support:

- Contribution amount.
- Payment method, when replacement is supported.

Frequency modification is not included in the initial scope. The product's weekly recurring frequency remains the intended configuration.

The interface must not offer changes that the backend or payment integration cannot apply.

### Interaction

1. Donor selects Modify.
2. Display the current values and supported editable fields.
3. Donor enters the proposed changes.
4. Display a summary comparing current and proposed values.
5. Explain the effective timing when confirmed by the backend.
6. Request explicit confirmation.
7. Submit the modification.
8. Retrieve and display the authoritative result.

The donor must be able to abandon the modification without changing the existing commitment.

### Confirmation and Feedback

A modification is successful only after authoritative backend confirmation.

The interface must distinguish:

- Editing.
- Validation failure.
- Confirmation required.
- Processing.
- Successful modification.
- Failed modification.
- Unknown outcome.

If the outcome is unknown, retrieve the current commitment state before allowing another potentially conflicting request.

Never display proposed values as active before confirmation.

## 6. Cancellation

### Cancellation Rule

Cancellation takes effect immediately for future recurring collections once confirmed by the backend.

It does not automatically refund previous successful transactions.

A payment already initiated or pending may require separate status resolution.

### Interaction

1. Donor selects Cancel Commitment.
2. Display a confirmation dialog.
3. Identify the campaign, amount, and frequency.
4. Explain that future collections will stop after confirmed cancellation.
5. Explain that previously executed payments are not automatically refunded.
6. Mention an already initiated payment if its status is relevant and known.
7. Request explicit confirmation.
8. Submit the cancellation.
9. Retrieve the authoritative commitment status.
10. Display the result.

The donor must be able to dismiss the confirmation without cancelling.

### Cancellation Feedback

Support the following interaction states:

- Confirmation required.
- Cancellation processing.
- Cancellation successful.
- Cancellation failed.
- Cancellation outcome unknown.

Only show a successful cancellation after backend confirmation.

If the outcome is unknown, communicate that the request remains unresolved and retrieve the commitment status before offering another cancellation attempt.

Cancellation must not be hidden behind unnecessary support requests, forced account actions, or misleading retention interactions.

## 7. Platform Adaptation

### Web

- Use a structured list for recurring commitments.
- Keep amount, frequency, and status easy to scan.
- Present Commitment Details in a contextual detail view.
- Use accessible confirmation dialogs for modification and cancellation.
- Make current and proposed values easy to compare.

### Native Mobile

- Use a native list of commitment items.
- Prioritize campaign, amount, frequency, and status.
- Present details through native navigation.
- Use native confirmation patterns where appropriate.
- Keep modification and cancellation interactions touch-friendly and readable.

Both platforms must enforce identical business rules and confirmation requirements.

## 8. UI States

Implement the relevant shared loading, empty, error, and access states defined in the project's component and system-state documentation.

Screen-specific cases include:

| State                        | Behaviour                                                               |
| ---------------------------- | ----------------------------------------------------------------------- |
| No Commitments               | Explain that no recurring commitments are currently available           |
| Details Unavailable          | Explain that commitment details cannot be retrieved                     |
| Payment Issue                | Identify the affected commitment and explain any supported donor action |
| Modification Processing      | Indicate that the change is being processed                             |
| Modification Outcome Unknown | Explain uncertainty and retrieve the current commitment state           |
| Cancellation Processing      | Indicate that cancellation is being processed                           |
| Cancellation Outcome Unknown | Explain uncertainty and check the authoritative status                  |
| Network Unavailable          | Preserve context and provide safe recovery guidance                     |

A pending or uncertain operation must never be represented as a confirmed success or failure.

## 9. Accessibility and Localization

Follow the shared accessibility and localization requirements.

Screen-specific requirements:

- Clearly label amount, currency, frequency, and commitment status.
- Explain the consequences of modification and cancellation in plain language.
- Provide accessible confirmation interactions.
- Announce relevant status changes to assistive technologies.
- Never rely on colour alone to communicate status.
- Support French and English.
- Format amounts, currencies, and dates according to locale.
- Preserve the authoritative financial values when the donor changes language.

## 10. Privacy and Security

- Require authenticated donor access.
- Enforce commitment ownership on every backend request.
- Validate modification and cancellation permissions server-side.
- Do not rely on client-side visibility to authorize actions.
- Do not expose sensitive payment credentials.
- Display only safe payment method information.
- Prevent unauthorized access through manipulated identifiers or URLs.
- Follow the shared session, privacy, and security requirements.

Guest recurring commitment management is outside this screen's scope and must use the separately approved secure access flow.

## 11. Acceptance Criteria

- [ ] The donor can view all accessible recurring commitments associated with their account.
- [ ] Each list item displays campaign, amount, currency, frequency, and authoritative status.
- [ ] Next and previous payment information is displayed only when available and reliable.
- [ ] Commitment status is not inferred from an individual payment status.
- [ ] Commitment Details is a subview, not an independent destination.
- [ ] Relevant payment activity is accessible without duplicating My Donations.
- [ ] Only supported modification fields are editable.
- [ ] Proposed changes require explicit donor confirmation.
- [ ] Modified values are displayed as active only after backend confirmation.
- [ ] Cancellation requires explicit confirmation.
- [ ] Confirmed cancellation stops future recurring collections immediately.
- [ ] Cancellation does not imply a refund of previously executed payments.
- [ ] Unknown outcomes are reconciled before another conflicting action is offered.
- [ ] Web and Native Mobile provide appropriate platform-specific layouts.
- [ ] French and English are supported.
- [ ] Authorization is enforced by the backend.

## 12. Dependencies and Validation Boundaries

The following points require technical confirmation:

| Dependency             | Validation Required                                              |
| ---------------------- | ---------------------------------------------------------------- |
| Commitment Model       | Available fields and authoritative status values                 |
| Modification           | Supported attributes and effective timing                        |
| Payment Method         | Supported replacement capabilities                               |
| Cancellation           | Backend confirmation and treatment of already initiated payments |
| Payment Schedule       | Availability and reliability of next payment dates               |
| Payment Activity       | Relationship between commitments and individual transactions     |
| Empty and Error States | Integration with shared components                               |
| Authorization          | Ownership and action eligibility checks                          |

The frontend must not invent payment schedules, commitment transitions, or provider capabilities.

## 13. Out of Scope

- Initial recurring donation creation.
- Guest commitment access and verification.
- Frequency modification.
- Campaign reassignment.
- Refund initiation.
- Manual payment retry unless separately approved.
- Administrative commitment management.
- Payment provider integration details.
- Internal billing schedules and retry algorithms.
- Full transaction history management.

## 14. Related References

- `02-information-architecture/screen-inventory.md`
- `02-information-architecture/navigation-model.md`
- `03-user-experience/user-journeys/recurring-donation.md`
- `03-user-experience/user-flows/recurring-management.md`
- `06-components/data-display/status-indicators.md`
- `06-components/feedback/loading-states.md`
- `06-components/feedback/empty-states.md`
- `07-patterns-and-templates/recurring-donation-management.md`
- `07-patterns-and-templates/data-management.md`
- `08-screen-specifications/donation/donation-workflow.md`
- `08-screen-specifications/donor/donor-overview.md`
- `08-screen-specifications/donor/my-donations.md`

---

**End of Specification**
