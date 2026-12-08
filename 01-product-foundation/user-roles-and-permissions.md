# User Roles and Permissions

**Document:** User Roles and Permissions  
**Project:** JoyFund  
**Version:** 1.0.0  
**Status:** Proposed  
**Last Updated:** December 2026  
**Applies To:** Web Application, Native Mobile Application, Shared Backend

---

## 1. Purpose

This document defines the user role model and authorization principles for JoyFund.

It establishes the distinction between public access, authenticated user roles, role-based capabilities, and contextual access restrictions.

Its purpose is to ensure that every user can access the functionality and information necessary for their responsibilities without receiving unnecessary or unauthorized privileges.

The document provides a foundation for:

- Product access architecture.
- Role-aware navigation and interfaces.
- Authentication and authorization workflows.
- Web and mobile application behavior.
- Institutional access boundaries.
- Beneficiary data protection.
- Administrative controls.
- Security and access validation.
- Permission-related acceptance criteria.

This document defines the product-level access model. It does not replace backend authorization implementation specifications, API security requirements, or detailed institutional operating procedures.

## 2. Authorization Principles

JoyFund must apply the following principles to all access decisions.

### 2.1 Least Privilege

Users should receive only the permissions necessary to perform their authorized responsibilities.

Access must not be granted merely because a user belongs to a broad category or has successfully authenticated.

### 2.2 Deny by Default

Access must be denied unless an explicit authorization rule permits the requested action.

The absence of a restriction must never be interpreted as permission.

### 2.3 Backend-Enforced Authorization

The backend is the authoritative source for access decisions.

Frontend visibility, selected roles, navigation configuration, client-side conditions, and interface state must never be treated as security controls.

Every protected API operation must independently validate the requesting user's identity, permissions, and applicable contextual restrictions.

### 2.4 Separation of Authentication and Authorization

Authentication establishes who the user is.

Authorization determines what that authenticated user is allowed to access or perform.

A successful login does not automatically grant access to every application function or record.

### 2.5 Contextual Authorization

Access may depend on more than a user's role.

The system must consider relevant contextual attributes such as:

- Institutional affiliation.
- Assigned responsibilities.
- Record ownership or assignment.
- Resource sensitivity.
- Requested action.
- Operational context.
- Applicable access restrictions.

### 2.6 Explicit and Auditable Privileges

Consequential permissions must be explicit, controlled, and appropriately traceable.

Sensitive administrative operations and access to protected beneficiary information must be subject to appropriate accountability mechanisms.

### 2.7 Consistent Cross-Platform Security

Web and native mobile applications must follow the same underlying authorization rules.

The presentation of functionality may differ by platform, but access rights must not.

---

## 3. Access Model Overview

JoyFund uses a combination of public access, authenticated roles, and contextual authorization.

The model has four conceptual layers:

1. **Public access:** functionality intentionally available without authentication.
2. **Authentication:** verification of the identity of users accessing protected functionality.
3. **Role-Based Access Control (RBAC):** permissions associated with an assigned system role.
4. **Attribute-Based Access Control (ABAC):** contextual restrictions that determine whether a role-based permission is valid for a particular resource and operation.

The effective authorization decision must consider all applicable layers.

### 3.1 Conceptual Authorization Model

```text
Incoming Request
       |
       v
Is the requested resource public?
       |
   +---+---+
   |       |
  Yes      No
   |       |
   v       v
Apply     Authenticate
public       |
access       v
rules    Resolve user identity
              |
              v
        Resolve assigned role
              |
              v
        Check role permission
              |
              v
        Evaluate context
        (ABAC attributes)
              |
          +---+---+
          |       |
        Allowed  Denied
          |       |
          v       v
      Execute   Reject
      request   request
```

This is a conceptual model. The actual backend implementation may use different internal authorization mechanisms while preserving the same security guarantees.

---

## 4. User Access Categories

### 4.1 Public Visitor

**Category:** Unauthenticated public user  
**Authentication:** Not required  
**Access Scope:** Public functionality only

A public visitor is any person accessing JoyFund without an authenticated account.

Public visitors must be able to:

- Access publicly available campaigns.
- View approved campaign information.
- Browse public campaign listings.
- Navigate public informational pages.
- Access campaigns through direct URLs and QR codes.
- Initiate the guest donation process.
- Access public information in French or English.

Public visitors must not be able to:

- Access private donor information.
- View beneficiary records or private supporting documents.
- Access institutional workflows.
- Access administrative dashboards.
- Retrieve protected account or transaction history.
- Perform authenticated frontline operations.

Public access must be intentional and restricted to resources approved for publication.

### 4.2 Guest Donor

**Category:** Unauthenticated donor  
**Authentication:** Not required for the initial donation  
**Access Scope:** Guest donation and associated permitted operations

A guest donor is a public visitor who initiates or completes a contribution without creating a JoyFund account.

Guest donors must be able to:

- Select a contribution type.
- Select an available contribution amount.
- Select a recurring frequency where supported.
- Provide the minimum required donor information.
- Initiate payment through an available provider method.
- Receive payment status feedback.
- Access an appropriate donation confirmation and receipt.
- Access secure recurring contribution management through an approved verification process, where applicable.

Guest donors must not automatically receive access to:

- A registered donor account.
- Another donor's contribution information.
- General donor dashboards.
- Private campaign administration.
- Institutional or beneficiary records.

A guest donation must not be converted into an authenticated account session without an explicit and valid authentication process.

### 4.3 Authenticated Users

Authenticated users are individuals whose identities have been verified and whose accounts have one or more explicitly assigned system roles.

Authentication is mandatory for protected donor account features, frontline operations, institutional administration, and platform administration.

An authenticated user must still pass authorization checks before accessing protected resources.

---

## 5. Defined System Roles

The currently established application roles are:

- `DONOR`
- `SOCIAL_WORKER`
- `HOSPITAL_ADMIN`
- `RECEPTIONIST`
- `SYSTEM_ADMIN`

These role identifiers represent system-level classifications.

They must remain distinct from personas, job titles, user interface labels, and organizational descriptions.

### 5.1 DONOR

**Role Identifier:** `DONOR`  
**Category:** Donor  
**Authentication:** Required for account-based features  
**Primary Platform:** Web and native mobile

#### Purpose

The DONOR role provides authenticated access to personal donor features.

It supports users who voluntarily create an account to manage their relationship with JoyFund.

#### Intended Capabilities

Subject to the final feature and permission specification, a donor may:

- Access their own account information.
- Review their own contribution history.
- View their own transaction details.
- Access available receipts.
- Review their own recurring commitments.
- Modify eligible recurring contribution details.
- Cancel their own recurring commitments.
- Manage relevant account preferences.
- Manage their own language preference.
- Access donor-specific notifications and information.

#### Access Restrictions

A donor must not:

- Access another donor's private information.
- Modify another donor's contributions.
- Access private beneficiary records.
- Access institutional operational workflows.
- Access administrative functions.
- Modify campaign information without an independently authorized role.

#### Ownership Principle

Donor access must be restricted to resources belonging to the authenticated donor or explicitly associated with that donor through an approved relationship.

A user must never gain access to another donor's information by changing an identifier in a URL, API request, or client-side state.

#### Guest Donor Distinction

The DONOR role is not a prerequisite for donating.

Guest donation remains available without account creation.

A guest donor's ability to manage a recurring commitment must be established through a separate secure verification mechanism rather than by implicitly granting the DONOR role.

---

### 5.2 SOCIAL_WORKER

**Role Identifier:** `SOCIAL_WORKER`  
**Category:** Frontline  
**Authentication:** Mandatory  
**Primary Platform:** Native mobile

#### Purpose

The SOCIAL_WORKER role provides authenticated access to approved social support and frontline operational workflows.

It is intended for authorized personnel responsible for relevant activities involving beneficiaries and institutional processes.

#### Intended Capabilities

Subject to assignment and contextual authorization, a social worker may:

- Access operational information relevant to their responsibilities.
- Review assigned beneficiary records.
- View authorized beneficiary information.
- Record permitted operational information.
- Update records within their assigned scope.
- Perform approved workflow actions.
- Review relevant operational statuses.
- Access authorized supporting documents.
- Receive relevant operational notifications.

#### Access Restrictions

A social worker must not automatically:

- Access every beneficiary record in the platform.
- Access records belonging to unrelated institutions.
- Modify records outside their authorized responsibilities.
- Access platform administration.
- Change institutional permissions.
- View financial or donor information without a legitimate and explicitly authorized operational requirement.
- Access sensitive documents unrelated to their assigned work.

#### Contextual Access

A SOCIAL_WORKER role alone is insufficient to establish access to every operational record.

Access should also depend on relevant attributes such as:

- Active institutional affiliation.
- Valid assignment or responsibility.
- Beneficiary or record association.
- Requested operation.
- Record sensitivity.
- Applicable workflow status.

The exact assignment and institutional scope model must be validated against the existing backend and approved operating procedures.

---

### 5.3 HOSPITAL_ADMIN

**Role Identifier:** `HOSPITAL_ADMIN`  
**Category:** Institutional Administration  
**Authentication:** Mandatory  
**Primary Platform:** Web

#### Purpose

The HOSPITAL_ADMIN role provides authorized administrative and supervisory access within a participating hospital or institution.

It supports relevant institutional oversight and management activities.

#### Intended Capabilities

Subject to the approved institutional scope, a hospital administrator may:

- Access relevant institutional dashboards.
- Review authorized operational information.
- Monitor institutional workflow statuses.
- Access permitted institutional reports.
- Review records within the authorized institutional scope.
- Perform approved supervisory operations.
- Access relevant institutional activity information.
- Coordinate permitted administrative processes.

#### Access Restrictions

A hospital administrator must not automatically:

- Access records belonging to every institution.
- Access unrestricted platform-wide beneficiary information.
- Perform platform-level administration.
- Modify another institution's settings or data.
- Access every donor's personal information.
- Change platform-wide security settings.
- Grant themselves additional privileges.

#### Institutional Scope

The administrator's permissions must be limited to the institution or institutions explicitly associated with their account and authorized responsibilities.

Institutional affiliation must be validated by the backend and must not be inferred from a client-selected institution.

---

### 5.4 RECEPTIONIST

**Role Identifier:** `RECEPTIONIST`  
**Category:** Institutional Operations  
**Authentication:** Mandatory  
**Primary Platform:** Web

#### Purpose

The RECEPTIONIST role provides access to approved reception-related and administrative workflows within the relevant institutional context.

Its responsibilities must remain distinct from the supervisory and platform administration responsibilities of other roles.

#### Intended Capabilities

Subject to approved operational requirements, a receptionist may:

- Access authorized reception-related information.
- Search for permitted institutional records.
- Perform approved registration or administrative activities where defined.
- Update fields explicitly permitted by the role.
- Review relevant workflow statuses.
- Complete assigned reception tasks.

#### Access Restrictions

A receptionist must not automatically:

- Access every beneficiary record.
- Access sensitive clinical or social information without a defined need and permission.
- Modify protected records outside their responsibility.
- Access platform administration.
- Change institutional authorization settings.
- Access donor financial information without an explicit operational requirement.

#### Scope and Data Minimization

The interface should expose only the information required for the receptionist's approved tasks.

Where a workflow requires access to sensitive information, the specific access must be defined and justified rather than assumed from the general role.

---

### 5.5 SYSTEM_ADMIN

**Role Identifier:** `SYSTEM_ADMIN`  
**Category:** Platform Administration  
**Authentication:** Mandatory  
**Primary Platform:** Web

#### Purpose

The SYSTEM_ADMIN role provides authorized platform-level administration and oversight capabilities.

It is distinct from institution-level administration.

#### Intended Capabilities

Subject to the approved administrative security model, a system administrator may:

- Access authorized platform administration functions.
- Manage permitted platform-level settings.
- Review relevant system activity.
- Administer user accounts where authorized.
- Manage or review role assignments where explicitly permitted.
- Review operational exceptions.
- Access authorized administrative reporting.
- Perform approved platform management actions.

#### Access Restrictions

SYSTEM_ADMIN privileges must not be interpreted as unrestricted access to every category of personal or sensitive information.

In particular:

- Beneficiary data access must remain subject to explicit authorization and operational justification.
- Sensitive documents must not become generally accessible merely because a user has a platform administration role.
- High-impact administrative operations must be appropriately controlled and auditable.
- Privilege escalation must not be possible through ordinary profile or client-side actions.

Where technical support or emergency access requires exceptional privileges, that access must be separately governed, time-limited where appropriate, and traceable.

#### Administrative Accountability

Administrative operations that affect accounts, permissions, configurations, or protected data must generate appropriate audit records.

The detailed administrative permission model requires formal validation before implementation.

---

## 6. Role and Access Matrix

The following matrix expresses the intended high-level boundaries of the established roles.

It is a product-level authorization direction, not a complete API permission specification.

| Capability                          | Public Visitor | Guest Donor                         | DONOR           | SOCIAL_WORKER                   | RECEPTIONIST                              | HOSPITAL_ADMIN                    | SYSTEM_ADMIN                                    |
| ----------------------------------- | -------------- | ----------------------------------- | --------------- | ------------------------------- | ----------------------------------------- | --------------------------------- | ----------------------------------------------- |
| View public campaigns               | Yes            | Yes                                 | Yes             | Yes                             | Yes                                       | Yes                               | Yes                                             |
| Initiate donation                   | Yes            | Yes                                 | Yes             | Yes                             | Yes                                       | Yes                               | Yes                                             |
| Complete guest donation             | Yes            | Yes                                 | Yes             | Yes                             | Yes                                       | Yes                               | Yes                                             |
| Access personal donor account       | No             | No                                  | Own account     | No by default                   | No by default                             | No by default                     | Only if separately authorized                   |
| View own contribution history       | No             | Guest verification where supported  | Own records     | No by default                   | No by default                             | No by default                     | Only if separately authorized                   |
| Manage own recurring commitments    | No             | Secure verification where supported | Own commitments | No by default                   | No by default                             | No by default                     | Only if separately authorized                   |
| Access assigned beneficiary records | No             | No                                  | No              | Assigned and authorized records | Only if explicitly authorized             | Institution-scoped and authorized | Only if explicitly authorized                   |
| Update operational records          | No             | No                                  | No              | Assigned and permitted records  | Explicitly permitted fields and workflows | Approved institutional operations | Explicitly authorized administrative operations |
| Access institutional dashboards     | No             | No                                  | No              | Relevant operational views      | Relevant reception views                  | Authorized institutional scope    | Authorized administrative scope                 |
| Access platform administration      | No             | No                                  | No              | No                              | No                                        | No                                | Authorized functions                            |

**Important:** A `Yes` in a broad public capability row does not mean that a user has unrestricted access to every related operation. Payment availability, provider capabilities, workflow rules, and backend authorization remain applicable.

The exact permissions for each role must be refined into explicit actions and resources before implementation.

---

## 7. Authorization Architecture: RBAC and ABAC

### 7.1 Role-Based Access Control

RBAC assigns permissions to defined roles.

A role represents a set of approved capabilities.

Examples include:

- `DONOR`: personal contribution and account management.
- `SOCIAL_WORKER`: assigned frontline operational activities.
- `RECEPTIONIST`: approved reception and administrative workflows.
- `HOSPITAL_ADMIN`: authorized institutional administration.
- `SYSTEM_ADMIN`: authorized platform administration.

Roles must be assigned through approved account administration processes.

Users must not be able to grant themselves a role or change their authorization level through ordinary profile settings.

### 7.2 Attribute-Based Access Control

ABAC evaluates contextual attributes to determine whether a role-based permission is valid for a specific request.

Relevant attributes may include:

**Subject attributes**

- Authenticated user identity.
- Assigned role.
- Account status.
- Institutional affiliation.
- Active assignment.
- Applicable restrictions.

**Resource attributes**

- Resource type.
- Record ownership.
- Institutional association.
- Assigned worker.
- Data sensitivity.
- Resource status.

**Action attributes**

- Requested operation.
- Read or write intent.
- Administrative impact.
- Workflow transition.
- Sensitivity of the requested action.

**Environment attributes**

- Authentication or session validity.
- Applicable security conditions.
- Approved operational context.
- Other validated access conditions.

The exact attributes and evaluation rules must be defined in the backend authorization specification.

### 7.3 Effective Authorization

An operation should be permitted only when all relevant conditions are satisfied.

Conceptually:

```text
Effective Access =
    Valid Identity
    AND Active Account
    AND Assigned Role
    AND Required Role Permission
    AND Valid Resource Scope
    AND Applicable Contextual Conditions
    AND No Explicit Denial
```

This model is conceptual. The implementation must ensure that missing, invalid, or conflicting authorization attributes do not result in unintended access.

### 7.4 Example: Social Worker Access

A social worker requests access to a beneficiary record.

The backend should evaluate:

1. Is the user authenticated?
2. Is the account active?
3. Does the user have the SOCIAL_WORKER role?
4. Does the role permit the requested action?
5. Is the user associated with the relevant institution?
6. Is the beneficiary or record within the user's authorized assignment scope?
7. Is the requested information appropriate for the user's responsibility?
8. Is there any explicit restriction preventing access?

Only after all applicable checks succeed should access be granted.

### 7.5 Example: Institutional Administration

A hospital administrator requests access to an institutional report.

The backend should verify:

- The user's authenticated identity.
- The HOSPITAL_ADMIN role.
- The user's active institutional affiliation.
- The report's institutional scope.
- The requested reporting permission.
- Any additional restrictions applicable to the information.

A user must not obtain access to another institution's report by modifying a request parameter.

---

## 8. Authentication and Account Lifecycle

### 8.1 Public Access Without Authentication

Public campaign browsing must remain available without login.

A user must be able to reach a campaign directly without being redirected to registration.

### 8.2 Optional Donor Registration

Donor registration must remain optional.

Account creation may be offered as an additional capability after a donation or when a user chooses to access account-based features.

Registration must not be a prerequisite for:

- Viewing public campaigns.
- Initiating a guest donation.
- Completing a guest donation.
- Receiving an appropriate guest donation confirmation.

### 8.3 Mandatory Authentication for Protected Roles

The following roles require authenticated access:

- `SOCIAL_WORKER`
- `RECEPTIONIST`
- `HOSPITAL_ADMIN`
- `SYSTEM_ADMIN`

Authentication requirements should be appropriate to the sensitivity and impact of the protected operations.

### 8.4 Account Status

The authorization system must distinguish relevant account states, including:

- Active.
- Suspended.
- Disabled.
- Pending activation, where applicable.

An inactive, suspended, or disabled account must not retain ordinary access to protected functionality.

The exact account lifecycle and status transitions must be defined in the authentication and account management specifications.

### 8.5 Session and Authentication Recovery

The experience must provide appropriate handling for:

- Expired sessions.
- Invalid authentication.
- Password recovery, where applicable.
- Session revocation.
- Account suspension.
- Authentication failures.

Sensitive workflows must not silently continue after the user's authorization context becomes invalid.

---

## 9. Role Assignment and Management

Role assignment is a security-sensitive operation.

It must follow an approved administrative process.

### 9.1 Assignment Principles

- Every protected user must have an identifiable account.
- Roles must be explicitly assigned.
- Role assignment must be validated by the backend.
- Institutional affiliations must be independently established.
- Users must not grant themselves privileges.
- Role changes must be traceable.
- Removed or expired privileges must stop granting access.
- The system must prevent unauthorized privilege escalation.

### 9.2 Multiple Roles

The current role model does not establish whether users may hold multiple roles simultaneously.

Multi-role support requires explicit validation.

If permitted, the implementation must define:

- Whether permissions are combined or evaluated independently.
- How institutional scope is resolved.
- Whether users can switch between authorized work contexts.
- How conflicting permissions are handled.
- How role changes affect active sessions.
- How actions are attributed in audit records.

The interface must never allow a user to select an arbitrary role as a way to obtain additional access.

### 9.3 Role Switching

If multiple roles are supported, a role or work-context switcher may be provided as an interface convenience.

However, selecting a role must not create or modify authorization privileges.

The backend must validate every request against the user's actual assigned roles and contextual permissions.

---

## 10. Beneficiary Data Protection

Beneficiary information requires special protection because it may contain sensitive personal, social, institutional, or supporting-document information.

### 10.1 No Automatic Beneficiary Role

The current product model does not establish a dedicated beneficiary account or beneficiary-facing role.

Beneficiaries must not be assigned an application role merely because their information exists in the platform.

### 10.2 Restricted Access

Access to beneficiary records must be limited to explicitly authorized users.

Authorization should consider:

- The user's assigned role.
- Institutional affiliation.
- Operational assignment.
- Requested action.
- Data sensitivity.
- Applicable workflow restrictions.

### 10.3 Data Minimization

Interfaces should display only the information necessary for the current authorized task.

Sensitive information must not be exposed simply because it is available in the underlying record.

### 10.4 Public Information Boundaries

Public campaign pages must contain only information approved for public presentation.

Private operational records, internal notes, sensitive documents, and protected personal information must remain inaccessible through public interfaces and APIs.

### 10.5 Notifications

Notifications must not disclose sensitive beneficiary information unnecessarily.

Push notifications, email messages, and other communication channels should use privacy-conscious summaries and direct authorized users to secure application experiences when detailed information is required.

### 10.6 Auditability

Access to sensitive records and consequential modifications should be traceable according to the approved audit policy.

The exact events to record, retention periods, and review responsibilities must be defined in the security and data governance specifications.

---

## 11. Authorization Behavior in the User Interface

The interface must reflect the authorization model without becoming the authority for access control.

### 11.1 Role-Aware Navigation

Users should see navigation items relevant to their authorized functions.

Public users should see public navigation.

Authenticated users should see the appropriate account or operational navigation.

Administrative functions must not be presented as ordinary capabilities to unauthorized users.

### 11.2 Restricted Actions

Where a user is not authorized to perform an action, the interface should not present it as an available operation.

When access is denied after a request, the interface must provide an appropriate message without exposing sensitive system information.

### 11.3 Unauthorized Access

The product should distinguish between:

- Unauthenticated access to a protected resource.
- Authenticated access without sufficient permission.
- Access to a resource outside the user's authorized scope.
- Access to a resource that is unavailable or no longer accessible.

Messages must be understandable without revealing whether a sensitive record exists when that disclosure itself would create a privacy risk.

### 11.4 No Client-Side Trust

Hiding a button, route, menu item, or interface component does not constitute authorization.

Every protected action must be validated by the backend, even when the frontend has already hidden the corresponding control.

### 11.5 Consistent Error Handling

Authorization errors must:

- Avoid exposing internal permission structures.
- Avoid revealing private record information.
- Explain the issue at an appropriate level.
- Provide a safe next step where possible.
- Be localized in French and English.

---

## 12. API and Backend Authorization Requirements

The backend must enforce authorization independently of the requesting client.

The following requirements apply:

1. Every protected endpoint must validate authentication.
2. Every protected operation must validate the required permission.
3. Resource access must be scoped to the authorized user and context.
4. Resource identifiers supplied by clients must never establish ownership or permission.
5. Institutional scope must be validated server-side.
6. Sensitive fields must be protected from unauthorized reads and writes.
7. Role and permission changes must take effect according to defined session and token policies.
8. Administrative operations must be subject to appropriate authorization and audit requirements.
9. Public endpoints must expose only explicitly approved public information.
10. Failed authorization must not result in partial unauthorized modifications.
11. Access-control rules must be tested independently of frontend behavior.
12. Background jobs and internal service operations must use appropriate service-level authorization and accountability controls.

### 12.1 Object-Level Authorization

Authorization must be applied at the resource level, not only at the endpoint level.

For example, permission to access a beneficiary-related endpoint must not automatically authorize access to every beneficiary record.

The backend must verify access to the specific resource requested.

### 12.2 Field-Level Authorization

Where records contain information with different sensitivity levels, field-level access restrictions should be considered.

A user may be permitted to view a record without being permitted to view every field or supporting document within it.

### 12.3 Write Authorization

Create, update, delete, approval, and workflow-transition operations must each have explicitly defined permissions.

Read access must not imply write access.

The same applies to administrative actions that change account status, institutional settings, or role assignments.

---

## 13. Authorization and Auditability

Important access and administrative events should be recorded according to the approved security and audit policy.

Relevant events may include:

- Successful and failed authentication.
- Role assignment and removal.
- Permission changes.
- Institutional affiliation changes.
- Access to sensitive records.
- Sensitive record modifications.
- Administrative configuration changes.
- Account suspension or reactivation.
- Consequential workflow actions.
- Exceptional or emergency access.

Audit records should identify the relevant actor, action, target resource, timestamp, and outcome where appropriate.

Audit mechanisms must not unnecessarily duplicate sensitive personal information or expose confidential data through logs.

Audit access itself must be controlled.

Detailed audit requirements belong in the Security and Trust documentation.

---

## 14. Role and Permission Validation

Before implementation, the role model must be translated into an explicit permission catalogue.

Each permission should identify:

| Attribute         | Description                                          |
| ----------------- | ---------------------------------------------------- |
| Role              | Role allowed to request the operation                |
| Resource          | Type of resource being accessed                      |
| Action            | Operation being performed                            |
| Scope             | Applicable ownership or institutional boundary       |
| Conditions        | Additional contextual authorization requirements     |
| Data sensitivity  | Information classification relevant to the operation |
| Audit requirement | Whether the operation requires an audit event        |
| Platform exposure | Web, mobile, or both                                 |

A permission should not be defined only as a broad statement such as "manage beneficiaries" or "access administration."

It should identify the actual resource, operation, scope, and relevant conditions.

---

## 15. Open Decisions and Validation Requirements

The following decisions require further clarification before the authorization model can be considered implementation-ready.

| ID       | Open decision                          | Required validation                                                         |
| -------- | -------------------------------------- | --------------------------------------------------------------------------- |
| AUTH-001 | Multiple roles per account             | Confirm whether users may hold more than one role                           |
| AUTH-002 | Role assignment authority              | Define who may assign, revoke, and modify each role                         |
| AUTH-003 | Institutional membership               | Define how institutional affiliations are created, validated, and revoked   |
| AUTH-004 | Social worker assignment scope         | Confirm how social workers are assigned access to beneficiaries and records |
| AUTH-005 | Receptionist permissions               | Define exact reception workflows and permitted data fields                  |
| AUTH-006 | Hospital administrator scope           | Define institution-level oversight and management capabilities              |
| AUTH-007 | System administrator boundaries        | Define platform-wide capabilities and exceptional access restrictions       |
| AUTH-008 | Beneficiary information classification | Establish data categories and field-level sensitivity                       |
| AUTH-009 | Guest recurring management             | Validate the secure verification and authorization mechanism                |
| AUTH-010 | Session and role changes               | Define how privilege changes affect existing sessions and tokens            |
| AUTH-011 | Audit requirements                     | Define events, retention, review, and access to audit records               |
| AUTH-012 | Administrative approval workflows      | Identify actions requiring additional approval or separation of duties      |

Until these decisions are approved, the corresponding permissions must not be treated as fully specified.

---

## 16. Acceptance Criteria

The role and permission model is considered ready for implementation when the following conditions are satisfied:

- [ ] Public visitors can access approved public campaigns without authentication.
- [ ] Guest donors can complete donations without creating an account.
- [ ] Authenticated donor features are restricted to the donor's own resources.
- [ ] Frontline access requires authentication.
- [ ] Existing application roles have documented responsibilities and boundaries.
- [ ] Institutional access is scoped and validated server-side.
- [ ] Beneficiary records are protected by role and contextual authorization.
- [ ] Object-level and relevant field-level authorization are enforced.
- [ ] Read and write permissions are independently defined.
- [ ] Client-side role selection cannot grant privileges.
- [ ] Protected API operations independently validate authorization.
- [ ] Unauthorized access does not expose sensitive information.
- [ ] Role assignment and privilege changes are controlled and traceable.
- [ ] Web and mobile clients follow the same authorization rules.
- [ ] Guest recurring contribution management uses an approved secure verification process.
- [ ] Authorization rules have dedicated backend tests.
- [ ] Open decisions required for the first release have been resolved or explicitly scoped out.

---

## 17. Relationship with Other Documents

This document should be used alongside:

- `product-vision.md` — overall product purpose and direction.
- `ux-vision.md` — desired experience qualities and interaction principles.
- `product-context.md` — operating environment and stakeholder relationships.
- `user-personas.md` — user goals, behaviors, and needs.
- `experience-principles.md` — experience-level decision principles.
- `platform-strategy.md` — platform responsibilities.
- `localization-strategy.md` — bilingual experience requirements.
- `../03-user-experience/` — user journeys and operational workflows.
- `../11-security-and-trust/authentication-and-authorization.md` — detailed security and authorization requirements.
- `../11-security-and-trust/beneficiary-data-protection.md` — beneficiary information protection.
- `../11-security-and-trust/privacy-by-design.md` — privacy requirements.
- `../12-platform-implementation/` — implementation conventions.

This document defines the product-level role and access model. The Security and Trust section must establish the detailed security requirements, and the backend implementation must enforce them.

---

## 18. Maintenance and Evolution

The role and permission model must be reviewed whenever:

- A new user role is introduced.
- Existing role responsibilities change.
- Institutional workflows change.
- New categories of sensitive information are introduced.
- Beneficiary access requirements evolve.
- New administrative capabilities are added.
- The platform introduces new client applications or integrations.
- Security reviews identify authorization weaknesses.

Every role or permission change must follow the governance and versioning procedures defined in `00-governance/`.

Changes must be reflected consistently in the backend authorization model, API specifications, user interface, tests, and relevant documentation.

---

**End of Document**
