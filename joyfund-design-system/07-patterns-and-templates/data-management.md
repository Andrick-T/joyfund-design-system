# Data Management

## 1. Purpose

This document defines reusable data management patterns across the JoyFund Web and native mobile applications.

It establishes how users interact with structured records, including creating, viewing, editing, updating, organizing, and managing information within their authorized workspace.

These patterns apply to relevant entities such as:

- Campaigns.
- Donor profiles.
- Donations and recurring commitments.
- Beneficiary records.
- Operational tasks and case information.
- Documents.
- Users and institutional records.
- Administrative data.

The goal is to make data management predictable, accurate, efficient, and safe without introducing unnecessary complexity.

## 2. Core Principles

All data management experiences must follow these principles:

- **Data integrity:** users must understand what they are changing and the consequences of their actions.
- **Authorization:** users may only access and modify records within their actual permissions.
- **Clarity:** record structure, editable fields, and action outcomes must be understandable.
- **Consistency:** similar data operations should follow similar interaction patterns.
- **Controlled modification:** consequential changes require appropriate validation and confirmation.
- **Recoverability:** users should be able to correct errors and recover from interrupted operations where possible.
- **Privacy:** sensitive information must remain protected throughout the experience.
- **Efficiency:** avoid unnecessary navigation, repeated data entry, and redundant confirmation.
- **Traceability:** important changes should have an appropriate history or audit trail.
- **Platform adaptation:** Web and native mobile experiences must respect their respective interaction conventions.

The interface must never imply that a change has been saved, approved, or applied before its authoritative outcome is known.

## 3. Data Management Lifecycle

Most record-management experiences follow a common lifecycle:

1. Discover or locate a record.
2. Open its details.
3. Review the available information.
4. Perform an authorized action.
5. Validate the requested changes.
6. Submit the operation.
7. Communicate the result.
8. Refresh or reconcile the displayed record state.

Not every operation requires all these stages.

For example, a simple reversible preference update may not require a confirmation dialog. A consequential campaign or beneficiary record change may require a more deliberate review.

Use the simplest workflow that protects the integrity and sensitivity of the information.

## 4. Record Discovery and Selection

Users must be able to locate records through appropriate lists, search, filters, and navigation.

### Discovery Principles

- Make the dataset and its scope clear.
- Present useful identifying information.
- Provide relevant status indicators.
- Support appropriate search and filtering.
- Avoid exposing unauthorized records.
- Preserve relevant search and filter context when opening and returning from a record.

### Record Selection

Selection may be required for:

- Opening a record.
- Comparing records.
- Performing an authorized bulk action.
- Exporting an eligible dataset.

Selection controls must clearly distinguish selected records from ordinary navigation.

Do not make an entire row behave ambiguously as both a navigation target and a multi-selection control.

## 5. Record Detail Views

### Purpose

Provide a structured view of an individual record and its relevant information.

### Structure

A detail view may include:

- Record title or primary identifier.
- Current status.
- Important summary information.
- Main attributes.
- Related records.
- Activity history.
- Associated documents.
- Available actions.

The information hierarchy must reflect the importance of each section.

### Detail View Rules

- Display information in clearly identified sections.
- Distinguish current values from historical activity.
- Use consistent formatting for dates, amounts, identifiers, and statuses.
- Avoid presenting internal technical identifiers as primary user-facing information.
- Show only information the current user is authorized to access.
- Provide a clear way to return to the originating list or workflow.

For sensitive records, avoid unnecessarily exposing detailed information in previews or compact summaries.

## 6. Creating Records

### Purpose

Allow authorized users to create new records through a clear and controlled form.

### Creation Pattern

A standard creation experience should include:

1. A clear indication of what is being created.
2. The minimum necessary input fields.
3. Relevant field instructions.
4. Appropriate validation.
5. A clear submission action.
6. Feedback on the resulting operation.

### Form Design

- Group related fields logically.
- Distinguish required and optional information.
- Use specialized inputs where appropriate.
- Avoid collecting unnecessary information.
- Provide meaningful defaults only when they are safe and unambiguous.
- Preserve valid entries when validation fails.
- Explain errors close to the relevant fields.

For long or complex records, divide the form into meaningful sections rather than presenting an unstructured collection of inputs.

Use multi-step forms only when they materially improve comprehension or reduce complexity.

### Creation Outcome

After submission:

- Display success only after the record has been authoritatively created.
- Provide the record's relevant next action.
- Avoid duplicate creation when a submission is repeated.
- If the outcome is uncertain, reconcile the operation before allowing another attempt.

Do not assume that a successful client-side submission means the record was persisted.

## 7. Editing Existing Records

### Purpose

Allow authorized users to update existing record information while preserving data integrity.

### Editing Principles

- Make the current record context clear.
- Show existing values accurately.
- Distinguish editable from read-only information.
- Preserve unchanged values.
- Validate modified information.
- Make the save action explicit.
- Communicate the result.

### Editing Flow

1. Open the record.
2. Select the appropriate edit action.
3. Review and modify eligible fields.
4. Validate the changes.
5. Review consequential modifications when necessary.
6. Submit the update.
7. Display the authoritative result.

### Unsaved Changes

If the user attempts to leave with unsaved modifications:

- Warn that changes may be lost.
- Offer a clear way to remain in the form.
- Allow the user to leave without saving when appropriate.
- Do not discard changes silently.

Where draft persistence is supported, communicate whether the draft is saved automatically or only when explicitly submitted.

### Concurrent Changes

A record may be modified by another authorized user while it is being edited.

When a conflict is detected:

- Inform the user that the record has changed.
- Avoid silently overwriting newer information.
- Present an appropriate refresh or reconciliation path.
- Preserve the user's local changes where safely possible.

The application must not imply that an outdated edit was successfully applied.

## 8. Saving and Submission States

All data management operations must communicate their actual state.

### Idle

No operation is currently being submitted.

### Submitting

The requested operation is being processed.

Prevent duplicate submissions where appropriate and provide visible feedback.

### Successful

The operation has been authoritatively accepted.

Refresh the affected record or relevant list so the displayed information reflects the updated state.

### Validation Error

The submitted information does not satisfy the applicable requirements.

Identify the relevant fields or sections and preserve valid entries.

### Operation Failed

The requested operation could not be completed.

Explain the problem without unnecessarily exposing technical details.

### Unknown Outcome

The application cannot determine whether the operation succeeded.

Retrieve the current record state before allowing a potentially duplicate operation.

Never display an unverified success state.

## 9. Updating Record Statuses

Some records have lifecycle states that can change through authorized actions.

Examples include:

- Campaign review and publication states.
- Beneficiary operational statuses.
- Task completion states.
- Document review states.
- Administrative approval states.

### Status Change Principles

- Display the current status clearly.
- Make available transitions understandable.
- Explain significant consequences.
- Require confirmation when a transition is consequential or difficult to reverse.
- Display the authoritative resulting status.
- Avoid allowing users to select arbitrary status values outside supported workflows.

The interface may present status-related actions, but valid transitions and authorization must be enforced by the backend.

Do not treat a visual status change as proof that the underlying workflow has been completed.

## 10. Bulk Data Operations

### Purpose

Allow authorized users to perform the same operation on multiple selected records when this genuinely improves efficiency.

Bulk operations are most relevant to Web-based administrative and operational workflows.

### Suitable Operations

Depending on permissions and business rules, bulk operations may include:

- Updating eligible record attributes.
- Assigning records.
- Changing supported statuses.
- Archiving eligible records.
- Exporting authorized datasets.

Not every operation should support bulk execution.

### Selection Experience

- Clearly indicate the number of selected records.
- Make selection scope understandable.
- Distinguish current-page selection from all-matching-record selection.
- Provide a clear way to deselect records.
- Preserve selection when appropriate during navigation.

### Confirmation

Before a consequential bulk operation:

- Identify the intended action.
- Communicate the number of affected records.
- Explain important consequences.
- Request explicit confirmation.

### Partial Success

Bulk operations may succeed for some records and fail for others.

The result must distinguish:

- Successfully processed records.
- Records that could not be processed.
- Records requiring further attention.

Do not present a partially completed operation as entirely successful.

Provide an appropriate way to inspect failures and retry only eligible records.

## 11. Destructive and Irreversible Actions

Actions that remove, invalidate, or permanently alter records require additional care.

Examples include:

- Deleting an eligible record.
- Archiving a record.
- Removing an attachment.
- Deactivating an account.
- Cancelling an operational assignment.
- Performing an irreversible administrative transition.

### Interaction Rules

- Clearly identify the affected record.
- Explain the consequence.
- Distinguish reversible from irreversible actions.
- Request explicit confirmation when warranted.
- Avoid ambiguous action labels such as "Continue" when the actual consequence is deletion or cancellation.
- Do not use visual styling as the only explanation of risk.

Where soft deletion, archiving, or restoration is supported, communicate the actual behavior rather than implying permanent deletion.

Financial transaction records and other legally or operationally significant records must not be presented as ordinary deletable content.

## 12. Documents and Attachments

Document-related operations may include:

- Viewing a document.
- Uploading an attachment.
- Replacing a document.
- Removing an eligible attachment.
- Downloading an authorized file.

### Interaction Rules

- Clearly identify the document and its associated record.
- Communicate supported file requirements before upload.
- Show upload progress where available.
- Distinguish upload completion from document approval.
- Provide appropriate error recovery.
- Confirm before removing an attachment when removal has meaningful consequences.

Document content must remain subject to authorization and privacy controls.

Do not assume that a document is safe, verified, or approved merely because it has been uploaded successfully.

## 13. Data Import and Export

Where supported, data import and export must follow controlled workflows.

### Import

The interface may provide:

- File selection.
- Format requirements.
- Import validation feedback.
- Preview or summary of records to be processed.
- Submission confirmation.
- Results and error reporting.

Clearly distinguish between:

- File received.
- File validated.
- Records imported.
- Records rejected.

A successful file upload does not mean the imported data has been accepted.

### Export

Before initiating an export:

- Identify the dataset.
- Communicate the applicable filters or scope.
- Respect the user's data-access permissions.
- Avoid exporting information beyond the authorized scope.

Sensitive exports must use approved secure delivery and access mechanisms.

Do not expose private records through publicly accessible download URLs.

## 14. History and Change Visibility

For records where change history is relevant, provide an appropriate activity or audit presentation.

It may include:

- Creation.
- Modification.
- Status transitions.
- Assignment changes.
- Document operations.
- Other meaningful events.

### History Principles

- Present events in a clear chronological order.
- Distinguish the event date from the record creation date.
- Identify the responsible actor where disclosure is appropriate.
- Describe changes in understandable language.
- Avoid exposing internal system details unnecessarily.

The donor-facing or frontline-facing activity history must not automatically expose the full administrative audit trail.

Detailed audit retention, access, and integrity are backend responsibilities.

## 15. Web and Native Mobile Adaptation

### Web

The Web application is the primary environment for complex data management and administration.

It may use:

- Data tables.
- Structured detail pages.
- Multi-section forms.
- Filterable record lists.
- Bulk selection and actions.
- Comparison and review layouts.
- Import and export workflows.

Use available screen space to improve clarity and productivity without creating unnecessarily dense interfaces.

### Native Mobile

The native mobile application should prioritize focused record interactions.

It may use:

- Compact record summaries.
- Native forms and input controls.
- Focused detail views.
- Contextual action menus.
- Native confirmation patterns.
- Step-based flows where necessary.

Avoid reproducing complex administrative tables or bulk workflows as compressed mobile interfaces.

Frontline users must be able to complete their supported operational tasks without requiring the full Web administration experience.

### Shared Behavior

Both platforms must preserve consistent:

- Record meaning.
- Validation outcomes.
- Status semantics.
- Authorization requirements.
- Business consequences.
- Localization.
- Data integrity.

## 16. Privacy and Authorization

Data management often involves sensitive personal, financial, and institutional information.

Apply the following rules:

- Enforce authorization for every record operation.
- Respect role, institution, assignment, and record-level restrictions.
- Collect and display only necessary information.
- Prevent unauthorized record enumeration.
- Protect sensitive information in forms, previews, exports, and notifications.
- Validate every submitted change on the backend.
- Do not rely on disabled controls or hidden actions as security mechanisms.
- Apply appropriate safeguards to consequential operations.

Beneficiary records and associated documents require particular care.

Users must not gain access to sensitive information simply because they can navigate to a record or submit an identifier.

## 17. Accessibility and Localization

All data management experiences must support French and English.

- Use semantic labels and headings.
- Associate validation messages with relevant fields.
- Communicate saving and submission states to assistive technologies.
- Maintain visible keyboard focus on Web.
- Respect native accessibility conventions on mobile.
- Ensure destructive actions are clearly communicated.
- Support text scaling and responsive layouts.
- Format dates, amounts, and identifiers consistently.
- Ensure translated content remains understandable and does not break the interface.

Critical changes must not depend exclusively on color, iconography, or animation to communicate their meaning.

## 18. Reuse and Selection Guidance

| Situation                            | Pattern                           |
| ------------------------------------ | --------------------------------- |
| Creating a new campaign or record    | Record creation form              |
| Reviewing an existing record         | Record detail view                |
| Updating editable information        | Record editing                    |
| Changing an eligible lifecycle state | Controlled status transition      |
| Modifying multiple records           | Bulk operation                    |
| Removing an attachment               | Document removal confirmation     |
| Importing structured records         | Controlled import workflow        |
| Exporting authorized information     | Scoped export workflow            |
| Reviewing significant changes        | Activity or history view          |
| Resolving conflicting edits          | Record refresh and reconciliation |

Choose the simplest suitable pattern for the record type, operation, and level of risk.

## 19. Boundaries

This document defines reusable data management interaction patterns.

It does not define:

- Entity-specific data schemas.
- Backend CRUD architecture.
- Database operations.
- Business validation rules.
- Authorization policies or permission models.
- Campaign approval workflows.
- Beneficiary case-management rules.
- Document storage or scanning infrastructure.
- Import and export processing architecture.
- Individual screen specifications.
- Exact component implementations.

The interface presents and coordinates authorized data operations. The backend remains responsible for validation, authorization, persistence, transaction integrity, and audit enforcement.
