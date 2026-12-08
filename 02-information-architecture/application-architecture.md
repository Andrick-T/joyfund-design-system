# Application Architecture

**Project:** JoyFund  
**Document:** Information Architecture — Application Architecture  
**Document ID:** JF-IA-001  
**Version:** 1.0.0  
**Status:** Proposed  
**Owner:** Product / Design System  
**Applies to:** Web Application, Native Mobile Application, Shared Backend  
**Last Updated:** December 2026

---

## 1. Purpose

This document defines the high-level functional architecture of JoyFund's user-facing applications.

It establishes how the product is organized into major application areas, functional domains, user experiences, and shared services.

It provides the structural foundation for subsequent information architecture documents, including:

- Navigation model.
- Sitemap.
- Screen inventory.
- Route structure.
- Content architecture.

The objective is to ensure that JoyFund has a coherent application structure before individual screens, navigation patterns, and detailed interaction flows are designed.

This document focuses on the organization of the product from a user experience and information architecture perspective. It does not replace the technical system architecture, backend architecture, API documentation, or deployment architecture.

## 2. Architectural Vision

JoyFund should operate as one integrated product delivered through complementary application environments.

Its architecture is organized around three principal layers:

1. **Web Application:** A multipage, content-rich interface supporting public discovery, donations, account management, institutional workflows, and administration.
2. **Native Mobile Application:** A focused, action-oriented interface serving donors as the primary audience and authenticated frontline users as the secondary audience.
3. **Shared Backend and Product Services:** The common source of business rules, application data, authentication, authorization, campaign information, donation processing, and operational capabilities.

The architecture must support different user needs without duplicating product rules or creating inconsistent experiences.

### Architectural Statement

**JoyFund is one integrated digital platform with two purpose-built client applications and a shared backend foundation.**

## 3. Application Architecture Principles

The application structure must follow these principles.

### 3.1 One Product, Multiple Experiences

The web and mobile applications are different interfaces to the same product.

They may organize information and interactions differently, but must preserve consistent product meaning, business rules, and authorization requirements.

### 3.2 Public Access Before Authentication

Public campaign discovery and guest donation must remain accessible without account creation or authentication.

Authentication should be introduced only when a user attempts to access a capability that legitimately requires an authenticated identity.

### 3.3 Role-Aware Application Structure

Authenticated experiences must reflect the responsibilities and authorized scope of each user role.

The application must not expose unrelated operational functionality merely because it exists elsewhere in the product.

### 3.4 Domain-Oriented Organization

Application areas should be organized around recognizable product domains and user tasks rather than technical implementation details.

For example, campaign discovery, donations, donor account management, and frontline operations should remain conceptually distinct even when they depend on shared backend services.

### 3.5 Shared Business Rules

The web and mobile clients must rely on the same authoritative backend rules for financial operations, permissions, campaign data, and operational workflows.

### 3.6 Progressive Access

Users should receive access to additional functionality when it becomes relevant to their needs and authorized context.

Public visitors should not be confronted with authenticated application complexity.

### 3.7 Platform-Appropriate Structure

The information architecture must respect the differences between web and native mobile.

The same product domain may have different navigation patterns, screen groupings, and interaction structures on each platform.

### 3.8 Privacy-Aware Information Organization

Public information, donor information, institutional records, and sensitive beneficiary information must be separated according to their intended visibility and authorization requirements.

## 4. High-Level Application Structure

JoyFund is composed of the following logical areas.

<pre>
JoyFund
│
├── 1. Web Application
│   │
│   ├── Public Experience
│   ├── Donor Experience
│   ├── Frontline Experience
│   ├── Institutional Administration
│   └── Platform Administration
│
├── 2. Native Mobile Application
│   │
│   ├── Public and Guest Experience
│   ├── Donor Experience
│   └── Frontline Experience
│
└── 3. Shared Backend and Product Services
    │
    ├── Identity and Authentication
    ├── Authorization and Access Control
    ├── Campaign Management
    ├── Donation Management
    ├── Payment Processing
    ├── Recurring Contribution Management
    ├── Donor Account Management
    ├── Institutional Operations
    ├── Beneficiary Data Management
    ├── Notifications and Communications
    └── Audit and Accountability
</pre>

This structure represents logical product responsibilities. It does not prescribe a particular backend service topology or require each domain to be implemented as an independent service.

## 5. Web Application Architecture

### 5.1 Overview

The web application is JoyFund's primary multipage experience.

It supports public users, donors, institutional users, and platform administrators through distinct but related application areas.

Its architecture should make it possible for users to move between relevant sections without losing their context or encountering unrelated functionality.

### 5.2 Public Experience

The public experience is the entry point for visitors who have not authenticated.

Its primary purpose is to communicate JoyFund's mission, enable campaign discovery, and facilitate contributions.

Functional areas include:

**A. Public Home**

- Introduction to JoyFund.
- Access to campaign discovery.
- Relevant public information.
- Clear contribution entry points.

**B. Campaign Discovery**

- Campaign listings.
- Campaign categories or classifications where supported.
- Search and filtering where available.
- Campaign summaries.
- Campaign availability and status information.

**C. Campaign Details**

- Campaign title and description.
- Campaign objectives.
- Relevant public information.
- Funding progress where supported by reliable data.
- Contribution options.
- Sharing capabilities.
- Clear access to the donation journey.

**D. Public Information**

- About JoyFund.
- How the platform works.
- Relevant help and guidance.
- Contact information.
- Privacy and legal information where applicable.

The public experience must not require an account simply to explore campaigns.

### 5.3 Public Donation Experience

Donation is a public capability, not an extension that requires users to enter an authenticated donor workspace.

It should remain accessible directly from campaign pages and supported campaign links.

The donation experience contains the following functional stages:

1. Contribution selection.
2. Donor information.
3. Payment.
4. Confirmation.

Supported contribution types:

- One-time contribution.
- Recurring contribution, with weekly frequency as the confirmed initial direction.

The interface should support the payment methods made available by the payment integration.

The availability of MTN Mobile Money, Orange Money, and card payments must reflect the capabilities actually confirmed and enabled through CamPay.

The donation journey must support guest users throughout the process.

Account creation may be offered as an optional subsequent action, but must not become a mandatory donation step.

### 5.4 Donor Experience

The donor experience provides account-based capabilities to users who choose to register or authenticate.

Its functional areas may include:

**A. Donor Overview**

- Relevant contribution summaries.
- Recent activity.
- Relevant account information.
- Useful entry points to donor features.

**B. Contribution History**

- Historical donations.
- Transaction information.
- Contribution status.
- Access to available receipts.

**C. Recurring Contributions**

- Active recurring commitments.
- Contribution amounts and frequency.
- Supported modification options.
- Cancellation.
- Relevant commitment status.

**D. Account Management**

- Profile information.
- Account preferences.
- Language preference.
- Supported communication preferences.
- Authentication and account security settings.

Guest donors must not be excluded from secure access to eligible donation-related management capabilities solely because they have no account. Those capabilities should be supported through an appropriate verification mechanism once validated.

### 5.5 Frontline Experience

The web application should support relevant authenticated frontline workflows.

Frontline functionality must be determined by the user's actual role, institutional context, assignments, and authorized scope.

The current role model includes:

- `SOCIAL_WORKER`
- `RECEPTIONIST`

Potential functional areas include:

**A. Operational Overview**

- Relevant assigned work.
- Operational status information.
- Appropriate task entry points.

**B. Beneficiary and Case-Related Workflows**

- Access to authorized beneficiary information.
- Relevant case or record management.
- Supported documentation and follow-up workflows.

**C. Operational Records**

- Access to authorized records.
- Relevant updates.
- Operational history where supported.

**D. Communication and Coordination**

- Relevant institutional communication.
- Notifications.
- Operational feedback.

The exact boundaries of these areas must be validated against existing backend models, endpoints, workflows, and permissions.

This architecture does not authorize the creation of new beneficiary management capabilities that are not supported by the product.

### 5.6 Institutional Administration

Institutional administration supports users with appropriate institutional oversight responsibilities.

The known role is:

- `HOSPITAL_ADMIN`

Potential functional areas include:

- Institutional overview.
- Authorized operational summaries.
- Relevant personnel or access management, if supported.
- Relevant institutional records.
- Operational monitoring.
- Reports and administrative information where supported.

The scope of each capability must be validated against the existing permission model.

Institutional administrators must not automatically receive unrestricted access to all beneficiary information or platform-wide data.

### 5.7 Platform Administration

Platform administration is primarily a web-based experience.

Its known role is:

- `SYSTEM_ADMIN`

It may include:

- Platform-level operational oversight.
- Authorized account administration.
- Role and access administration.
- Configuration management where supported.
- System-level monitoring information.
- Relevant audit and accountability information.

Platform administration must remain separate from institutional administration.

A platform administrator and a hospital administrator operate at different organizational scopes and must not be treated as interchangeable roles.

System-level permissions should follow least-privilege principles and must be validated against backend authorization policies.

## 6. Native Mobile Application Architecture

### 6.1 Overview

The native mobile application is designed around focused user tasks and mobile-specific interaction patterns.

Its two primary experience groups are:

1. Donors.
2. Authenticated frontline users.

The mobile application may provide public access to campaigns and guest donation functionality before authentication.

It should not require users to register simply to begin contributing.

### 6.2 Public and Guest Experience

The mobile application should allow unauthenticated users to:

- Access public campaigns.
- Open campaign links.
- Explore campaign details.
- Share campaigns.
- Initiate one-time donations.
- Initiate recurring donations.
- Complete supported guest donation journeys.
- Access relevant public information.

The application should support campaign access through appropriate deep links and QR-based entry points where implemented.

### 6.3 Donor Experience

The donor experience is the primary mobile product area.

Its functional organization should prioritize:

**A. Campaign Discovery**

- Access to relevant campaigns.
- Campaign exploration.
- Campaign details.
- Campaign sharing.

**B. Contributions**

- One-time donations.
- Recurring contribution initiation.
- Payment progress and confirmation.
- Access to relevant transaction information.

**C. Donor Activity**

- Relevant contribution history.
- Contribution status.
- Available receipts.
- Recurring commitment overview.

**D. Donor Account**

- Profile management.
- Language preference.
- Supported preferences.
- Account security.

**E. Recurring Management**

- Review active commitments.
- Modify supported contribution settings.
- Cancel future recurring contributions.
- Access relevant status and confirmation information.

Guest donor capabilities must remain available without requiring account creation.

Some account-oriented features may require authentication, while guest recurring management must use a separately validated secure verification process.

### 6.4 Frontline Experience

The mobile frontline experience is a dedicated role-aware area within the same native application.

It is intended for authenticated users whose responsibilities require operational access while using mobile devices.

Its functional areas may include:

**A. Frontline Workspace**

- Role-appropriate landing experience.
- Relevant operational summaries.
- Assigned or authorized work.

**B. Beneficiary-Related Operations**

- Access to authorized records.
- Relevant operational information.
- Supported updates.

**C. Task Execution**

- Focused operational workflows.
- Data entry.
- Status updates.
- Relevant confirmations.

**D. Notifications and Follow-Up**

- Relevant operational notifications.
- Supported follow-up actions.
- Clear communication of task status.

The final mobile workflow scope must be validated against operational needs and backend capabilities.

The mobile application must not assume that every web-based administrative capability should also be available to frontline users.

### 6.5 Role-Aware Mobile Experience

Donors and frontline users share the same native application, but they have different goals and authorization requirements.

The application should provide a coherent transition between the relevant public, donor, and authenticated operational experiences.

However:

- Role-specific destinations must reflect backend-authorized access.
- A user must not gain permissions by selecting a different role in the interface.
- Unauthorized functionality must not become accessible through direct navigation.
- The application must handle users with multiple roles only according to a validated account and authorization model.
- Public campaign access must remain available independently of the authenticated operational workspace.

The exact multi-role navigation behavior remains an open decision.

## 7. Shared Backend and Product Services

### 7.1 Overview

The backend provides the shared product capabilities consumed by both client applications.

It is the authoritative source for product data, business rules, identity, and authorization.

The web and mobile applications must not maintain independent versions of critical business rules.

### 7.2 Identity and Authentication

Responsibilities include:

- User identity.
- Account registration.
- Authentication.
- Session management.
- Password and credential management where applicable.
- Secure guest verification mechanisms where implemented.

Public campaign discovery and guest donation must not depend on the existence of a registered account.

### 7.3 Authorization and Access Control

Responsibilities include:

- Role-based access control.
- Contextual authorization.
- Institutional boundaries.
- Assignment-based access.
- Object-level permissions.
- Field-level restrictions where appropriate.

The authorization model should combine RBAC with contextual ABAC rules where required.

The backend must enforce authorization independently of client-side visibility.

### 7.4 Campaign Management

Responsibilities include:

- Campaign records.
- Campaign publication status.
- Campaign content.
- Campaign objectives and funding information.
- Public campaign visibility.
- Campaign updates.
- Relevant translation availability.

The application must distinguish public campaign information from private operational records.

### 7.5 Donation Management

Responsibilities include:

- Donation initiation.
- Donation records.
- Contribution type.
- Contribution amount.
- Donor association where applicable.
- Transaction references.
- Donation status.
- Donation history.
- Relevant receipt records.

The backend must maintain authoritative donation records independently of the presentation layer.

### 7.6 Payment Processing

Responsibilities include:

- Payment initiation.
- Payment provider integration.
- Transaction references.
- Payment status.
- Provider callbacks or equivalent confirmation mechanisms.
- Payment reconciliation.
- Failure handling.
- Idempotent processing.

The application must distinguish payment processing from donation presentation.

A submitted payment request must not be treated as a successful financial transaction without reliable confirmation.

### 7.7 Recurring Contribution Management

Responsibilities include:

- Recurring commitment records.
- Contribution amount.
- Contribution frequency.
- Renewal or scheduled payment behavior where supported.
- Modification.
- Cancellation.
- Commitment status.
- Relevant transaction associations.

Weekly recurring contributions are part of the confirmed product direction.

However, automated weekly renewal and the exact payment-provider mechanisms must be validated before they are represented as guaranteed capabilities.

### 7.8 Donor Account Management

Responsibilities include:

- Donor profiles.
- Account preferences.
- Account-associated contribution history.
- Relevant account settings.
- Secure access to account-specific functionality.

Guest contributions should not be assumed to require immediate creation of a donor account.

### 7.9 Institutional Operations

Responsibilities include the backend capabilities that support authorized institutional and frontline workflows.

The precise functional boundaries must be validated against the existing system.

### 7.10 Beneficiary Data Management

Responsibilities include the storage and controlled access of beneficiary-related information.

The application must ensure that beneficiary data is:

- Accessed only through authorized workflows.
- Limited to legitimate operational purposes.
- Protected according to its sensitivity.
- Excluded from public campaign interfaces unless explicitly approved and appropriately anonymized or disclosed.

This domain does not imply a direct beneficiary-facing account or mobile application.

### 7.11 Notifications and Communications

Responsibilities include relevant application-generated communications, such as:

- Donation confirmations.
- Payment status updates.
- Recurring contribution updates.
- Account-related notifications.
- Operational notifications.

Communication must respect language preferences, user consent where applicable, and privacy requirements.

### 7.12 Audit and Accountability

Relevant operations should generate appropriate accountability records.

The exact audit requirements depend on the operation's sensitivity and applicable governance rules.

Financial and sensitive administrative actions should receive particular attention.

Audit records must not be confused with user-facing activity history.

## 8. User Access Architecture

The following table summarizes the major application areas and their intended access conditions.

| User context           | Web application                | Native mobile                         |
| ---------------------- | ------------------------------ | ------------------------------------- |
| Public visitor         | Public experience              | Public experience                     |
| Guest donor            | Public donation journey        | Public donation journey               |
| Authenticated donor    | Donor workspace                | Donor experience                      |
| Social worker          | Authorized frontline workspace | Authorized frontline workspace        |
| Receptionist           | Authorized frontline workspace | Mobile access to be validated         |
| Hospital administrator | Institutional administration   | Limited functionality to be validated |
| System administrator   | Platform administration        | Not a launch priority                 |
| Beneficiary            | No assumed direct account      | No assumed direct account             |

### 8.1 Public Access

Public access is available without authentication.

It includes campaign discovery, campaign information, and the supported guest donation experience.

### 8.2 Guest Donation Access

Guest donors can complete supported donations without registering.

The donation record may be associated with the donor information collected during the transaction, subject to the product's data model and applicable requirements.

Guest access must not be confused with anonymous access. A user may be unauthenticated while still providing information necessary to process a contribution.

### 8.3 Authenticated Access

Authenticated access is required for protected account and operational capabilities.

The exact access scope depends on the user's role and contextual authorization.

### 8.4 Role-Specific Access

Role-specific application areas should only expose functionality that the backend authorizes.

The current known roles are:

- `DONOR`
- `SOCIAL_WORKER`
- `RECEPTIONIST`
- `HOSPITAL_ADMIN`
- `SYSTEM_ADMIN`

No additional role should be introduced through interface design without an explicit product and authorization decision.

## 9. Application Boundaries

Clear functional boundaries are necessary to avoid duplication, privacy issues, and unnecessary complexity.

### 9.1 Public vs Authenticated Areas

Public information must remain distinct from authenticated account and operational information.

A public visitor should not be exposed to private donor or institutional workflows.

### 9.2 Donor vs Frontline Areas

Donor and frontline experiences serve different purposes.

Donor experiences focus on campaign participation and contribution management.

Frontline experiences focus on authorized institutional operations.

They should not be combined into one undifferentiated workspace.

### 9.3 Institutional vs Platform Administration

Institutional administration operates within an authorized institutional scope.

Platform administration operates at the platform level.

These areas must remain separate in navigation, permissions, and information visibility.

### 9.4 Frontend vs Backend Responsibilities

The frontend is responsible for:

- Presentation.
- Navigation.
- User input.
- Interaction behavior.
- Local form validation.
- Accessible feedback.
- Localization.
- Displaying authorized information.

The backend is responsible for:

- Business rule enforcement.
- Authentication validation.
- Authorization.
- Financial transaction processing.
- Data integrity.
- Operational record management.
- Sensitive information protection.
- Audit and accountability.

Client-side validation may improve usability, but it must never replace backend validation or authorization.

### 9.5 Design System vs Application Implementation

The Design System defines reusable visual and interaction foundations.

The applications implement those foundations within their respective platform architectures.

The Design System should not become a separate product runtime or duplicate application business logic.

## 10. Application Architecture and Localization

Both client applications must support French and English.

Localization must be available throughout:

- Public experiences.
- Donation journeys.
- Authenticated donor areas.
- Frontline workflows.
- Institutional administration.
- Platform administration within scope.
- System feedback and notifications.

Campaign content must remain distinct from interface localization.

If campaign content is unavailable in the selected interface language, the application must communicate the language of the displayed content clearly.

The same product functionality must remain available in both supported languages.

## 11. Application Architecture and Security

Security requirements must influence the organization of application areas.

### 11.1 Public Information Boundaries

Only approved public campaign and informational content should be accessible without authentication.

### 11.2 Sensitive Operational Boundaries

Beneficiary records, private institutional information, and protected operational records must remain within authorized application areas.

### 11.3 Role and Context Enforcement

Access must be validated using the authenticated identity, assigned roles, organizational context, and relevant permissions.

### 11.4 Financial Operation Boundaries

Donation initiation, payment confirmation, recurring commitment management, and cancellation must preserve their distinct business meanings.

The interface must not independently determine whether a financial operation has succeeded.

### 11.5 Secure Guest Management

Guest access to recurring contribution management must be protected through a validated verification mechanism.

The detailed mechanism belongs in the security and UX specifications.

## 12. Architecture Validation Requirements

Before detailed screen design and implementation are finalized, the following must be validated.

| ID      | Validation area               | Required outcome                                                           |
| ------- | ----------------------------- | -------------------------------------------------------------------------- |
| ARC-001 | Existing backend capabilities | Map proposed application domains to actual backend models and endpoints    |
| ARC-002 | Role permissions              | Validate each role's actual permissions                                    |
| ARC-003 | Frontline workflows           | Confirm operational tasks supported by the existing system                 |
| ARC-004 | Institutional administration  | Confirm available administrative capabilities                              |
| ARC-005 | Donor account features        | Validate the existing account and contribution-history model               |
| ARC-006 | Guest donation records        | Confirm how guest donor information and donation records are associated    |
| ARC-007 | Recurring contributions       | Validate scheduling, renewal, modification, and cancellation capabilities  |
| ARC-008 | CamPay integration            | Confirm payment methods and provider capabilities                          |
| ARC-009 | Notification services         | Confirm supported channels and communication events                        |
| ARC-010 | Campaign localization         | Confirm how translated campaign content is stored and managed              |
| ARC-011 | Multi-role accounts           | Confirm whether users can hold multiple roles and how they switch contexts |
| ARC-012 | Mobile frontline scope        | Confirm which frontline workflows are appropriate for native mobile        |
| ARC-013 | System administration         | Confirm which administrative functions are required at launch              |
| ARC-014 | Guest verification            | Validate the secure mechanism for recurring contribution management        |

These items must be resolved through product, technical, and operational review.

The logical domains described in this document are structural design responsibilities, not proof that all corresponding backend capabilities already exist.

## 13. Relationship with Other Documents

| Document                                                    | Relationship                                                         |
| ----------------------------------------------------------- | -------------------------------------------------------------------- |
| `README.md`                                                 | Defines the overall Design System scope and repository organization. |
| `01-product-foundations/product-vision.md`                  | Establishes the product purpose and capabilities.                    |
| `01-product-foundations/user-personas.md`                   | Describes the users and their needs.                                 |
| `01-product-foundations/user-roles-and-permissions.md`      | Defines role and authorization boundaries.                           |
| `01-product-foundations/platform-strategy.md`               | Defines the web and mobile platform responsibilities.                |
| `01-product-foundations/localization-strategy.md`           | Establishes the bilingual requirements.                              |
| `02-information-architecture/navigation-model.md`           | Defines how users navigate through the application areas.            |
| `02-information-architecture/sitemap.md`                    | Maps the hierarchy of application destinations.                      |
| `02-information-architecture/screen-inventory.md`           | Catalogues the screens required by each platform and user context.   |
| `02-information-architecture/route-structure.md`            | Defines the logical route and destination structure.                 |
| `02-information-architecture/content-architecture.md`       | Defines how application content is structured and organized.         |
| `11-security-and-trust/authentication-and-authorization.md` | Defines security-related access requirements.                        |
| `12-platform-implementation/implementation-strategy.md`     | Defines implementation-level architecture decisions.                 |

## 14. Maintenance and Evolution

This document should be reviewed when:

- New product domains are introduced.
- Major application capabilities change.
- User roles or permissions evolve.
- The web and mobile platform strategies change.
- Backend capabilities materially affect the application structure.
- New institutional workflows are introduced.
- Beneficiary access requirements change.
- Significant application boundaries are revised.

All changes must follow the Design System governance and versioning processes.

## 15. Final Statement

JoyFund's application architecture must provide a clear structure for users, designers, and engineers.

The web application provides depth, discoverability, and institutional capability.

The native mobile application provides focused access to donor and frontline tasks.

The shared backend provides the authoritative foundation for identity, permissions, campaigns, donations, payments, and operational data.

Together, these elements form one coherent product without forcing every user into the same interface or duplicating the rules that govern their interactions.

**The architecture must make JoyFund easier to understand, easier to navigate, safer to operate, and easier to evolve.**
