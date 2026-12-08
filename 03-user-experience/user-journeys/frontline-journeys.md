# Frontline User Journeys

**Document ID:** JF-UX-JNY-006  
**Repository Path:** `03-user-experience/user-journeys/frontline-journeys.md`  
**Status:** Proposed  
**Version:** 1.0.0  
**Last Updated:** December 2026  
**Scope:** Social Workers, Receptionists, Hospital Administrators, Web Application, Native Mobile Application

---

## 1. Purpose

This document defines the user journeys of JoyFund's frontline and institutional users.

It describes how authenticated operational users access their workspaces, review assigned responsibilities, interact with authorized records, perform operational tasks, and monitor relevant activity.

Unlike donor journeys, frontline journeys are primarily operational. They involve structured workflows, institutional responsibilities, and potentially sensitive information.

The experience must therefore prioritize:

- Operational clarity.
- Role-appropriate access.
- Secure handling of beneficiary information.
- Task efficiency.
- Reliable status communication.
- Accountability and traceability.
- Usability in real working conditions.
- Consistency between web and native mobile experiences.

This document covers the expected experience of:

- Social Workers.
- Receptionists.
- Hospital Administrators.

It also defines shared principles for institutional workflows and clarifies the boundaries between frontline users and platform administrators.

The document describes intended experiences. It does not establish that every workflow, permission, or backend capability already exists.

## 2. Frontline Experience Context

### 2.1 What Frontline Means in JoyFund

Frontline users are authenticated individuals who interact with JoyFund to perform operational activities associated with campaigns, institutional processes, or beneficiary support.

Their experience differs from the donor experience in several important ways:

- They access protected application areas.
- Their available actions depend on assigned roles and permissions.
- Their access may depend on institutional membership and operational assignments.
- They may interact with confidential or sensitive records.
- Their activities may require auditability.
- Their workflows must reflect actual institutional responsibilities.

Frontline users must not receive unrestricted access merely because they have authenticated successfully.

### 2.2 Frontline Product Direction

The confirmed product direction is:

- Frontline functionality is part of the same native mobile application used by donors.
- Frontline users are a secondary mobile audience.
- Frontline authentication is mandatory.
- Access to beneficiary information follows least-privilege principles.
- Authorization is enforced by the backend.
- Role-specific interfaces are presented according to the authenticated user's actual permissions.

The web application remains an important environment for more detailed operational and administrative work.

### 2.3 One Application, Role-Aware Experience

JoyFund must not require a separate mobile application solely for frontline users.

The same native mobile application may expose different experiences according to the user's authorized role.

However:

- Selecting a role in the interface does not grant permission.
- Hiding a screen does not replace backend authorization.
- A user must not gain access to another institution's records by changing navigation state.
- Role switching, where supported, must be based on actual backend-issued permissions.

## 3. Frontline User Groups

JoyFund currently defines three institutional roles relevant to this document.

| Role             | Primary responsibility                                           | Intended experience                    |
| ---------------- | ---------------------------------------------------------------- | -------------------------------------- |
| `SOCIAL_WORKER`  | Authorized social and beneficiary-related operational activities | Task-oriented operational workspace    |
| `RECEPTIONIST`   | Authorized reception and administrative intake activities        | Focused reception workspace            |
| `HOSPITAL_ADMIN` | Authorized institutional oversight and management                | Institutional administration workspace |

These roles are distinct from the donor role and the platform administrator role.

### 3.1 Social Worker

A Social Worker is an authenticated operational user who performs authorized activities related to social support and beneficiary workflows.

Potential activities include:

- Reviewing assigned work.
- Accessing authorized beneficiary records.
- Updating permitted operational information.
- Recording relevant activity.
- Reviewing task or case status.
- Monitoring assigned responsibilities.

The exact scope of these activities must be validated against existing backend workflows.

### 3.2 Receptionist

A Receptionist is an authenticated institutional user whose intended responsibilities relate to reception and approved administrative intake processes.

Potential activities may include:

- Reviewing authorized reception tasks.
- Recording permitted intake information.
- Updating administrative statuses.
- Accessing limited information necessary for reception activities.
- Referring cases or requests to authorized personnel.

These are proposed experience capabilities, not confirmed permissions.

The final scope must be established through backend and institutional workflow validation.

### 3.3 Hospital Administrator

A Hospital Administrator is an authenticated institutional user responsible for authorized oversight within an assigned institution.

Potential activities may include:

- Reviewing institutional operational information.
- Monitoring relevant workflow status.
- Managing authorized institutional resources or users, where supported.
- Reviewing operational activity.
- Accessing approved institutional reports.

The role must not automatically imply access to every beneficiary record or unrestricted platform administration.

### 3.4 Platform Administrator Boundary

`SYSTEM_ADMIN` is a separate platform-level role.

Its responsibilities are outside the main scope of frontline journeys.

Platform administration must not be confused with institutional administration.

A Hospital Administrator operates within an authorized institutional scope. A System Administrator operates within a separately authorized platform scope.

## 4. Journey Participants and System Context

| Participant                       | Responsibility                                                 |
| --------------------------------- | -------------------------------------------------------------- |
| Frontline User                    | Performs authorized operational activities                     |
| JoyFund Native Mobile Application | Provides task-oriented mobile workflows                        |
| JoyFund Web Application           | Provides expanded operational and administrative experiences   |
| Shared Backend                    | Maintains authoritative records and permissions                |
| Authentication Services           | Verify identity and manage sessions                            |
| Authorization Services            | Evaluate role and contextual access                            |
| Institutional Organization        | Defines the operational context within which access is granted |
| Notification Services             | Communicate relevant authorized operational events             |
| Audit Services                    | Record relevant operational actions where supported            |

The backend remains authoritative for all records, permissions, workflow transitions, and audit events.

## 5. Frontline Journey Principles

All frontline experiences must follow these principles.

### 5.1 Authentication Before Protected Access

Frontline users must authenticate before accessing protected operational information.

Public campaign browsing may remain available without authentication, but operational records and protected workflows require authorization.

### 5.2 Least-Privilege Access

Users must access only the information and actions necessary for their assigned responsibilities.

### 5.3 Contextual Authorization

Access must consider more than the user's role.

Relevant factors may include:

- Assigned institution.
- Assigned case or task.
- Relationship with the beneficiary.
- Workflow state.
- Requested action.
- Data sensitivity.
- Applicable organizational restrictions.

### 5.4 Task-Oriented Experience

The interface should help users identify what requires their attention and what action is appropriate next.

### 5.5 Dignity and Beneficiary Protection

Beneficiaries must be represented respectfully.

The interface must avoid stigmatizing language, unnecessary exposure, or decorative representations that compromise dignity.

### 5.6 Operational Accuracy

The application must communicate authoritative workflow states.

It must not imply that an action has been completed before the backend confirms it.

### 5.7 Accountability

Relevant operational actions must be traceable through appropriate backend mechanisms.

### 5.8 Mobile Usability

Mobile workflows must account for:

- Limited screen space.
- Variable network conditions.
- Short operational interactions.
- Accessibility needs.
- Secure device usage.
- Context switching during work.

## 6. High-Level Frontline Journey

The shared frontline journey consists of the following stages.

| Stage                  | User activity                         | Expected experience                         |
| ---------------------- | ------------------------------------- | ------------------------------------------- |
| 1. Authentication      | Signs in                              | Secure access                               |
| 2. Workspace entry     | Opens the authorized operational area | Role-aware navigation                       |
| 3. Work overview       | Reviews assigned responsibilities     | Clear operational priorities                |
| 4. Work selection      | Opens an authorized task or record    | Contextual access                           |
| 5. Information review  | Reviews permitted information         | Relevant and privacy-conscious presentation |
| 6. Operational action  | Performs an authorized action         | Clear forms and confirmation                |
| 7. Status verification | Reviews the updated state             | Reliable feedback                           |
| 8. Activity follow-up  | Reviews relevant work history         | Traceable operational context               |
| 9. Session management  | Continues work or signs out           | Secure session handling                     |

Not every role follows every stage or has access to the same actions.

## 7. Shared Journey — Authentication and Workspace Entry

**User objective:** Securely access the operational workspace associated with their authorized responsibilities.

### 7.1 Sign-In

Frontline authentication is mandatory.

The user must complete the approved authentication process before accessing protected workflows.

The sign-in experience must:

- Clearly identify the authentication action.
- Support the approved credentials or authentication method.
- Provide localized feedback.
- Handle failed attempts safely.
- Provide an appropriate recovery route.
- Avoid exposing sensitive information.

### 7.2 Session Validation

After successful authentication, JoyFund must establish the user's authorized session.

The backend must provide or resolve the relevant authorization context.

The interface must not rely on a locally selected role as proof of authorization.

### 7.3 Workspace Resolution

The application should present the operational workspace associated with the authenticated user's actual permissions.

Examples:

- Social Worker workspace.
- Receptionist workspace.
- Hospital Administrator workspace.

If the user has multiple authorized roles, the application may provide a role or workspace selection mechanism, subject to validated multi-role behavior.

### 7.4 Access Denied

If the user does not have permission to access a requested workspace:

- The application must deny access.
- It must not expose protected record details.
- It should provide a safe route to an authorized workspace.
- It must communicate the situation without revealing internal security information.

## 8. Social Worker Journey

**Primary objective:** Manage authorized social and beneficiary-related operational responsibilities efficiently and securely.

The Social Worker experience is expected to be the most beneficiary-oriented frontline journey.

### 8.1 Stage 1 — Opening the Social Worker Workspace

The Social Worker signs in and enters the authorized operational workspace.

The workspace should prioritize relevant operational information.

Potential overview elements include:

- Assigned work.
- Pending actions.
- Recent operational activity.
- Relevant workflow alerts.
- Authorized beneficiary-related tasks.
- Items requiring attention.

Only information permitted by the user's current authorization context may be displayed.

The interface should avoid presenting unverified counts or misleading operational metrics.

### 8.2 Stage 2 — Reviewing Assigned Work

The Social Worker reviews tasks or cases assigned to them.

Potential information includes:

- Task or case reference.
- Relevant operational status.
- Priority, where defined.
- Assignment context.
- Required next action.
- Relevant dates.
- Authorized beneficiary reference.

The interface must distinguish assigned work from general institutional information.

A Social Worker must not automatically gain access to every record within an institution.

### 8.3 Stage 3 — Opening an Authorized Record

When opening a task or beneficiary-related record, the application must verify access through the backend.

The record view should present only the information necessary for the current task.

Potential sections may include:

- Basic authorized identification information.
- Relevant operational context.
- Current workflow status.
- Authorized notes or activity.
- Available actions.

Sensitive information must be omitted unless explicitly necessary and authorized.

### 8.4 Stage 4 — Reviewing Beneficiary Information

The Social Worker may need access to specific beneficiary information to perform an assigned activity.

The interface must:

- Use respectful terminology.
- Present information in a clear hierarchy.
- Avoid unnecessary duplication.
- Clearly identify sensitive fields where appropriate.
- Avoid exposing confidential details in public or shared contexts.
- Respect field-level and object-level authorization.

The design must not assume that all Social Workers have identical access to all beneficiary information.

### 8.5 Stage 5 — Performing an Operational Action

Potential operational actions may include:

- Updating an authorized record.
- Recording an activity.
- Adding permitted notes.
- Updating a workflow status.
- Submitting an operational assessment, where supported.
- Referring work to another authorized user, where supported.

The available actions must be determined by the actual backend workflow and user permissions.

Before submitting a consequential change, the interface must communicate:

- What is being changed.
- Which record is affected.
- Whether the action is reversible.
- Whether additional information is required.

### 8.6 Stage 6 — Confirming the Result

After submission, the application must display the authoritative outcome.

Possible outcomes include:

- Action completed.
- Action pending.
- Action rejected.
- Action failed.
- Access no longer valid.
- Record changed by another authorized user.

The application must not optimistically communicate irreversible completion without authoritative confirmation.

### 8.7 Stage 7 — Reviewing Activity

Where supported, the Social Worker should be able to review relevant activity associated with assigned work.

Activity information may include:

- Action performed.
- Date and time.
- Responsible user, where authorized.
- Previous and current status, where appropriate.
- Relevant operational reference.

The interface must not expose restricted audit information.

### 8.8 Social Worker Journey Summary

| Stage              | Expected outcome                             |
| ------------------ | -------------------------------------------- |
| Authentication     | Secure access established                    |
| Workspace entry    | Authorized Social Worker workspace displayed |
| Assigned work      | Relevant assignments visible                 |
| Record access      | Authorized record information available      |
| Information review | Relevant information presented safely        |
| Operational action | Permitted activity submitted                 |
| Confirmation       | Authoritative result displayed               |
| Follow-up          | Relevant activity remains accessible         |

## 9. Receptionist Journey

**Primary objective:** Perform authorized reception and intake-related activities within an institutional context.

The Receptionist experience must be designed around validated institutional processes.

It must not assume that Receptionists have the same access as Social Workers.

### 9.1 Stage 1 — Opening the Reception Workspace

The Receptionist signs in and enters the authorized reception workspace.

The workspace may prioritize:

- Pending reception tasks.
- Relevant intake activities.
- Recently processed items.
- Items requiring follow-up.
- Approved operational notices.

These elements are conditional on actual workflow support.

### 9.2 Stage 2 — Reviewing Reception Work

The Receptionist reviews the tasks or requests available within their authorized scope.

Potential information includes:

- Operational reference.
- Current status.
- Date received.
- Required action.
- Relevant non-sensitive identification information.

The interface must avoid exposing unnecessary beneficiary information.

### 9.3 Stage 3 — Recording Authorized Information

Where an intake process exists, the Receptionist may be permitted to record specific administrative information.

Potential interactions include:

- Entering validated intake information.
- Confirming receipt of information.
- Updating permitted administrative fields.
- Recording an authorized reception event.
- Forwarding an item to the appropriate operational team.

These actions remain proposed until the actual workflow and permissions are confirmed.

### 9.4 Stage 4 — Reviewing and Submitting

Before submitting an intake action, the interface must:

- Show the information being submitted.
- Identify required fields.
- Validate data.
- Clearly communicate the destination or next workflow stage where known.
- Avoid implying that an administrative submission constitutes a clinical or social assessment.

### 9.5 Stage 5 — Confirmation and Follow-Up

After submission, the application must communicate:

- Whether the operation succeeded.
- The relevant reference.
- The resulting status.
- The next authorized step, where available.

If the operation fails, previously entered safe information should be preserved where possible.

### 9.6 Receptionist Access Boundaries

The Receptionist role must not automatically permit:

- Full beneficiary case management.
- Access to unrestricted social assessments.
- Access to unrelated beneficiary records.
- Modification of sensitive operational decisions.
- Institutional administration.
- Platform administration.

Actual permissions must be validated against backend authorization rules.

### 9.7 Receptionist Journey Summary

| Stage             | Expected outcome                         |
| ----------------- | ---------------------------------------- |
| Authentication    | Secure access established                |
| Workspace entry   | Reception workspace displayed            |
| Work review       | Authorized intake tasks visible          |
| Information entry | Permitted information recorded           |
| Submission        | Validated operation submitted            |
| Confirmation      | Authoritative result displayed           |
| Follow-up         | Relevant administrative status available |

## 10. Hospital Administrator Journey

**Primary objective:** Monitor and manage authorized institutional operations within the scope of the assigned institution.

The Hospital Administrator experience is more oversight-oriented than the Social Worker or Receptionist experience.

### 10.1 Stage 1 — Opening the Institutional Workspace

The Hospital Administrator signs in and enters the authorized institutional workspace.

Potential overview information includes:

- Institutional operational status.
- Relevant workflow summaries.
- Pending administrative actions.
- Authorized user or assignment information.
- Recent institutional activity.
- Approved operational reports.

The dashboard must not display metrics that cannot be reliably calculated from authoritative data.

### 10.2 Stage 2 — Reviewing Institutional Activity

The administrator may review institution-level information within their authorized scope.

Potential information includes:

- Operational activity summaries.
- Work distribution.
- Relevant workflow statuses.
- Pending administrative matters.
- Institutional performance indicators, where validated.

Access to individual beneficiary records must remain restricted according to applicable authorization rules.

### 10.3 Stage 3 — Managing Institutional Resources

Where supported, the Hospital Administrator may manage approved institutional resources.

Potential activities may include:

- Reviewing institutional user assignments.
- Managing authorized operational settings.
- Reviewing workflow allocations.
- Managing approved institutional information.
- Performing validated administrative actions.

The final permissions must be confirmed through backend and organizational governance.

### 10.4 Stage 4 — Reviewing Reports

The administrator may access approved reports relevant to their institutional responsibilities.

Reports must:

- Use authoritative data.
- Clearly define reporting periods.
- Distinguish completed and pending operations.
- Respect data sensitivity.
- Avoid exposing unnecessary personal information.
- Explain unavailable or incomplete information.

### 10.5 Stage 5 — Performing Administrative Actions

Before performing an administrative action, the interface must identify:

- The affected institutional resource.
- The proposed change.
- The user's authorization context.
- The operational consequences.
- Whether confirmation is required.

High-impact actions should use explicit confirmation and appropriate safeguards.

### 10.6 Stage 6 — Monitoring Results

After an administrative action, the application must display the authoritative outcome.

The administrator should be able to identify relevant changes without receiving unrestricted access to confidential records.

### 10.7 Hospital Administrator Access Boundaries

Hospital Administrators must not automatically receive:

- Platform-wide administration.
- Access to other institutions.
- Unrestricted access to all beneficiary records.
- Permission to modify platform-wide security configuration.
- Access to unrelated donor personal information.

Institutional administration and platform administration must remain separate.

### 10.8 Hospital Administrator Journey Summary

| Stage                 | Expected outcome                                  |
| --------------------- | ------------------------------------------------- |
| Authentication        | Secure access established                         |
| Workspace entry       | Authorized institutional workspace displayed      |
| Operational review    | Institutional information accessible within scope |
| Resource management   | Permitted administrative actions available        |
| Reporting             | Authorized and accurate reports displayed         |
| Administrative action | Explicitly confirmed operation submitted          |
| Monitoring            | Authoritative results visible                     |

## 11. Shared Frontline Task Management Experience

Task-oriented interactions may be shared across frontline roles where the underlying workflow supports them.

### 11.1 Task Presentation

A task item should communicate the information required for the user to decide what to do next.

Potential attributes include:

- Task reference.
- Short title.
- Status.
- Assignment information.
- Relevant date.
- Priority, where defined.
- Next authorized action.

The interface should avoid showing unnecessary personal information in task lists.

### 11.2 Task Status

Task status labels must reflect actual backend workflow states.

Possible conceptual categories include:

- New.
- Assigned.
- In progress.
- Pending.
- Completed.
- Cancelled.
- Blocked.

These are illustrative categories, not a confirmed JoyFund status vocabulary.

### 11.3 Task Actions

Task actions may include:

- Open.
- Review.
- Update.
- Submit.
- Refer.
- Complete.

Only actions supported by the relevant workflow and authorized for the current user should be displayed.

### 11.4 Task Priority

If priority is supported, the interface must use explicit labels and meaningful visual distinction.

Color alone must never communicate priority.

### 11.5 Task Empty States

If no tasks are assigned or available, the interface should:

- Clearly communicate the absence of current work.
- Avoid suggesting that an error occurred.
- Provide an appropriate refresh or support action where relevant.
- Avoid displaying fabricated activity or sample records as real information.

## 12. Beneficiary Information and Record Protection

Beneficiary-related information requires special protection.

### 12.1 Beneficiary as a Protected Data Subject

Beneficiaries are individuals whose information may be handled through institutional or social support workflows.

The existence of beneficiary records does not imply that beneficiaries are direct JoyFund application users.

No beneficiary self-service experience should be assumed without a separate product decision.

### 12.2 Access Control

Access to beneficiary information must follow:

- Role-based authorization.
- Attribute-based authorization.
- Object-level authorization.
- Field-level authorization where necessary.
- Institutional boundaries.
- Assignment and workflow context.
- Least-privilege principles.

### 12.3 Information Minimization

The interface should present only information necessary for the current task.

Sensitive information must not appear unnecessarily in:

- Task previews.
- Dashboard summaries.
- Push notification content.
- Shared-device previews.
- Public campaign interfaces.
- Unprotected URLs.
- Analytics events.

### 12.4 Beneficiary Identification

The interface should avoid unnecessary exposure of full identifying information.

Where appropriate, use limited identification details until the user enters an authorized record context.

### 12.5 Documents and Attachments

If beneficiary documents are supported:

- Access must be authorized.
- Sensitive previews must be protected.
- Download and sharing behavior must follow security policy.
- Document metadata must not expose unnecessary sensitive details.
- Retention and deletion behavior must follow approved policy.

The existence of a document management workflow must be validated before designing its detailed interface.

## 13. Mobile and Web Platform Experience

### 13.1 Native Mobile Application

The native mobile application is the primary mobile environment for frontline users.

It should prioritize:

- Fast access to assigned work.
- Focused operational actions.
- Clear task and record status.
- Secure access to authorized information.
- Minimal navigation overhead.
- Clear feedback after submissions.
- Resilience under variable network conditions.

The mobile experience should not reproduce the full web dashboard at a smaller size.

### 13.2 Web Application

The web application may support more detailed operational and administrative tasks.

It should accommodate:

- Expanded data presentation.
- More complex administrative workflows.
- Detailed record review.
- Longer forms.
- Institutional reporting.
- Broader operational navigation.

The exact division of capabilities between web and mobile must be established through product and technical validation.

### 13.3 Shared Experience Foundations

Web and mobile must share:

- Authorization rules.
- Role definitions.
- Workflow meaning.
- Status vocabulary.
- Data protection requirements.
- French and English localization.
- Accessibility principles.
- Operational feedback expectations.

### 13.4 Cross-Platform Continuity

Where a task is accessible on both platforms:

- Its authoritative state must remain consistent.
- Changes must be reflected across supported clients.
- The application must handle stale information.
- Concurrent updates must be communicated accurately.
- A user must not bypass permissions by switching platforms.

## 14. Connectivity and Operational Resilience

Frontline users may work in environments where connectivity is inconsistent.

The experience must account for network interruptions without compromising data integrity.

### 14.1 Network States

The application must handle:

- Online.
- Loading.
- Slow connection.
- Temporary disconnection.
- Request timeout.
- Backend unavailable.
- Reconnection.

### 14.2 Data Freshness

Operational records should communicate relevant freshness information where stale data could affect decisions.

The application must not present old information as newly verified.

### 14.3 Submission Safety

When a user submits an operational action:

- Duplicate submissions must be prevented where necessary.
- The operation's current state must remain clear.
- The application must not claim success without confirmation.
- Retry behavior must respect backend operation semantics.
- Sensitive input must not be exposed through unsafe local storage.

### 14.4 Offline Behavior

Offline viewing or editing must not be assumed.

Any offline capability requires a separate security and synchronization design.

The initial experience should prioritize safe behavior when connectivity is unavailable.

## 15. Notifications and Operational Communication

Frontline notifications should help users identify relevant work without exposing sensitive information.

Potential notification events include:

- New assignment.
- Assignment change.
- Task requiring attention.
- Workflow status change.
- Relevant administrative update.
- Approved operational reminder.

### 15.1 Notification Requirements

Notifications must:

- Respect the user's language preference.
- Avoid sensitive beneficiary details.
- Provide an appropriate destination after authentication.
- Respect authorization when opened.
- Avoid revealing protected information on a shared device.
- Reflect authoritative event status.

### 15.2 Notification Channels

Potential channels include:

- Native push notifications.
- Email.
- SMS.

Actual channel availability and notification policies must be validated.

## 16. Role-Aware Navigation

The application must provide navigation appropriate to the user's authorized role.

### 16.1 Social Worker Navigation

Potential areas include:

- Overview.
- Assigned work.
- Authorized beneficiary-related records.
- Relevant activity.
- Profile and security.

### 16.2 Receptionist Navigation

Potential areas include:

- Overview.
- Reception tasks.
- Authorized intake records.
- Relevant activity.
- Profile and security.

### 16.3 Hospital Administrator Navigation

Potential areas include:

- Institutional overview.
- Operational management.
- Authorized user or resource management.
- Reports.
- Relevant activity.
- Profile and security.

These navigation areas are conceptual. Their final structure must be validated against the actual application and backend capabilities.

### 16.4 Role Selection and Switching

Where multiple roles are supported, the application may provide a role selection or workspace switching mechanism.

The interface must:

- Display only roles assigned to the authenticated user.
- Revalidate authorization after a switch.
- Clear or revalidate role-specific data.
- Avoid exposing information from a previous workspace.
- Preserve a clear indication of the active workspace.

## 17. Accessibility Requirements

Frontline experiences must support users working under different physical, environmental, and accessibility conditions.

Requirements include:

- Clear navigation hierarchy.
- Readable text and data.
- Adequate touch targets.
- Accessible form labels.
- Keyboard navigation on web.
- Screen-reader support.
- Visible focus indicators.
- Sufficient contrast.
- Status communication beyond color alone.
- Clear validation feedback.
- Accessible confirmation and recovery interactions.

Operational efficiency must not be achieved by sacrificing accessibility.

## 18. Localization Requirements

Frontline experiences must support French and English from launch.

Localized content includes:

- Authentication.
- Workspace navigation.
- Task labels.
- Status vocabulary.
- Operational forms.
- Validation messages.
- Confirmation and error messages.
- Notifications.
- Date and time presentation.
- Help and guidance content.

Operational terminology must be consistent across platforms.

Translations must preserve the meaning of institutional and workflow terminology rather than relying on literal translation alone.

## 19. Security, Privacy, and Accountability

### 19.1 Backend Authorization

The backend must validate every protected operation.

Authorization should evaluate the relevant combination of:

- Authenticated identity.
- Assigned role.
- Institutional membership.
- Resource ownership or assignment.
- Workflow context.
- Requested operation.
- Data sensitivity.

### 19.2 Frontend Responsibilities

The frontend must:

- Present only appropriate actions.
- Handle access-denied states.
- Avoid unnecessary data retrieval.
- Protect sensitive information in presentation.
- Clear or revalidate sensitive context when authorization changes.

These responsibilities complement, but never replace, backend authorization.

### 19.3 Auditability

Relevant operational actions should be traceable.

Potential audit events include:

- Record access where required by policy.
- Record creation.
- Record modification.
- Status transitions.
- Assignment changes.
- Document access or download where required.
- Administrative actions.

The exact audit scope and retention policy require validation.

### 19.4 Sensitive Information

Sensitive beneficiary information must not be included in:

- Public URLs.
- Unprotected browser or mobile logs.
- Push notification previews.
- Unnecessary analytics events.
- Unprotected client-side storage.
- Unrelated donor interfaces.

### 19.5 Session Security

Protected workspaces must follow the approved authentication and session management policy.

On session expiration, the application must protect displayed sensitive information and require appropriate reauthentication.

## 20. Shared Journey States and Recovery

| Situation                          | Expected behavior                                       |
| ---------------------------------- | ------------------------------------------------------- |
| Authentication required            | Redirect to the approved sign-in experience             |
| Authentication failed              | Display a safe error and recovery path                  |
| Session expired                    | Protect sensitive content and request reauthentication  |
| Workspace unavailable              | Explain that access is unavailable                      |
| Role not authorized                | Deny access without exposing protected information      |
| No assigned work                   | Display an appropriate empty state                      |
| Record not found                   | Display a safe unavailable state                        |
| Record access denied               | Do not expose restricted record details                 |
| Assignment changed                 | Refresh authorization and task context                  |
| Record updated by another user     | Communicate the change and request fresh information    |
| Form validation failed             | Identify fields requiring correction                    |
| Operational submission pending     | Display a pending state                                 |
| Operational submission successful  | Display the authoritative result                        |
| Operational submission failed      | Preserve safe input and provide recovery                |
| Network unavailable                | Communicate the interruption and prevent unsafe retries |
| Stale information                  | Indicate that refreshed information is required         |
| Unauthorized document access       | Deny access and protect document details                |
| Notification opened after sign-out | Require authentication before protected access          |
| Role changed                       | Revalidate access and refresh role-specific information |

## 21. Acceptance Criteria

The frontline journey is ready for detailed screen design and implementation when the following conditions are satisfied.

### Authentication and Authorization

- [ ] Frontline users must authenticate before protected access.
- [ ] The active workspace reflects backend-authorized roles.
- [ ] Backend authorization protects every sensitive operation.
- [ ] Institutional and assignment boundaries are enforced.
- [ ] Frontend role selection does not grant permissions.
- [ ] Unauthorized access does not expose protected information.

### Social Worker Experience

- [ ] Social Workers can access their authorized workspace.
- [ ] Assigned work is presented clearly.
- [ ] Beneficiary information is limited to authorized context.
- [ ] Supported operational actions are explicit.
- [ ] Updates provide authoritative confirmation.
- [ ] Relevant activity is available where supported.

### Receptionist Experience

- [ ] Reception workflows are validated before implementation.
- [ ] Receptionists can access only authorized intake information.
- [ ] Administrative actions are clearly distinguished from social assessments.
- [ ] Submission results are communicated accurately.

### Hospital Administrator Experience

- [ ] Institutional scope is clearly enforced.
- [ ] Institutional information is presented accurately.
- [ ] Administrative actions are restricted to approved permissions.
- [ ] Reports use authoritative data.
- [ ] Platform administration remains separate.

### Beneficiary Protection

- [ ] Sensitive information is minimized.
- [ ] Object-level and field-level authorization are enforced where necessary.
- [ ] Notifications do not expose confidential beneficiary details.
- [ ] Document access follows security requirements.
- [ ] Auditability requirements are defined.

### Cross-Platform and Operational Quality

- [ ] The native mobile experience is task-oriented.
- [ ] The web experience supports validated detailed workflows.
- [ ] Both platforms share consistent business rules.
- [ ] French and English are available.
- [ ] Accessibility requirements are covered.
- [ ] Network failures and stale data are handled safely.

## 22. Open Validation Register

| ID          | Validation item                         | Required outcome                                             |
| ----------- | --------------------------------------- | ------------------------------------------------------------ |
| JNY-FRL-001 | Social Worker responsibilities          | Validate actual operational scope                            |
| JNY-FRL-002 | Receptionist responsibilities           | Validate actual reception workflows                          |
| JNY-FRL-003 | Hospital Administrator responsibilities | Validate institutional permissions                           |
| JNY-FRL-004 | Role assignment                         | Confirm who assigns and manages institutional roles          |
| JNY-FRL-005 | Multiple roles                          | Confirm whether users may hold multiple roles                |
| JNY-FRL-006 | Institutional membership                | Validate institution-user relationships                      |
| JNY-FRL-007 | Social Worker assignments               | Confirm assignment and record-access rules                   |
| JNY-FRL-008 | Beneficiary data classification         | Define sensitive fields and access requirements              |
| JNY-FRL-009 | Beneficiary record lifecycle            | Validate available operational actions                       |
| JNY-FRL-010 | Reception intake workflow               | Confirm supported intake processes                           |
| JNY-FRL-011 | Administrative resource management      | Confirm Hospital Administrator capabilities                  |
| JNY-FRL-012 | Institutional reporting                 | Validate available reports and metrics                       |
| JNY-FRL-013 | Task workflow                           | Confirm task entities and status transitions                 |
| JNY-FRL-014 | Operational notes                       | Validate whether notes exist and who can access them         |
| JNY-FRL-015 | Document management                     | Confirm upload, preview, download, and access rules          |
| JNY-FRL-016 | Audit requirements                      | Define auditable actions and retention                       |
| JNY-FRL-017 | Notification events                     | Confirm supported operational notification triggers          |
| JNY-FRL-018 | Mobile feature parity                   | Define which frontline operations are available natively     |
| JNY-FRL-019 | Offline requirements                    | Determine whether any offline functionality is necessary     |
| JNY-FRL-020 | Session security                        | Confirm session expiration and sensitive-screen behavior     |
| JNY-FRL-021 | Role switching                          | Validate multi-role navigation and data isolation            |
| JNY-FRL-022 | Beneficiary direct access               | Confirm whether any beneficiary-facing experience is planned |
| JNY-FRL-023 | Operational analytics                   | Define approved metrics and data sources                     |

These items must be resolved through backend inspection, institutional workflow validation, product decisions, and security review.

## 23. Related Documents

### User Journeys

- `public-access.md`
- `donor-journey.md`
- `guest-donation.md`
- `recurring-donation.md`
- `account-management.md`

### User Flows

- `../user-flows/frontline-operations.md`

### Product Foundations

- `01-product-foundations/product-context.md`
- `01-product-foundations/user-personas.md`
- `01-product-foundations/user-roles-and-permissions.md`
- `01-product-foundations/platform-strategy.md`
- `01-product-foundations/localization-strategy.md`
- `01-product-foundations/experience-principles.md`

### Information Architecture

- `02-information-architecture/application-architecture.md`
- `02-information-architecture/navigation-model.md`
- `02-information-architecture/sitemap.md`
- `02-information-architecture/screen-inventory.md`
- `02-information-architecture/content-architecture.md`

### Security and Trust

- `11-security-and-trust/authentication-and-authorization.md`
- `11-security-and-trust/beneficiary-data-protection.md`
- `11-security-and-trust/privacy-by-design.md`
- `11-security-and-trust/sensitive-information-display.md`

## 24. Maintenance

This document must be reviewed whenever:

- Frontline responsibilities change.
- Institutional workflows are updated.
- Role definitions or permissions change.
- Beneficiary data classifications change.
- Backend operational capabilities evolve.
- New frontline mobile capabilities are introduced.
- Web and mobile responsibilities are redistributed.
- Notification or audit requirements change.
- Security or privacy requirements change.

All significant changes must follow the established design governance and versioning procedures.

---

## Final Statement

JoyFund's frontline experience must help institutional users perform their responsibilities accurately, efficiently, and securely.

The Social Worker, Receptionist, and Hospital Administrator experiences must reflect their distinct operational responsibilities rather than presenting a generic administrative interface.

Every protected action must remain subject to backend authorization, institutional context, and least-privilege access.

By combining task-oriented design, reliable operational feedback, and strong beneficiary data protection, JoyFund can support frontline work without compromising privacy, dignity, or institutional accountability.
