# Status Indicators

## 1. Purpose

Status Indicators communicate the current state of an entity, process, or operation through concise visual labels.

They help users quickly recognize whether something is active, pending, completed, unavailable, or requires attention.

JoyFund uses status indicators across campaign displays, donation records, recurring commitments, frontline operations, and administrative interfaces.

Status Indicators present authoritative application states. They do not determine or modify those states.

## 2. Anatomy

A Status Indicator may contain:

1. **Status label:** A concise text description of the current state.
2. **Optional icon:** A visual aid that reinforces the status meaning.
3. **Optional supporting context:** Additional information when the label alone is insufficient.

The status label is mandatory. Icons and supporting context are optional.

Indicators must remain compact and visually secondary to the primary information they qualify.

## 3. Status Categories

JoyFund uses semantic status categories rather than arbitrary colors.

| Category    | Purpose                                             | Typical treatment |
| ----------- | --------------------------------------------------- | ----------------- |
| Neutral     | General, inactive, or unspecified state             | Neutral           |
| Information | Informational or newly available state              | Informational     |
| Success     | Confirmed positive outcome                          | Success           |
| Warning     | Attention required or potentially problematic state | Warning           |
| Error       | Failed or invalid state                             | Error             |

The visual treatment must use the corresponding semantic tokens defined in the design system.

## 4. Domain Statuses

Status labels must preserve the meaning of the underlying domain state.

### Campaign Statuses

Examples include:

- Active
- Completed
- Paused
- Closed

A campaign reaching its fundraising target does not automatically mean that its operational status is completed.

### Payment Statuses

Examples include:

- Pending
- Successful
- Failed
- Cancelled
- Refunded
- Partially Refunded

A payment must not be presented as successful until its authoritative confirmation is available.

### Recurring Donation Statuses

Examples include:

- Active
- Pending
- Paused, if supported by the application
- Cancelled
- Failed, where applicable to the recurring commitment lifecycle

A recurring commitment status must not be confused with the status of an individual payment.

### Frontline Operational Statuses

Examples include:

- Assigned
- In Progress
- Pending
- Completed
- Requires Attention
- Unavailable

The exact labels must follow the approved operational state definitions.

### User and Account Statuses

Examples may include:

- Active
- Inactive
- Pending Verification
- Suspended

Only authorized interfaces may display administrative account states.

These examples do not establish new business states. The application must use its approved domain definitions.

## 5. Visual Specification

- Use semantic status colors and surface tokens.
- Keep labels concise and easy to scan.
- Use consistent padding and alignment across equivalent indicators.
- Maintain sufficient contrast between text and background.
- Use icons only when they improve recognition.
- Avoid unnecessary borders, shadows, gradients, or decorative effects.
- Keep status indicators visually subordinate to the information they describe.
- Do not use the same visual treatment for semantically different outcomes when this could cause confusion.

A status must always remain understandable without its color or icon.

## 6. Variants

| Variant  | Usage                                                                                |
| -------- | ------------------------------------------------------------------------------------ |
| Filled   | Standard status presentation with a semantic background                              |
| Subtle   | Lower-emphasis status presentation                                                   |
| Outlined | Status requiring a more defined boundary                                             |
| Dot      | Compact status indication when the meaning is also available through accessible text |

The Dot variant must never be the only means of communicating an entity's status.

Choose variants according to information hierarchy and available space, not arbitrary decoration.

## 7. Interaction and Behavior

Status Indicators are informational by default.

- They must not behave like buttons unless a genuine action is explicitly associated with them.
- Status changes must reflect updated authoritative data.
- Avoid optimistic visual transitions that communicate an outcome before confirmation.
- Do not infer one domain status from another.
- Provide additional explanation outside the indicator when the state requires user action.
- Avoid frequent visual animation for ordinary status updates.

If a status requires action, the application should expose a separate, clearly labeled control.

## 8. Responsive Behavior

### Web

- Use inline indicators within cards, tables, lists, and detail views.
- Preserve consistent alignment across repeated records.
- Avoid excessive status labels that make dense tables difficult to scan.

### Mobile

- Keep indicators compact while preserving readable labels.
- Avoid truncating essential status meaning.
- Use supporting detail when a short label would otherwise be ambiguous.
- Maintain sufficient spacing from adjacent actions and text.

Both platforms must use the same semantic status definitions.

## 9. Accessibility

- Always provide a visible or programmatically accessible status label.
- Use semantic status text rather than color alone.
- Provide meaningful accessible names for icon-assisted indicators.
- Do not announce purely decorative icons as separate information.
- Maintain sufficient contrast.
- Ensure status changes are communicated appropriately to assistive technology when they materially affect the user's task.
- Avoid announcing every routine background refresh.
- Support screen readers and dynamic text scaling.

## 10. Localization

All status labels, supporting descriptions, and accessibility text must use JoyFund's localization system.

- Support French and English.
- Keep internal status identifiers separate from translated labels.
- Use consistent terminology across related components.
- Allow translated labels to expand naturally.
- Avoid hardcoded status text inside reusable components.

The same underlying state must retain the same meaning across both languages.

## 11. Conceptual API

| Property      | Purpose                          |
| ------------- | -------------------------------- |
| `status`      | Authoritative status identifier  |
| `label`       | Localized visible status label   |
| `category`    | Semantic visual category         |
| `variant`     | Filled, subtle, outlined, or dot |
| `icon`        | Optional supporting icon         |
| `description` | Optional contextual explanation  |
| `size`        | Compact or standard presentation |

The parent application supplies the status and its localized presentation. The component must not independently infer or change domain states.

## 12. Boundaries

Status Indicators do not:

- Determine campaign, payment, account, or operational states.
- Execute status transitions.
- Confirm financial transactions.
- Replace progress indicators.
- Replace error messages or actionable feedback.
- Grant or deny permissions.
- Define business lifecycle rules.
- Communicate sensitive information through public-facing labels.
