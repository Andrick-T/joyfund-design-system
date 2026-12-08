# Frontline Operations — User Flows

**Document:** `03-user-experience/user-flows/frontline-operations.md`  
**Product:** JoyFund  
**Domain:** User Experience / User Flows  
**Status:** Proposed  
**Version:** 1.0.0  
**Last Updated:** December 2026

---

## 1. Purpose

This document defines the operational user flows for JoyFund's frontline and institutional users.

It describes how authorized staff members access their workspaces, review assigned operational information, perform permitted actions, manage records, and receive feedback from the system.

The flows cover three distinct system roles:

- `SOCIAL_WORKER`
- `RECEPTIONIST`
- `HOSPITAL_ADMIN`

Although these roles may operate within the same institution, they do not have identical responsibilities or access rights.

The objective is to provide a coherent operational experience while preserving role boundaries, institutional accountability, beneficiary dignity, and the confidentiality of sensitive information.

This document describes intended user-facing behavior. It does not establish that every proposed workflow or backend capability already exists.

### 1.1 Scope

This document covers:

- Frontline authentication and workspace access.
- Role-aware navigation.
- Assigned work discovery.
- Beneficiary record access where authorized.
- Operational record review and updates.
- Reception and intake workflows, where supported.
- Institutional oversight workflows, where supported.
- Operational feedback and status management.
- Connectivity and error recovery.
- Privacy and authorization requirements.

It does not define:

- Backend database schemas.
- API contracts.
- Detailed institutional operating policies.
- Clinical decision-making procedures.
- Beneficiary eligibility policies.
- Payment-provider operations.
- Final institutional permission assignments.

These require validation against the actual JoyFund backend and institutional workflows.

---

## 2. Operational Experience Principles

All frontline workflows must follow these principles.

### 2.1 Authentication Is Mandatory

Frontline users must authenticate before accessing protected operational information.

Public campaign access and guest donations do not imply public access to frontline tools.

### 2.2 Role-Aware Experience

The application must adapt its navigation, available actions, and information presentation to the authenticated user's authorized role.

A role switcher or role-specific interface must never be treated as an authorization mechanism.

### 2.3 Least Privilege

Users must only access the information and actions required for their responsibilities.

Access must be evaluated by the backend using the applicable role, institution, assignment, object, action, and data sensitivity.

### 2.4 Beneficiary Dignity

Beneficiaries must be represented as people receiving support, not merely as operational records or dashboard metrics.

The interface must avoid stigmatizing language, unnecessary exposure, and insensitive visual treatment.

### 2.5 Operational Clarity

Every task must communicate:

- What requires attention.
- What information is available.
- What action is permitted.
- Whether the action succeeded.
- What happens next.

### 2.6 Reliable Operations

The experience must account for interrupted connectivity, incomplete operations, stale information, and backend failures.

The interface must never imply that an operational update has been saved when the backend has not confirmed it.

---

## 3. Actors and Role Boundaries

### 3.1 Social Worker — `SOCIAL_WORKER`

The Social Worker is the primary operational frontline role in the proposed workflow.

Depending on institutional policy and backend permissions, this role may:

- Review assigned work.
- Access authorized beneficiary records.
- Review relevant support information.
- Record permitted operational updates.
- Track assigned cases or follow-up activities.
- Review relevant activity history.

The Social Worker must not automatically receive unrestricted access to all beneficiaries or all institutional records.

### 3.2 Receptionist — `RECEPTIONIST`

The Receptionist is a distinct operational role.

Depending on the validated institutional workflow, this role may:

- Review authorized reception or intake information.
- Register or update permitted administrative details.
- Check appointment or visit information.
- Route requests to the appropriate operational staff.
- Review limited administrative status information.

The Receptionist must not automatically inherit Social Worker permissions.

In particular, access to sensitive beneficiary information must be limited to what is explicitly required and authorized.

### 3.3 Hospital Administrator — `HOSPITAL_ADMIN`

The Hospital Administrator oversees authorized institutional operations.

Depending on institutional policy and backend capabilities, this role may:

- Review institutional operational summaries.
- Monitor relevant activity and workload.
- Access authorized institutional reports.
- Review staff or operational information within their scope.
- Perform permitted administrative actions.

The Hospital Administrator must not automatically receive unrestricted access to platform-wide administration or every sensitive beneficiary record.

### 3.4 Role Comparison

| Capability                   | SOCIAL_WORKER    | RECEPTIONIST           | HOSPITAL_ADMIN       |
| ---------------------------- | ---------------- | ---------------------- | -------------------- |
| Authenticated access         | Required         | Required               | Required             |
| Assigned work                | Proposed         | Limited, if applicable | Oversight            |
| Beneficiary record access    | Authorized scope | Restricted scope       | Policy-dependent     |
| Operational updates          | Assigned scope   | Reception scope        | Authorized oversight |
| Intake workflows             | If assigned      | Proposed primary role  | Oversight            |
| Institutional reporting      | Limited          | Limited                | Proposed             |
| Staff oversight              | Not assumed      | Not assumed            | Policy-dependent     |
| Platform-wide administration | No               | No                     | No                   |

All capabilities in this table remain subject to backend permission validation.

---

## 4. Entry and Authentication Flow

### 4.1 Entry Points

Frontline users may enter the application through:

- Native mobile application.
- Web application.
- An authorized institutional entry point.
- A protected deep link to an operational resource.

A protected deep link must not bypass authentication or authorization.

### 4.2 Authentication Requirements

Before accessing frontline operations, the user must:

1. Open the application.
2. Access the sign-in interface.
3. Enter valid credentials.
4. Complete any required additional verification.
5. Receive an authenticated session.
6. Have their role and institutional context resolved.
7. Enter the appropriate authorized workspace.

The backend remains responsible for validating the user's permissions.

### 4.3 Authentication Flow

```mermaid
flowchart TD
    A[Open JoyFund] --> B{Authenticated Session?}
    B -->|No| C[Sign In]
    C --> D[Submit Credentials]
    D --> E{Authentication Successful?}
    E -->|No| F[Display Authentication Error]
    F --> C
    E -->|Yes| G[Retrieve User Context]
    B -->|Yes| G
    G --> H[Resolve Roles and Institutional Context]
    H --> I{Authorized Frontline Role?}
    I -->|Yes| J[Load Authorized Workspace]
    I -->|No| K[Display Access Restriction or Appropriate Workspace]
    J --> L[Frontline Home]
```

### 4.4 Session Expiration

If the session expires during an operational task:

- The user must be informed.
- Unsaved information should be preserved locally only when safe.
- Protected data must not remain accessible through an expired session.
- The user must reauthenticate before continuing.
- The backend must revalidate permissions after authentication.

The application must not silently resume a sensitive operation using stale authorization.

---

## 5. Role-Aware Workspace Flow

After authentication, JoyFund loads the workspace appropriate to the user's authorized role.

The interface may share visual foundations and reusable components across roles, but its navigation and task priorities must reflect actual responsibilities.

```mermaid
flowchart TD
    A[Authenticated User] --> B[Retrieve Authorized Roles]
    B --> C[Retrieve Institutional Context]
    C --> D{Authorized Role}
    D -->|SOCIAL_WORKER| E[Social Worker Workspace]
    D -->|RECEPTIONIST| F[Reception Workspace]
    D -->|HOSPITAL_ADMIN| G[Institutional Administration]
    D -->|Other Role| H[Other Authorized Experience]
    E --> I[Display Authorized Tasks]
    F --> I
    G --> J[Display Authorized Oversight Information]
```

The system must not infer institutional membership or permissions solely from user-selected preferences.

If a user has multiple roles, the role-selection behavior must follow the validated account and authorization model.

---

# 6. Social Worker Operations

## 6.1 Operational Objective

The Social Worker experience should help authorized staff members understand their assigned responsibilities and complete permitted operational tasks efficiently.

The interface should prioritize actionable work over decorative dashboard metrics.

### 6.2 Social Worker Home

The Social Worker opens the application and accesses their authorized workspace.

The home screen may present:

- Assigned work requiring attention.
- Relevant follow-up activities.
- Recently accessed authorized records.
- Operational notifications.
- Tasks awaiting an update.

The actual dashboard contents must be based on available backend data and validated operational requirements.

### 6.3 Assigned Work Discovery

The Social Worker selects the assigned work section.

The application retrieves the work items the user is authorized to access.

Each item should provide a concise summary of:

- Work reference.
- Relevant beneficiary reference or permitted display identity.
- Current operational status.
- Priority, where defined.
- Last update.
- Next required action, where applicable.

Sensitive details should not be displayed in list views unless necessary for the task.

```mermaid
flowchart TD
    A[Social Worker Home] --> B[Open Assigned Work]
    B --> C[Retrieve Authorized Work Items]
    C --> D{Items Available?}
    D -->|Yes| E[Display Work List]
    D -->|No| F[Display Empty State]
    E --> G[Select Work Item]
    G --> H[Validate Access]
    H --> I{Access Authorized?}
    I -->|Yes| J[Display Work Details]
    I -->|No| K[Display Access Restriction]
```

### 6.4 Beneficiary Record Access

When an operational task requires beneficiary information, the Social Worker opens the relevant authorized record.

The system must verify:

- The user's role.
- The applicable institutional context.
- The user's assignment or other valid access relationship.
- The requested resource.
- The sensitivity of the requested information.
- The requested action.

The interface should display only the fields required for the authorized operational purpose.

A Social Worker must not be able to browse unrestricted beneficiary records merely because they have the `SOCIAL_WORKER` role.

### 6.5 Operational Record Review

The record view may include, subject to permission:

- Relevant identification information.
- Authorized support information.
- Current operational status.
- Relevant documents.
- Authorized history.
- Assigned follow-up activities.

The interface must distinguish verified information from incomplete, unavailable, or unverified information.

The design must avoid exposing sensitive information in:

- Push notification previews.
- Unprotected screen captures where platform controls are available.
- Public routes.
- Browser or device logs.
- Unnecessary analytics events.

### 6.6 Operational Update Flow

When a Social Worker is authorized to update an operational record:

1. Open the assigned work item.
2. Review the current information.
3. Select the permitted update action.
4. Complete the required fields.
5. Review the proposed update.
6. Submit the update.
7. Receive backend confirmation.
8. Review the updated record.

The interface must indicate which fields are required and why.

If an update is not permitted, the action must not be offered as an available operation.

```mermaid
flowchart TD
    A[Authorized Work Details] --> B[Select Operational Update]
    B --> C[Load Permitted Fields]
    C --> D[Complete Update]
    D --> E[Validate Input]
    E --> F{Valid?}
    F -->|No| G[Display Validation Errors]
    G --> D
    F -->|Yes| H[Review Update]
    H --> I[Submit]
    I --> J[Backend Authorization and Validation]
    J --> K{Accepted?}
    K -->|Yes| L[Refresh Record]
    L --> M[Display Success Confirmation]
    K -->|No| N[Display Error or Access Restriction]
```

### 6.7 Follow-Up Management

Where follow-up tasks are supported, the Social Worker may:

- Review upcoming activities.
- Open a follow-up task.
- Review its current status.
- Record an authorized update.
- Complete or reschedule the task where permitted.

The application must distinguish between:

- A task that has been completed.
- A task that has been updated but remains open.
- A task awaiting another person or department.
- A task that could not be completed.

The exact workflow and status vocabulary require institutional validation.

---

# 7. Receptionist Operations

## 7.1 Operational Objective

The Receptionist experience should support authorized reception and administrative intake tasks without exposing the full operational or sensitive beneficiary workspace.

Reception workflows must be defined according to actual institutional processes.

### 7.2 Reception Workspace

The Receptionist accesses a dedicated workspace after authentication.

The workspace may contain:

- Authorized intake tasks.
- Relevant visit or appointment information.
- Pending administrative actions.
- Requests requiring routing.
- Reception-related notifications.

The home screen must not display Social Worker case-management tools unless the user has separately authorized permissions.

### 7.3 Intake or Registration Flow

Where the backend and institution support an intake workflow:

1. The Receptionist opens the intake section.
2. The system retrieves permitted intake information.
3. The Receptionist initiates a new intake record or opens an existing one.
4. The user enters permitted administrative information.
5. The application validates the required fields.
6. The Receptionist reviews the information.
7. The record is submitted.
8. The backend confirms creation or update.
9. The application displays the resulting status.

```mermaid
flowchart TD
    A[Reception Workspace] --> B[Open Intake]
    B --> C[Retrieve Authorized Intake Data]
    C --> D{New or Existing Record?}
    D -->|New| E[Start Intake]
    D -->|Existing| F[Open Existing Intake]
    E --> G[Enter Permitted Information]
    F --> G
    G --> H[Validate Required Fields]
    H --> I{Valid?}
    I -->|No| J[Display Validation Errors]
    J --> G
    I -->|Yes| K[Review Information]
    K --> L[Submit Intake]
    L --> M[Backend Validation]
    M --> N{Accepted?}
    N -->|Yes| O[Display Confirmation]
    N -->|No| P[Display Error and Recovery]
```

This is a proposed workflow, not confirmation that a specific intake module already exists.

### 7.4 Information Boundaries

The Receptionist should only see information required for authorized reception tasks.

The interface should avoid displaying:

- Unnecessary medical or social information.
- Private case-management notes.
- Sensitive beneficiary documents unrelated to intake.
- Operational history outside the user's permitted scope.

### 7.5 Routing and Handover

Where supported, the Receptionist may route an intake or administrative request to an authorized team or staff member.

The flow should communicate:

- The request being routed.
- The destination or responsible team.
- Whether routing succeeded.
- Whether further action is required.

The Receptionist must not be able to assign work outside the permitted institutional scope.

---

# 8. Hospital Administrator Operations

## 8.1 Operational Objective

The Hospital Administrator experience should provide institution-level operational oversight without automatically granting unrestricted access to sensitive individual records.

### 8.2 Institutional Workspace

The administrator accesses the authorized institutional workspace.

The home screen may present:

- Institutional operational summaries.
- Relevant workload information.
- Authorized activity indicators.
- Administrative tasks.
- Reports available within the user's scope.

All figures must be based on verified backend data.

The interface must not fabricate impact metrics or infer operational performance from incomplete records.

### 8.3 Institutional Overview Flow

```mermaid
flowchart TD
    A[Hospital Admin Workspace] --> B[Request Institutional Overview]
    B --> C[Backend Validates Institutional Scope]
    C --> D{Authorized?}
    D -->|No| E[Display Access Restriction]
    D -->|Yes| F[Retrieve Authorized Summary Data]
    F --> G[Display Institutional Overview]
    G --> H[Select Report or Operational Area]
    H --> I[Validate Resource Access]
    I --> J[Display Authorized Information]
```

### 8.4 Reporting and Monitoring

Where supported, the administrator may review:

- Operational volumes.
- Workload distribution.
- Relevant workflow statuses.
- Institutional activity summaries.
- Authorized performance indicators.

Reports must include sufficient context to prevent misleading interpretation.

Sensitive beneficiary details should not be exposed through aggregate reports unless explicitly required and authorized.

### 8.5 Staff and Resource Oversight

Staff or resource management capabilities must be defined by institutional governance.

Potential actions may include:

- Reviewing authorized staff information.
- Reviewing workload distribution.
- Monitoring operational assignments.
- Reviewing relevant administrative requests.

The Hospital Administrator must not automatically have the ability to:

- Assign arbitrary roles.
- Change platform-wide permissions.
- Access other institutions' records.
- Override backend security restrictions.
- Modify system-level configuration.

These actions require explicit authority and validated workflows.

---

# 9. Shared Operational Patterns

## 9.1 Task Status and Progress

Operational tasks should use a consistent status model where possible.

Potential status categories include:

- Not started.
- In progress.
- Awaiting action.
- Pending verification.
- Completed.
- Cancelled.
- Unable to complete.

These are conceptual categories. The final status vocabulary must match the actual backend workflow.

Status must be communicated through text and appropriate visual indicators, not color alone.

## 9.2 Record Updates

All record updates must:

- Identify the target record.
- Validate the user's permissions.
- Validate required fields.
- Return an authoritative result.
- Provide clear success or failure feedback.
- Preserve traceability where required.

The frontend must not silently overwrite information that has changed since it was loaded.

## 9.3 Operational Notifications

Notifications may inform users about:

- New authorized assignments.
- Updates to assigned work.
- Follow-up reminders.
- Requests awaiting action.
- Relevant administrative events.

Notifications must not reveal sensitive beneficiary information in lock-screen previews or other unprotected contexts.

## 9.4 Handover and Collaboration

Where operational collaboration is supported, the interface must make responsibility clear.

A handover should communicate:

- The work item being transferred.
- The authorized destination.
- The transfer status.
- Any required follow-up.

The application must not imply that another staff member has accepted responsibility unless the backend confirms it.

---

# 10. Native Mobile and Web Experience

## 10.1 Native Mobile

The same native mobile application serves donors and frontline users.

After authentication, the application resolves the authorized role and displays the corresponding experience.

For Frontline users, the mobile experience should prioritize:

- Assigned tasks.
- Quick access to authorized records.
- Clear operational actions.
- Efficient data entry.
- Readable status information.
- Reliable feedback.
- Network resilience.

Mobile navigation must remain task-oriented and must not simply reproduce the web administration hierarchy.

### 10.1.1 Role-Aware Mobile Experience

The application may adapt:

- Home screen content.
- Navigation destinations.
- Available actions.
- Notifications.
- Record presentation.
- Operational shortcuts.

The backend remains authoritative for all access decisions.

### 10.1.2 Device and Network Considerations

The mobile experience must account for:

- Unstable mobile connectivity.
- Interrupted sessions.
- Device loss.
- App backgrounding.
- Limited screen space.
- Keyboard behavior.
- Safe handling of locally cached information.

Sensitive operational information should not be cached beyond what is necessary and authorized.

Any offline capability must be explicitly designed with data classification, encryption, expiration, and synchronization conflict rules.

Offline actions must not be presented as completed server-side operations until synchronization is confirmed.

## 10.2 Web Application

The web application should support more information-dense operational and administrative tasks.

It may provide:

- Wider work lists.
- More detailed record layouts.
- Advanced filtering where authorized.
- Institutional overview and reporting.
- More extensive administrative workflows.

The web application must preserve the same role and permission boundaries as mobile.

Responsive web behavior should not expose additional data or actions merely because more screen space is available.

---

# 11. Connectivity and Operational Resilience

Frontline workflows may be performed in environments where network availability is inconsistent.

The application must distinguish between local interaction and backend-confirmed operations.

### 11.1 Network Interruption

When connectivity is interrupted:

- Display the network state.
- Avoid losing safely recoverable form input.
- Prevent duplicate submissions.
- Identify actions that were not confirmed.
- Provide a controlled retry mechanism.
- Refresh the authoritative record after reconnection.

### 11.2 Pending Operations

If an operation has been submitted but no final response is available, the interface must display a pending or unresolved state.

It must not show a success message until the backend confirms the operation.

### 11.3 Data Conflicts

If a record has been modified elsewhere since it was retrieved:

1. Detect the conflict where supported.
2. Avoid silently overwriting newer data.
3. Retrieve the current record.
4. Explain the conflict.
5. Allow the user to review and resubmit an appropriate update.

---

# 12. Security, Privacy, and Auditability

## 12.1 Backend-Enforced Authorization

All protected operational requests must be validated by the backend.

Authorization should consider:

- Authenticated identity.
- Assigned role.
- Institutional membership.
- Assignment relationship.
- Requested resource.
- Requested action.
- Data sensitivity.
- Applicable institutional policy.

RBAC alone is insufficient where access depends on institution, assignment, or individual record context.

## 12.2 Beneficiary Data Protection

The experience must follow least-privilege principles.

Requirements include:

- No unrestricted beneficiary browsing.
- No public beneficiary record routes.
- No sensitive information in URL parameters.
- No unnecessary data in notifications.
- No exposure through unauthorized search results.
- No sensitive data in analytics or diagnostic logs.
- Appropriate access restrictions for documents and attachments.

## 12.3 Auditability

Sensitive operational actions should be traceable through the backend audit mechanism.

Potential audit events include:

- Record access where required by policy.
- Record creation.
- Record modification.
- Assignment changes.
- Status changes.
- Document access or management.
- Administrative actions.
- Authorization failures where appropriate.

The frontend should not claim an action is auditable unless the backend provides the required audit behavior.

## 12.4 Session and Device Security

The experience must account for:

- Session expiration.
- Reauthentication.
- Secure logout.
- Shared-device usage.
- Lost or stolen devices.
- Sensitive information remaining visible after app backgrounding.

Specific device security controls must be defined with engineering and security teams.

---

# 13. Localization

All frontline experiences must be available in French and English from launch.

Localization must include:

- Navigation.
- Operational labels.
- Task statuses.
- Forms.
- Validation errors.
- Confirmation messages.
- Notifications.
- Empty and error states.
- Date and time presentation.
- Relevant institutional terminology.

The selected language must not change a user's permissions or the underlying meaning of an operational status.

Institutional terminology must be validated with actual users to avoid misleading translations.

---

# 14. Accessibility Requirements

Frontline workflows must support:

- Screen-reader-compatible controls.
- Clear form labels.
- Logical keyboard navigation on web.
- Visible focus states.
- Sufficient color contrast.
- Status labels that do not rely on color alone.
- Accessible validation and error summaries.
- Appropriate touch targets on mobile.
- Clear confirmation before consequential actions.
- Readable content at supported text sizes.

The interface should minimize unnecessary interaction complexity, particularly during repetitive operational tasks.

Accessibility must not be sacrificed for operational density.

---

# 15. Loading, Empty, Error, and Recovery States

| State                    | Expected Behavior                                                       |
| ------------------------ | ----------------------------------------------------------------------- |
| Workspace loading        | Display a clear loading state                                           |
| No assigned work         | Explain that no authorized work is currently available                  |
| No operational data      | Display a meaningful empty state                                        |
| Authentication failure   | Explain the issue and provide a retry path                              |
| Session expired          | Require reauthentication                                                |
| Access denied            | Avoid exposing protected information and explain the restriction        |
| Record unavailable       | Display a neutral unavailable state                                     |
| Assignment changed       | Refresh authorized work and communicate the change                      |
| Validation failure       | Identify fields requiring correction                                    |
| Update pending           | Indicate that the operation is not yet confirmed                        |
| Update failed            | Preserve recoverable input and display an understandable error          |
| Network unavailable      | Provide a safe recovery path                                            |
| Data conflict            | Retrieve current data and require review                                |
| Document unavailable     | Explain that the resource cannot currently be accessed                  |
| Notification unavailable | Preserve core task access without relying on the notification channel   |
| Role context unavailable | Prevent access to protected operational areas until context is resolved |

---

# 16. Edge Cases

The following scenarios must be considered:

1. A user signs in but has no authorized frontline role.
2. A user belongs to more than one institution.
3. A user has multiple authorized roles.
4. A Social Worker loses an assignment while viewing a record.
5. A beneficiary record is restricted after the screen has loaded.
6. A Receptionist attempts to access a Social Worker-only workflow.
7. A Hospital Administrator attempts to access platform-wide administration.
8. An operational record is modified by another staff member.
9. A task is reassigned while the user is working on it.
10. A submitted update receives no response because of network interruption.
11. A user submits the same update twice.
12. A session expires during data entry.
13. A user opens a protected deep link while signed out.
14. A document becomes unavailable after access was initially granted.
15. A notification arrives after the associated task has been completed.
16. A device is lost while an authenticated session remains active.
17. A mobile application is backgrounded during an update.
18. A user changes language during a workflow.
19. The backend returns incomplete or inconsistent operational data.
20. An administrative report contains no data for the selected period.
21. A user attempts to access another institution's records.
22. A previously authorized operation is no longer permitted.
23. Offline data becomes stale before synchronization.
24. A user attempts to complete a task that requires another staff member's action.
25. A protected operation succeeds on the backend but the client fails to receive confirmation.

---

# 17. Acceptance Criteria

The frontline operational experience is acceptable when the following conditions are met.

## Authentication and Access

- Frontline users must authenticate before accessing protected operations.
- The correct authorized workspace is presented after authentication.
- Every protected operation is validated by the backend.
- Users cannot access records outside their authorized scope.
- Role selection never grants permissions.

## Social Worker Operations

- Social Workers can access only authorized assigned work.
- Beneficiary records are restricted by institutional and assignment context.
- Only permitted operational actions are available.
- Record updates provide authoritative confirmation.
- Assignment changes and access restrictions are handled safely.

## Receptionist Operations

- Receptionists access a dedicated, limited operational experience.
- Reception tasks are restricted to validated responsibilities.
- Sensitive beneficiary information is not unnecessarily exposed.
- Routing or handover actions are confirmed by the backend.

## Hospital Administrator Operations

- Administrators access only their authorized institutional scope.
- Institutional reporting uses verified data.
- Administrative access does not imply platform-wide permissions.
- Sensitive individual records remain protected.

## Operational Resilience

- Interrupted operations are not falsely presented as successful.
- Network recovery does not create duplicate updates.
- Stale data and concurrent changes are handled safely.
- Users receive clear and actionable feedback.

## Localization and Accessibility

- All JoyFund-controlled frontline interface text is available in French and English.
- Accessibility requirements apply to all operational screens.
- Language selection does not change permissions or operational meaning.

---

# 18. Open Validation Register

The following items require confirmation against the actual backend, institutional operating procedures, and security requirements.

| ID              | Validation Item                 | Required Confirmation                                       |
| --------------- | ------------------------------- | ----------------------------------------------------------- |
| JF-FLOW-FRO-001 | Frontline authentication        | Existing authentication and session model                   |
| JF-FLOW-FRO-002 | Role assignment                 | Who grants and manages frontline roles                      |
| JF-FLOW-FRO-003 | Multiple roles                  | Whether an account may hold multiple roles                  |
| JF-FLOW-FRO-004 | Institutional membership        | How users are associated with institutions                  |
| JF-FLOW-FRO-005 | Social Worker assignments       | Actual assignment model and access scope                    |
| JF-FLOW-FRO-006 | Work item model                 | Existing operational task or case model                     |
| JF-FLOW-FRO-007 | Beneficiary records             | Actual record structure and access restrictions             |
| JF-FLOW-FRO-008 | Beneficiary data classification | Sensitive fields and permitted visibility                   |
| JF-FLOW-FRO-009 | Social Worker actions           | Supported record operations and transitions                 |
| JF-FLOW-FRO-010 | Follow-up workflows             | Existing task, reminder, and scheduling capabilities        |
| JF-FLOW-FRO-011 | Reception workflow              | Actual reception and intake responsibilities                |
| JF-FLOW-FRO-012 | Reception permissions           | Permitted fields and operations                             |
| JF-FLOW-FRO-013 | Handover workflow               | Assignment and transfer capabilities                        |
| JF-FLOW-FRO-014 | Hospital Admin scope            | Institutional administrative authority                      |
| JF-FLOW-FRO-015 | Institutional reporting         | Available metrics and reporting endpoints                   |
| JF-FLOW-FRO-016 | Staff management                | Whether administrators can manage institutional staff       |
| JF-FLOW-FRO-017 | Document access                 | Authorization and document storage model                    |
| JF-FLOW-FRO-018 | Audit trail                     | Existing audit events and retention requirements            |
| JF-FLOW-FRO-019 | Search and filtering            | Permitted operational search behavior                       |
| JF-FLOW-FRO-020 | Notifications                   | Available channels and supported event types                |
| JF-FLOW-FRO-021 | Mobile offline support          | Whether offline operations are required or supported        |
| JF-FLOW-FRO-022 | Mobile data protection          | Secure storage and expiration requirements                  |
| JF-FLOW-FRO-023 | Concurrent updates              | Conflict detection and resolution behavior                  |
| JF-FLOW-FRO-024 | Deep linking                    | Supported protected resource links                          |
| JF-FLOW-FRO-025 | Multi-institution users         | Institutional context selection and switching               |
| JF-FLOW-FRO-026 | Session security                | Expiration, revocation, and reauthentication rules          |
| JF-FLOW-FRO-027 | Operational status vocabulary   | Actual backend statuses and transitions                     |
| JF-FLOW-FRO-028 | Beneficiary-facing access       | Whether any direct beneficiary-facing experience is planned |

---

# 19. Dependencies

This document depends on and must remain consistent with:

- `01-product-foundations/product-context.md`
- `01-product-foundations/user-personas.md`
- `01-product-foundations/user-roles-and-permissions.md`
- `01-product-foundations/platform-strategy.md`
- `01-product-foundations/localization-strategy.md`
- `02-information-architecture/application-architecture.md`
- `02-information-architecture/navigation-model.md`
- `02-information-architecture/screen-inventory.md`
- `02-information-architecture/route-structure.md`
- `02-information-architecture/content-architecture.md`
- `03-user-experience/user-journeys/frontline-journeys.md`
- `03-user-experience/interaction-patterns/forms-and-validation.md`
- `03-user-experience/interaction-patterns/feedback-and-confirmation.md`
- `03-user-experience/interaction-patterns/loading-and-empty-states.md`
- `03-user-experience/interaction-patterns/error-recovery.md`
- `11-security-and-trust/authentication-and-authorization.md`
- `11-security-and-trust/beneficiary-data-protection.md`
- `11-security-and-trust/sensitive-information-display.md`
- `12-platform-implementation/mobile/architecture.md`
- `12-platform-implementation/web/architecture.md`

---

# 20. Maintenance

This document must be reviewed whenever changes affect:

- Frontline roles or permissions.
- Institutional operating procedures.
- Beneficiary data access.
- Operational assignment models.
- Reception or intake workflows.
- Institutional administration.
- Mobile or web frontline capabilities.
- Security and audit requirements.
- Localization or accessibility requirements.

Any approved workflow change must be reflected in the corresponding user journeys, screen specifications, interaction patterns, and implementation requirements.

---

## 21. Final Principle

JoyFund's frontline experience must help authorized staff perform their responsibilities efficiently without compromising beneficiary dignity, institutional accountability, or data protection.

The application must make the next permitted action clear while ensuring that access is always determined by verified authorization.

**Operational efficiency must never come at the expense of beneficiary privacy, role boundaries, or trustworthy records.**
