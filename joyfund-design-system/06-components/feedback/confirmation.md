# Confirmation

## 1. Purpose

Confirmation components request explicit user approval before executing an action with meaningful consequences.

They help users understand what will happen, assess the implications, and intentionally proceed or cancel.

JoyFund uses confirmation patterns for destructive, irreversible, sensitive, or otherwise consequential actions.

## 2. When to Require Confirmation

Confirmation should be used when an action may:

- Permanently delete or remove important information.
- Cancel a recurring donation commitment.
- Modify a consequential account or operational setting.
- Submit or finalize important information that cannot easily be changed.
- Trigger an irreversible administrative action.
- Affect another person's access, records, or assigned responsibilities.

Do not require confirmation for every routine interaction. Excessive prompts create friction and encourage users to approve without reading.

## 3. Anatomy

A Confirmation Dialog may contain:

1. **Title:** Clearly identifies the action requiring approval.
2. **Explanation:** Describes what will happen and why confirmation is needed.
3. **Consequences:** Explains important effects, limitations, or irreversibility.
4. **Primary action:** Explicitly names the action being confirmed.
5. **Secondary action:** Allows the user to cancel or return without proceeding.

For particularly consequential actions, additional contextual information or an explicit acknowledgement may be required.

## 4. Confirmation Types

| Type           | Usage                                                           |
| -------------- | --------------------------------------------------------------- |
| Standard       | Confirms a consequential but reversible action                  |
| Destructive    | Confirms deletion or removal                                    |
| Financial      | Confirms an action affecting a donation or recurring commitment |
| Access-related | Confirms changes to roles or access assignments                 |
| Irreversible   | Confirms an action that cannot reasonably be undone             |

Use the appropriate semantic treatment for the action's consequences.

Destructive and irreversible actions must never be presented as ordinary positive actions.

## 5. Content and Language

Confirmation messages must explain the actual consequence, not merely repeat the action label.

Prefer specific wording:

- "Cancel this recurring donation?"
- "The cancellation will stop future installments. Previous successful donations will not be refunded."
- "Remove this beneficiary record?"
- "This action cannot be undone."

Avoid vague wording such as "Are you sure?" without additional context.

The primary action must use an explicit verb such as Cancel, Delete, Remove, or Confirm.

## 6. Visual Specification

- Present the title and consequences prominently.
- Use semantic warning or destructive tokens when appropriate.
- Keep the primary and secondary actions clearly distinguishable.
- Ensure destructive actions are visually recognizable.
- Avoid using alarming visual treatment for routine confirmations.
- Keep content concise and readable.
- Do not rely on color alone to communicate risk.

The visual prominence of a confirmation must reflect the actual consequences of the action.

## 7. Interaction and Behavior

- The action must not execute before explicit confirmation.
- The secondary action must safely cancel the pending operation.
- Closing the dialog must not implicitly confirm the action.
- Prevent duplicate submissions while processing.
- Preserve the relevant context when confirmation is cancelled.
- Show the authoritative outcome after execution.
- If execution fails, keep the user informed and provide an appropriate recovery path.

A confirmation records user intent; it does not guarantee successful execution.

## 8. Financial Confirmation Rules

Financial actions require especially precise communication.

For recurring donations:

- Clearly identify the recurring commitment being modified or cancelled.
- Explain when the change takes effect.
- Distinguish cancellation of future installments from refunding previous transactions.
- Do not imply that a cancellation has succeeded before backend confirmation.
- Preserve a clear record of the resulting state.

For one-time donations, confirmation must not be confused with payment authorization or successful payment completion.

The actual payment flow and provider response remain authoritative.

## 9. Responsive Behavior

### Web

- Use a centered confirmation dialog for focused decisions.
- Keep consequences and actions visible together where possible.
- Avoid placing destructive actions in visually ambiguous positions.
- Ensure keyboard interaction is fully supported.

### Mobile

- Use a native-style confirmation dialog or action sheet when appropriate.
- Keep the consequences readable without excessive scrolling.
- Provide sufficiently large action targets.
- Ensure primary and secondary actions are clearly separated.
- Respect native platform conventions and safe areas.

Both platforms must preserve the same meaning and consequences.

## 10. Accessibility

- Use appropriate modal dialog semantics.
- Provide a meaningful title and description.
- Move focus into the confirmation when opened.
- Support keyboard navigation and appropriate dismissal.
- Return focus to the invoking element when closed.
- Give primary and secondary actions explicit accessible names.
- Do not communicate destructive intent through color alone.
- Ensure screen readers can identify the consequences before the actions.
- Avoid unexpected focus movement or automatic confirmation.

The user must be able to understand the action and its consequences before approving it.

## 11. Localization

All confirmation titles, explanations, consequence descriptions, actions, and accessibility labels must use JoyFund's localization system.

- Support French and English.
- Avoid hardcoded visible strings.
- Use precise, unambiguous action verbs.
- Preserve financial and operational meaning across translations.
- Allow translated messages to expand naturally.

## 12. Conceptual API

| Property       | Purpose                                                           |
| -------------- | ----------------------------------------------------------------- |
| `open`         | Controls confirmation visibility                                  |
| `type`         | Standard, destructive, financial, access-related, or irreversible |
| `title`        | Confirmation heading                                              |
| `description`  | Explanation of the action                                         |
| `consequences` | Optional explicit consequence details                             |
| `confirmLabel` | Explicit primary action label                                     |
| `cancelLabel`  | Secondary action label                                            |
| `loading`      | Indicates an action is being processed                            |
| `onConfirm`    | Callback requesting execution                                     |
| `onCancel`     | Callback cancelling the pending action                            |

The parent application defines the action, its consequences, and the execution lifecycle. The component only presents the confirmation and communicates the user's decision.

## 13. Boundaries

Confirmation components do not:

- Execute business operations independently.
- Determine whether an action is permitted.
- Replace backend authorization.
- Guarantee that an operation succeeds.
- Reverse an already completed action.
- Replace payment confirmation or transaction receipts.
- Require approval for every routine interaction.
- Treat dialog dismissal as user approval.
