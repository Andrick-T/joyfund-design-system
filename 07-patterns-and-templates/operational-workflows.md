# Operational Workflows

## 1. Purpose

Operational workflows define how work moves through JoyFund across users, teams, institutions, and administrative roles.

They describe how operational activities are initiated, assigned, reviewed, completed, transferred, or escalated. Their purpose is to make responsibilities and next actions clear while preserving accountability, privacy, and consistency.

This document establishes reusable interaction patterns rather than defining specific business processes, backend automation, or individual screens.

## 2. Context and Users

Operational workflows primarily support authenticated users performing work on behalf of JoyFund or an associated institution.

Typical contexts include:

- **Frontline operations:** beneficiary follow-up, assigned tasks, case updates, document collection, and institutional coordination.
- **Administrative operations:** campaign review, user and institution oversight, operational supervision, escalations, and authorized issue resolution.
- **Donor interactions:** responding to requests or completing actions related to their own donations or account. Donors are not treated as operational staff.

Access to operational information must follow role-based and attribute-based authorization. Visibility and permitted actions depend on the user's role, institution, assignment, requested action, and information sensitivity.

Frontline users must authenticate before accessing operational work. Selecting a role or entering a workspace in the interface never grants authorization by itself.

## 3. Workflow Structure

A workflow should communicate enough information for an authorized user to understand the work and act without unnecessary navigation.

Where applicable, an operational item should expose:

- **Purpose:** what needs to be done and why.
- **Current state:** the authoritative status of the item.
- **Responsible actor:** the person or team currently accountable.
- **Next action:** what the current user or another actor is expected to do.
- **Due date:** when action is expected, if a deadline applies.
- **Dependencies:** information, documents, decisions, or actions required before progress can continue.
- **Context:** the related campaign, institution, beneficiary record, case, or other authorized entity.
- **History:** relevant previous actions and responsibility changes.

Not every workflow requires every field. Display only information that helps the user understand or complete the task.

### 3.1 Tasks, Cases, and Transactions

These concepts must remain distinct:

- **Task:** a specific action that someone is expected to perform.
- **Case or record:** an entity containing information and a history of related activity.
- **Transaction:** a financial or other recorded operation with its own authoritative status and lifecycle.

A task may relate to a case or transaction, but it does not replace that underlying record. Completing a task must not automatically imply that a related case or transaction has reached a particular business outcome.

### 3.2 Workflow Visibility

Users should be able to distinguish:

- Work assigned to them.
- Work assigned to their authorized team or institution.
- Work awaiting another actor.
- Work that is blocked or requires attention.
- Work they can review but cannot modify.
- Completed or historical work, where access is permitted.

Avoid presenting an entire organization's operational workload to users who only have access to a limited assignment or institutional scope.

## 4. Assignment and Ownership

Assignment establishes who is responsible for progressing an operational item.

### 4.1 Initial Assignment

When work is created or enters an operational queue:

- Make its ownership or unassigned state visible.
- Identify the appropriate authorized role, team, or institution.
- Provide sufficient context for an authorized person to accept or act on it.
- Avoid silently assigning sensitive work to an unrelated user.
- Communicate when an item requires assignment before it can progress.

Assignment rules and eligibility are determined by the application, not by the interface.

### 4.2 Reassignment

Reassignment may be needed when responsibilities change, an actor becomes unavailable, or work requires another authorized person.

The interaction should:

1. Identify the current owner, if one exists.
2. Present only eligible assignees.
3. Make the intended new assignment clear.
4. Require confirmation when the change affects operational responsibility.
5. Show the updated ownership after the authoritative operation succeeds.

Where relevant, preserve the previous assignment in the item's history.

### 4.3 Ownership and Accountability

Assignment should not make responsibility ambiguous.

The interface must distinguish the current owner from other participants, reviewers, observers, or users who previously handled the item.

Users must not be able to claim, transfer, or modify work outside their authorized scope.

## 5. Operational Queues and Work Lists

Queues organize work that requires attention from a particular role, team, or institution.

A queue should help users identify what needs action without overwhelming them with unrelated records.

### 5.1 Queue Organization

Depending on the operational context, work may be organized by:

- Assignment or ownership.
- Current state.
- Priority, when an authoritative priority exists.
- Due date or overdue condition.
- Institution or authorized organizational scope.
- Work category.
- Date of creation or last update.

Do not introduce arbitrary urgency labels or imply deadlines that the underlying process has not defined.

### 5.2 Queue Items

Each item should expose a concise summary of:

- Its identifying reference or title.
- Its current state.
- Its responsible actor or assignment status.
- The most relevant next action.
- A due date or attention indicator, when applicable.

Keep sensitive beneficiary information out of queue summaries unless it is necessary and authorized for the user's work.

### 5.3 Queue Actions

Actions available directly from a queue should be limited to safe, understandable operations.

Examples include opening an item, accepting an assignment, or performing an explicitly supported status action.

Complex reviews, sensitive decisions, and consequential changes should open the appropriate contextual workflow rather than being hidden inside ambiguous shortcuts.

## 6. Review and Decision Workflows

Some operational activities require information to be reviewed before a decision or subsequent action can occur.

Examples include campaign review, document review, and authorized administrative checks.

### 6.1 Review Context

A review experience should provide:

- The purpose of the review.
- The information and documents relevant to the decision.
- The current authoritative state.
- Any outstanding information or dependencies.
- The actions available to the reviewer.
- Relevant previous decisions or activity, where authorized.

Present the information needed for a decision together where practical. Avoid requiring users to reconstruct the context from unrelated pages.

### 6.2 Decision Actions

Where the underlying process supports decisions, the interface should distinguish their outcomes clearly.

A decision may require:

- Approval or acceptance.
- Rejection or refusal.
- A request for additional information.
- A return for correction.
- Escalation to another authorized reviewer.

These are illustrative interaction patterns, not a declaration that every JoyFund workflow supports all these outcomes.

Only display actions and outcomes defined by the relevant application process.

### 6.3 Decision Confirmation

Consequential decisions should provide a clear summary before submission.

Where appropriate, ask the reviewer to provide a reason or explanation. Make such input requirements explicit rather than discovering them only after submission.

After submission:

- Show confirmation only when the authoritative operation succeeds.
- Display the resulting state.
- Preserve the decision context and relevant history.
- Prevent accidental duplicate submissions where possible.
- Explain when a decision is pending or could not be completed.

The interface must not independently determine whether a user is authorized to approve or reject an item.

## 7. Handoffs and Collaboration

A handoff occurs when responsibility or required action moves from one actor or team to another.

Common examples include:

- A frontline user transferring an item to an authorized supervisor.
- An institutional team requesting administrative review.
- An administrator returning an item for additional information.
- A reviewer escalating an issue to another authorized role.

A handoff should communicate:

- Why the item is being transferred.
- Who or which authorized team is expected to act next.
- What information or action is required.
- Whether the previous actor retains any responsibility.

Where useful, allow a concise contextual note to accompany the handoff.

Avoid informal transfers that leave ownership unclear. A successful handoff should be reflected in the item's authoritative assignment or workflow state.

## 8. Escalation and Exceptions

Not all operational work progresses as expected. Users need clear ways to identify and handle situations that prevent normal completion.

### 8.1 Escalation

Escalation is appropriate when an item requires attention beyond the current user's responsibility or authority.

Examples include:

- An unresolved issue requiring supervision.
- A decision outside the current user's permitted scope.
- Conflicting or incomplete information.
- A time-sensitive issue requiring authorized attention.
- A technical or operational problem that prevents progress.

The interface should explain why escalation is available and what happens next, where that information is known.

Do not imply that escalation guarantees immediate resolution or a particular response time.

### 8.2 Blocked Work

When progress is blocked, communicate:

- What prevents the next action.
- Whether the user can resolve the issue.
- Whether another actor must intervene.
- What information or dependency is missing.
- Whether the item remains assigned or requires reassignment.

Distinguish a blocked item from a failed operation. A temporary dependency does not necessarily mean the underlying record or process has failed.

### 8.3 Incomplete and Failed Actions

When an operation cannot be completed:

- Preserve entered information where safe.
- Explain what was not completed.
- Avoid presenting an unsuccessful operation as successful.
- Provide a recovery action when one is available.
- Recheck the authoritative state before offering a retry for consequential operations.

If the result is uncertain because of a network interruption, do not assume that the operation failed. Refresh or reconcile the state before allowing a potentially duplicate action.

## 9. Completion and Traceability

A workflow should make completion understandable without confusing task completion with the outcome of a related business process.

### 9.1 Completion

When an authorized user completes a task:

- Make the action and its consequences clear.
- Request confirmation when the action is consequential.
- Reflect the authoritative result.
- Identify any remaining work or dependencies.
- Preserve relevant contextual information.

A completed task may still relate to an open case, pending review, or unresolved transaction.

### 9.2 Activity History

Where appropriate, operational records should provide a chronological history of relevant events, such as:

- Creation.
- Assignment and reassignment.
- Status changes.
- Reviews and decisions.
- Handoffs and escalations.
- Document-related actions.
- Completion or reopening, where supported.

History should distinguish the actor, action, and timestamp when available.

Do not present editable history as an authoritative audit record. Auditability and event retention must be supported by the underlying system.

## 10. State and Feedback

Operational workflows should communicate progress consistently.

Relevant presentation states include:

- **Available:** work can be started or accepted.
- **Assigned:** an authorized actor owns the next action.
- **In progress:** work has started but is not complete.
- **Awaiting action:** progress depends on another actor or input.
- **Blocked:** a dependency prevents progress.
- **Under review:** a review or decision is pending.
- **Completed:** the relevant task or workflow has reached its authoritative completion state.
- **Unavailable:** the user cannot currently access or act on the item.
- **Failed or uncertain:** an operation did not complete or its result cannot yet be established.

These labels are conceptual. Use the authoritative states defined by the relevant process rather than introducing a universal status model.

Feedback should be contextual and proportionate:

- Use inline feedback for field-level or item-level problems.
- Use persistent alerts for important unresolved conditions.
- Use temporary feedback for non-critical confirmations.
- Use confirmation patterns for consequential actions.

Do not rely on transient messages alone to communicate important workflow changes.

## 11. Platform Adaptation

### 11.1 Web

Web is the primary environment for complex operational supervision and administration.

It may support:

- Rich operational queues.
- Advanced filtering and sorting.
- Multi-record review.
- Detailed record context.
- Assignment and reassignment interfaces.
- Complex decision workflows.
- History and supporting information.
- Bulk actions where explicitly supported and safe.

Keep bulk actions limited to operations that can be applied consistently to the selected records. Require clear confirmation for consequential changes and communicate partial success or failure accurately.

### 11.2 Native Mobile

The native mobile app supports focused operational work for authenticated Frontline users.

It should prioritize:

- Personally assigned work.
- Clear next actions.
- Essential case context.
- Focused document and information collection.
- Simple status updates.
- Follow-up and handoff actions.
- Recovery from network interruptions.

Avoid reproducing the full administrative queue-management experience on mobile when it would create unnecessary complexity.

Use native navigation and interaction conventions. Preserve entered information when users navigate between related tasks, where safe.

### 11.3 Donor Experience

Donors should only encounter workflow interactions relevant to their own donations, recurring commitments, or account.

Do not expose internal assignment queues, staff decisions, beneficiary operations, or administrative workflow terminology in the donor experience.

## 12. Accessibility and Localization

Operational workflows must remain understandable and usable across languages, devices, and interaction methods.

- Use clear, action-oriented labels.
- Explain unfamiliar operational terminology.
- Do not communicate workflow states through color alone.
- Provide accessible names and states for interactive controls.
- Maintain logical keyboard navigation and focus management on Web.
- Support screen readers and native accessibility semantics on mobile.
- Make errors and blocked conditions available to assistive technology.
- Preserve readable layouts at increased text sizes.
- Localize all visible labels, instructions, errors, confirmations, and notifications in French and English.
- Format dates, times, and numbers according to the active locale.

When an action changes responsibility or workflow state, make the result perceivable without relying exclusively on animation or visual movement.

## 13. Privacy and Authorization

Operational workflows may involve sensitive beneficiary, institutional, financial, or personal information.

Apply the following rules:

- Enforce authorization through backend-controlled RBAC and ABAC policies.
- Scope access according to role, institution, assignment, action, and information sensitivity.
- Do not treat client-side visibility or role selection as authorization.
- Display only the information required for the current task.
- Keep beneficiary details and sensitive documents out of public interfaces and push notification content.
- Avoid exposing sensitive information in URLs, queue summaries, activity previews, or shared device notifications.
- Require appropriate authorization for assignment changes, reviews, decisions, and escalations.
- Clear or protect sensitive context when a user changes workspace or signs out.
- Preserve traceability for consequential operational actions.

A workflow must never offer a visual shortcut that bypasses the application's authorization requirements.

## 14. Reuse Guidelines

Use these patterns when designing or implementing:

- Frontline task assignment and follow-up.
- Beneficiary-related operational work.
- Institutional coordination.
- Campaign review and administrative decisions.
- Document review and information requests.
- Escalation and exception handling.
- Operational queues and work handoffs.

Combine these patterns with the relevant components defined in `06-components/`, including task items, beneficiary information, document display, status indicators, alerts, confirmations, and data tables.

Use `07-patterns-and-templates/data-management.md` for general record-management interactions. Use this document when the focus is the progression of work, responsibility, review, or handoff.

Individual screens and complete page layouts belong in `08-screen-specifications/`.

The objective is a predictable operational experience in which every authorized user can understand what needs attention, who is responsible, what can happen next, and whether an action has actually succeeded.
