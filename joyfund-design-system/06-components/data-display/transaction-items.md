# Transaction Items

## 1. Purpose

Transaction Items define how individual financial transactions are presented across JoyFund.

They provide users with a consistent way to identify a transaction, understand its amount and date, recognize its current status, and access relevant details.

They are primarily used in donor donation history, recurring donation activity, and authorized administrative financial interfaces.

The component presents transaction information. It does not process payments, calculate balances, or determine transaction validity.

## 2. Anatomy

A Transaction Item may contain:

1. **Transaction description:** Identifies the associated donation, campaign, or transaction purpose.
2. **Amount:** Displays the transaction value and currency.
3. **Date and time:** Indicates when the transaction occurred or was initiated.
4. **Payment method:** Identifies the payment method when relevant.
5. **Status indicator:** Communicates the authoritative transaction state.
6. **Supporting reference:** Displays a transaction reference when useful and appropriate.
7. **Optional action:** Provides access to a receipt or transaction details.

The hierarchy must prioritize the amount, transaction description, and status.

Not every context requires all available fields.

## 3. Variants

| Variant        | Usage                                                      |
| -------------- | ---------------------------------------------------------- |
| Standard       | Default transaction history item                           |
| Compact        | Dense transaction lists and dashboard summaries            |
| Detailed       | Expanded presentation with additional metadata             |
| Administrative | Authorized operational and financial management interfaces |

Variants change information density, not transaction meaning.

## 4. Visual Specification

- Use semantic surface, typography, border, and status tokens.
- Give the transaction amount clear visual prominence.
- Align amounts consistently across repeated items.
- Use tabular numerals for financial values.
- Keep descriptions readable and distinguishable from secondary metadata.
- Position the status indicator close to the transaction identity or amount.
- Avoid unnecessary nested cards and decorative containers.
- Maintain consistent spacing between repeated items.

Positive, pending, and negative transaction states must remain distinguishable without relying exclusively on color.

## 5. Transaction Information

### Amount

- Display the authoritative transaction amount.
- Always identify the currency.
- Apply locale-aware formatting.
- Avoid unnecessary decimal precision.
- Do not infer currency from the user's location or device settings.
- Keep the original transaction amount distinct from any converted or estimated display value.

### Date and Time

- Distinguish transaction creation time from payment completion time when both are available.
- Use a consistent localized date and time format.
- Avoid presenting a pending transaction's initiation time as its completion time.

### Payment Method

When available, display a human-readable payment method label.

Examples include:

- MTN Mobile Money.
- Orange Money.
- Bank card.

Do not expose full payment credentials, sensitive account details, or unnecessary provider metadata.

### Transaction Reference

A reference may be displayed when it helps users identify a transaction or obtain support.

References must remain separate from sensitive authentication credentials and payment secrets.

## 6. Transaction Status

The status indicator must reflect the authoritative transaction state supplied by the application.

Common presentation states include:

| Status             | Meaning                                                 |
| ------------------ | ------------------------------------------------------- |
| Pending            | Transaction has been initiated but is not yet confirmed |
| Successful         | Transaction has been confirmed as successful            |
| Failed             | Transaction did not complete successfully               |
| Cancelled          | Transaction was cancelled                               |
| Refunded           | A refund has been confirmed                             |
| Partially Refunded | Only part of the transaction amount has been refunded   |

The interface must not infer success from a payment initiation response, user redirection, or an unverified client-side event.

A recurring donation commitment and an individual payment transaction are different entities. Their statuses must not be interchangeable.

## 7. Interaction and Behavior

- Selecting a transaction may open its details when a detail view exists.
- Receipt access must be presented as a distinct action when available.
- Transaction references may support copying where useful.
- Actions must be limited to operations permitted by the user's role.
- Avoid making the entire item interactive when it contains multiple independent actions.
- Preserve the transaction's identity and status during navigation.
- Do not imply that selecting a transaction can reverse or modify an executed payment.

Any refund, cancellation, or correction workflow must be handled by the appropriate application process and backend authorization.

## 8. Role-Aware Presentation

### Donor

Donors may access their own authorized transaction history.

The presentation should prioritize:

- Donation purpose.
- Amount and currency.
- Transaction date.
- Payment method.
- Current payment status.
- Receipt availability.

### Frontline

Frontline users should not receive access to donor financial records merely because they can view related beneficiaries or campaigns.

Financial information must only be displayed when explicitly authorized for their operational responsibilities.

### Administrative Roles

Authorized administrative users may access additional transaction metadata according to their permissions and operational responsibilities.

Sensitive payment information must remain protected and must not be exposed merely because the interface uses an administrative variant.

## 9. Loading, Empty, and Error States

### Loading

Use an appropriate loading state while transaction records are retrieved.

Avoid presenting placeholder amounts or statuses as actual transactions.

### Empty

When no transactions exist within the current scope, display a clear empty state.

Distinguish an empty transaction history from unavailable transaction data.

### Error

If transaction data cannot be retrieved, communicate the problem without presenting incomplete information as authoritative.

Preserve the user's current context and provide an appropriate recovery action when available.

## 10. Responsive Behavior

### Web

- Use aligned transaction lists or tables according to information density.
- Display additional metadata when it supports financial review.
- Maintain consistent alignment of amounts, dates, and statuses.
- Avoid horizontal overflow in standard donor account layouts.

### Mobile

- Use vertically structured transaction items.
- Prioritize amount, purpose, date, and status.
- Keep secondary metadata available through an appropriate detail view.
- Ensure independent actions remain easy to tap.
- Avoid dense table-like layouts on narrow screens.

Both platforms must present the same authoritative transaction state and financial values.

## 11. Accessibility

- Associate each transaction with its amount, description, date, and status.
- Expose transaction status through meaningful text.
- Provide accessible labels for icons and independent actions.
- Maintain sufficient contrast and visible focus.
- Use semantic list or table structures appropriate to the presentation.
- Support screen readers and dynamic text scaling.
- Ensure monetary values are announced with their currency.
- Do not rely on color or icons alone to communicate payment outcomes.

## 12. Localization

All transaction labels, statuses, actions, and supporting descriptions must use JoyFund's localization system.

- Support French and English.
- Format monetary values according to the transaction currency and active locale.
- Format dates and times consistently.
- Keep payment provider names accurate.
- Allow descriptions and translated labels to expand naturally.
- Keep raw transaction values separate from localized display strings.

## 13. Conceptual API

| Property        | Purpose                                                     |
| --------------- | ----------------------------------------------------------- |
| `transaction`   | Authoritative transaction data                              |
| `variant`       | Standard, compact, detailed, or administrative presentation |
| `amount`        | Transaction amount                                          |
| `currency`      | Transaction currency                                        |
| `date`          | Relevant transaction timestamp                              |
| `paymentMethod` | Payment method label                                        |
| `status`        | Authoritative transaction status                            |
| `reference`     | Optional transaction reference                              |
| `actions`       | Authorized contextual actions                               |
| `loading`       | Data loading state                                          |
| `error`         | Data retrieval error                                        |
| `onPress`       | Optional transaction detail navigation                      |

The component must not independently modify transaction data or determine payment outcomes.

## 14. Boundaries

Transaction Items do not:

- Initiate or process payments.
- Verify payment provider callbacks.
- Determine transaction success.
- Calculate balances or donation totals.
- Execute refunds or cancellations.
- Manage recurring donation commitments.
- Expose payment credentials or confidential provider data.
- Grant access to financial records.
- Replace transaction detail screens or receipt components.
