# Error Recovery

**Document:** `03-user-experience/interaction-patterns/error-recovery.md`  
**Status:** Proposed  
**Version:** 1.0.0  
**Scope:** Web and native mobile applications

## 1. Purpose

This document defines how JoyFund helps users recover from failed, interrupted, or inconsistent interactions.

It establishes:

- Recovery behavior after failed operations.
- Preservation of user input and task context.
- Retry and resubmission rules.
- Handling of uncertain operation outcomes.
- Recovery from session, network, and data conflicts.
- Safe continuation of interrupted workflows.

It complements `feedback-and-confirmation.md` and `loading-and-empty-states.md`. It does not redefine their visual components or general feedback semantics.

## 2. Recovery Principles

Every recoverable error should follow these principles:

1. **Protect user data:** Preserve valid, non-sensitive input whenever possible.
2. **Prevent duplicate actions:** Never encourage an unsafe retry.
3. **Explain the next step:** Make recovery understandable and actionable.
4. **Preserve context:** Return users to the relevant task rather than restarting an entire workflow.
5. **Respect authorization:** Never bypass access controls to recover a task.
6. **Distinguish certainty:** Separate confirmed failures from operations with unknown outcomes.
7. **Avoid unnecessary repetition:** Do not make users re-enter information or repeat completed steps without a reason.

Recovery must prioritize data integrity and operational safety over speed.

## 3. Error Classification

The interface must distinguish errors according to their recovery requirements.

| Error category       | Example                                                                 | Recovery approach                                                |
| -------------------- | ----------------------------------------------------------------------- | ---------------------------------------------------------------- |
| Input error          | Invalid field value.                                                    | Correct the affected input.                                      |
| Network error        | Connection lost during a request.                                       | Retry only when safe; check operation status when necessary.     |
| Service error        | Backend temporarily unavailable.                                        | Preserve context and offer a safe retry.                         |
| Authentication error | Session expired.                                                        | Reauthenticate and return to the intended destination when safe. |
| Authorization error  | User lacks permission.                                                  | Explain the restriction without exposing protected information.  |
| Conflict error       | Record changed during editing.                                          | Refresh or reconcile changes before resubmission.                |
| Resource error       | Requested campaign or record no longer exists.                          | Explain unavailability and provide an appropriate alternative.   |
| Unknown outcome      | Request may have reached the server, but confirmation was not received. | Verify the current state before repeating the operation.         |

Error classification should be based on reliable system information, not assumptions made by the frontend.

## 4. Retry and Resubmission Rules

### 4.1 Safe Retry

A retry may be offered when:

- The operation is known to have failed before execution.
- The operation is explicitly safe to repeat.
- The backend supports idempotent processing.
- The current state has been checked where necessary.

The retry action must:

- Be clearly labelled.
- Preserve relevant input.
- Prevent unintended repeated taps or submissions.
- Communicate the result of the new attempt.

### 4.2 Unsafe Retry

Do not automatically retry operations when their outcome is uncertain and repetition could create duplicate effects.

This is particularly important for:

- Donation submissions.
- Payment initiation.
- Recurring contribution creation.
- Financial account changes.
- Administrative actions that create or modify records.

When the outcome is unknown, check the authoritative operation status before offering another submission.

The frontend must not independently decide that an uncertain financial operation failed.

### 4.3 Automatic Retry

Automatic retries may be used only for operations where repetition is safe and the retry policy is defined.

They must:

- Have bounded attempts.
- Avoid aggressive repeated requests.
- Respect service and network conditions.
- Stop when the operation reaches a terminal state.
- Avoid repeating user-visible side effects.

Do not implement unrestricted retry loops.

## 5. Preserving User Work

When an operation fails, the interface should preserve:

- Valid form values.
- Selected filters and search terms.
- Current workflow step.
- Relevant navigation context.
- Non-sensitive draft information.

The interface must not preserve authentication secrets, OTPs, payment credentials, or other sensitive values unnecessarily.

If a session expires:

- Do not silently submit the previous operation under a new session.
- Require authentication where appropriate.
- Return the user to the intended destination only after successful authentication.
- Revalidate permissions and resource availability before continuing.

Sensitive information must not be placed in URLs, browser history, or insecure local storage.

## 6. Workflow Recovery

Multi-step tasks must recover at the smallest safe level.

| Failure point                          | Expected recovery                                       |
| -------------------------------------- | ------------------------------------------------------- |
| Before submission                      | Allow correction without losing completed fields.       |
| During a recoverable request           | Preserve the current step and relevant input.           |
| After a confirmed successful operation | Show the completed state; do not repeat the action.     |
| After a confirmed failure              | Offer the appropriate correction or safe retry.         |
| After an uncertain outcome             | Verify the current state before resubmission.           |
| After session expiration               | Reauthenticate and restore the task context where safe. |

A workflow must not return to its beginning merely because an unrelated section failed.

Completed actions must remain completed unless an explicit and authorized reversal is available.

## 7. Payment and Recurring Donation Recovery

Financial operations require stricter recovery behavior.

### 7.1 Uncertain Payment Outcomes

If payment confirmation is interrupted:

- Display that the payment status is being verified or remains unconfirmed.
- Do not display a success state without authoritative confirmation.
- Do not immediately initiate another payment.
- Provide a way to check the current transaction status where supported.

### 7.2 Confirmed Payment Failure

If failure is confirmed:

- Explain that the transaction was not completed.
- Provide an appropriate next action.
- Allow another attempt only when the previous attempt's status is established.
- Preserve non-sensitive donation information where safe.

### 7.3 Recurring Commitment Errors

If creating or modifying a recurring commitment fails:

- Preserve the current commitment state.
- Clearly distinguish an unsuccessful change from a completed change.
- Do not imply that a modification took effect before confirmation.
- Verify the current commitment before allowing another potentially conflicting change.

Cancellation must also communicate its confirmed status and effect on future contributions.

Detailed payment and recurring-operation rules remain in:

- `user-flows/payment-processing.md`
- `user-flows/guest-recurring-donation.md`
- `user-flows/recurring-management.md`

## 8. Data Conflict Recovery

When the data being edited has changed elsewhere:

1. Identify that the information is no longer current.
2. Preserve the user's unsaved changes where safe.
3. Retrieve the latest authorized version.
4. Explain that the record has changed.
5. Allow the user to review and reconcile the differences.
6. Submit the update only after the conflict is resolved.

Do not silently overwrite newer information.

The backend remains responsible for concurrency control and authoritative data integrity.

## 9. Frontline and Administrative Recovery

Operational workflows may involve sensitive records and multiple authorized users.

Requirements:

- Preserve non-sensitive form input during recoverable interruptions.
- Revalidate access before restoring a protected record.
- Avoid exposing beneficiary information in generic error messages.
- Identify record conflicts before allowing updates.
- Prevent duplicate creation of operational records where possible.
- Maintain auditability of successful changes and authorized recovery actions.

If access has been revoked, the interface must not restore protected information simply because it was previously displayed.

## 10. Web and Native Mobile Recovery

### Web

- Preserve relevant navigation and form context.
- Use safe redirects after authentication.
- Avoid resubmitting forms through browser refresh when the previous operation may already have succeeded.
- Provide a clear recovery route when a requested page or resource is unavailable.
- Respect browser history without repeating irreversible actions.

### Native Mobile

- Preserve recoverable task context when the application moves to the background.
- Handle network interruptions and application restarts safely.
- Revalidate sensitive data and permissions when returning to an interrupted task.
- Avoid assuming that a locally retained operation was successfully synchronized.
- Clearly communicate when the user must reconnect to continue.

Offline persistence and synchronization require an explicitly approved platform and security strategy.

## 11. Security and Privacy

Recovery mechanisms must not weaken security.

- Revalidate authorization on protected requests.
- Do not expose internal exceptions, tokens, credentials, or provider responses.
- Avoid storing sensitive recovery data in insecure client-side storage.
- Do not expose beneficiary information in error messages or notification previews.
- Use secure, scoped mechanisms for restoring guest donation access.
- Do not treat a previously authenticated session as permanent authorization.

Refer to `11-security-and-trust/` for the detailed security requirements.

## 12. Acceptance Criteria

A recovery implementation is acceptable when:

- Errors are classified according to their actual operational state.
- Users receive an appropriate recovery action.
- Valid non-sensitive input is preserved where possible.
- Uncertain operations are not blindly repeated.
- Completed operations are not unintentionally duplicated.
- Authentication recovery preserves task context safely.
- Data conflicts do not silently overwrite newer information.
- Protected information remains inaccessible without current authorization.
- Financial recovery follows authoritative transaction status.
- Web and native mobile recovery behavior respects platform conventions.
- Recovery messages and actions are available in French and English.

## 13. Open Implementation Decisions

| ID      | Decision required                                                                 |
| ------- | --------------------------------------------------------------------------------- |
| REC-001 | Which non-sensitive workflow drafts may be persisted locally.                     |
| REC-002 | Session-expiration and task-restoration behavior for each protected workflow.     |
| REC-003 | Backend status-check capabilities for uncertain financial operations.             |
| REC-004 | Retry policies for individual API operations.                                     |
| REC-005 | Conflict-resolution capabilities for concurrently edited operational records.     |
| REC-006 | Offline recovery and synchronization capabilities for frontline mobile workflows. |

These decisions must be resolved with the relevant backend and platform specifications before implementation.

## 14. Maintenance

Update this document when recovery policies, backend operation guarantees, session behavior, or platform capabilities change.

Specific error messages belong in the relevant localization and content documentation. Component appearance belongs in `06-components/feedback/`. Feature-specific recovery sequences belong in their corresponding user flows.

**End of document.**
