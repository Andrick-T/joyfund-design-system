# Sitemap

**Document ID:** JF-IA-003  
**Repository Path:** `02-information-architecture/sitemap.md`  
**Status:** Proposed  
**Version:** 1.0.0  
**Last Updated:** December 2026  
**Scope:** Web Application, Native Mobile Application

---

## 1. Purpose

This document defines the information architecture and hierarchical sitemap of JoyFund.

It establishes the organization of the application's major sections, user-facing destinations, authenticated workspaces, and administrative environments across the web and native mobile applications.

The sitemap translates the product vision, platform strategy, and navigation model into a structured representation of the product.

Its objectives are to:

- Define the major information domains of JoyFund.
- Establish the hierarchy between application sections and destinations.
- Distinguish public and authenticated experiences.
- Represent donor, frontline, and administrative environments.
- Maintain clear boundaries between web and mobile information architectures.
- Identify shared destinations and platform-specific experiences.
- Provide a structural reference for route definition and screen inventory.
- Prevent unnecessary duplication and uncontrolled expansion of product navigation.

This document describes the intended product structure. It does not confirm that every destination, workflow, or capability already exists in the current implementation.

## 2. Sitemap Principles

The JoyFund sitemap follows these principles:

### 2.1 User-Centered Organization

Information must be organized around user objectives and tasks rather than internal technical modules.

Users should not need to understand JoyFund's backend structure to find the information or actions they need.

### 2.2 Public Access First

Public campaigns must remain accessible without authentication.

The sitemap must provide direct access to campaign details and donation workflows without forcing visitors through registration or login.

### 2.3 Clear Experience Boundaries

Public, donor, frontline, institutional administration, and platform administration areas must remain logically distinct.

These boundaries must be reflected in the information architecture and supported by backend authorization.

### 2.4 Platform-Specific Structure

The web application and native mobile application share product concepts but do not need identical page hierarchies.

The web application supports deeper information structures and complex operational interfaces.

The mobile application prioritizes frequent actions, concise navigation, and task-oriented screens.

### 2.5 Role-Aware Organization

Authenticated destinations must reflect the responsibilities and permissions of the active user.

The sitemap must not imply that every authenticated user can access every protected section.

### 2.6 Progressive Disclosure

Information and actions should be introduced at the level where they are relevant.

The sitemap should avoid unnecessary hierarchy, duplicate destinations, and excessive navigation depth.

### 2.7 Expandability Without Overengineering

The architecture should support future product growth without introducing speculative sections or prematurely defining unvalidated capabilities.

## 3. Sitemap Notation and Status

The following conventions are used throughout this document.

| Notation        | Meaning                                                    |
| --------------- | ---------------------------------------------------------- |
| `[PUBLIC]`      | Accessible without authentication                          |
| `[GUEST]`       | Available to unauthenticated users within a guest workflow |
| `[AUTH]`        | Requires authentication                                    |
| `[ROLE]`        | Requires an authorized role or permission                  |
| `[WEB]`         | Web-specific destination                                   |
| `[MOBILE]`      | Native mobile destination                                  |
| `[SHARED]`      | Product concept available across platforms                 |
| `[CONDITIONAL]` | Depends on product or backend validation                   |
| `[FUTURE]`      | Not part of the confirmed initial scope                    |

A destination appearing in the sitemap does not automatically imply that it must appear in primary navigation.

Some destinations are contextual screens, workflow steps, or details accessed from another section.

## 4. High-Level Product Sitemap

JoyFund is structured around two client applications connected to a shared backend.

```text
JOYFUND
│
├── WEB APPLICATION
│   │
│   ├── Public Experience
│   │
│   ├── Donation Experience
│   │
│   ├── Donor Workspace
│   │
│   ├── Frontline Workspace
│   │
│   ├── Institutional Administration
│   │
│   └── Platform Administration
│
├── NATIVE MOBILE APPLICATION
│   │
│   ├── Public and Guest Experience
│   │
│   ├── Donor Experience
│   │
│   └── Frontline Experience
│
└── SHARED PRODUCT FOUNDATIONS
    │
    ├── Identity and Authentication
    ├── Authorization
    ├── Campaigns
    ├── Donations
    ├── Payment Processing
    ├── Recurring Contributions
    ├── Notifications
    ├── Localization
    └── Operational Data
```

The shared product foundations represent logical backend and cross-platform domains, not additional user-facing navigation sections.

## 5. Web Application Sitemap

The web application is the primary content-rich and multipage experience of JoyFund.

It serves public visitors, donors, frontline personnel, institutional administrators, and platform administrators.

### 5.1 Public Experience

**Access:** Public  
**Authentication:** Not required

```text
PUBLIC
│
├── Home
│
├── Campaigns
│   ├── Campaign Listing
│   ├── Campaign Details
│   └── Campaign Not Found / Unavailable
│
├── About
│   └── [CONDITIONAL] About JoyFund
│
├── Help and Information
│   └── [CONDITIONAL] Frequently Asked Questions
│
├── Contact
│   └── [CONDITIONAL] Contact Information
│
├── Legal and Policies
│   └── [CONDITIONAL] Privacy and Terms
│
├── Authentication
│   ├── Sign In
│   ├── Registration
│   ├── Password Recovery
│   └── Authentication Confirmation
│
└── Language Selection
```

Public content pages must remain accessible without creating an account.

The exact public informational pages must be validated against the existing product scope and approved content.

Authentication is available as an optional entry point for users who need an account or protected access.

### 5.2 Donation Experience

**Access:** Public / Guest  
**Authentication:** Not required

```text
DONATION EXPERIENCE
│
├── Donation Entry
│
├── Contribution Selection
│   ├── One-Time Contribution
│   └── Recurring Contribution
│       └── Weekly Frequency
│
├── Donor Information
│
├── Payment
│   ├── Available Payment Methods
│   │   ├── MTN Mobile Money
│   │   ├── Orange Money
│   │   └── Card
│   │       └── [CONDITIONAL] Subject to CamPay capability validation
│   │
│   ├── Payment Processing
│   ├── Payment Pending
│   ├── Payment Successful
│   └── Payment Failed / Recovery
│
└── Donation Confirmation
    ├── Donation Summary
    ├── Receipt Access
    └── [CONDITIONAL] Optional Account Creation
```

The donation experience must remain available to guest donors.

The four principal stages are:

1. Contribution selection.
2. Donor information.
3. Payment.
4. Confirmation.

Payment states are not additional mandatory stages. They represent the possible outcomes and transitions within the payment process.

The payment methods shown to users must reflect the methods actually enabled and supported by the payment provider.

Card payments and automated weekly recurring payments must not be presented as confirmed capabilities until CamPay integration and operational behavior have been validated.

Receipt access must not depend on account creation.

Optional account creation may be offered after a successful donation without interrupting or invalidating the confirmation experience.

### 5.3 Authenticated Donor Workspace

**Access:** Authenticated donor  
**Role:** `DONOR`

```text
DONOR WORKSPACE
│
├── Overview
│
├── My Donations
│   ├── Donation History
│   └── Donation Details
│
├── Recurring Contributions
│   ├── Recurring Contributions Overview
│   ├── Contribution Details
│   ├── Modify Contribution
│   ├── Cancellation
│   └── Cancellation Confirmation
│
├── Campaign Discovery
│   ├── Campaign Listing
│   └── Campaign Details
│
└── Account Settings
    ├── Profile
    ├── Language Preference
    ├── Notification Preferences
    └── Security and Account Management
```

The donor workspace provides access to personal donation information and account-related capabilities.

The public campaign discovery experience remains available within the authenticated environment.

Recurring contribution management must allow donors to understand and control their financial commitments.

Cancellation must be clearly represented and must apply to future scheduled contributions according to the confirmed product behavior.

The interface must distinguish between cancellation of future recurring contributions and refunds for transactions already executed.

The final account settings destinations must be validated against actual product and backend capabilities.

### 5.4 Frontline Workspace — Social Worker

**Access:** Authenticated and authorized user  
**Role:** `SOCIAL_WORKER`

```text
FRONTLINE WORKSPACE
│
├── Operational Overview
│
├── Assigned Work
│   ├── Assigned Records
│   └── Record Details
│
├── Beneficiary-Related Operations
│   ├── Authorized Beneficiary Records
│   └── Beneficiary Record Details
│
├── Operational Activity
│   └── [CONDITIONAL] Activity History
│
└── Account and Session
    ├── Profile
    └── Security and Session Management
```

This structure represents logical operational information domains.

It does not establish that the backend currently provides every listed screen or capability.

The final sitemap must be aligned with actual Social Worker responsibilities, assigned records, institutional boundaries, and backend authorization rules.

Beneficiary information must only be accessible to authorized personnel.

Beneficiaries are not assumed to have a direct account or dedicated user-facing application area.

### 5.5 Receptionist Workspace

**Access:** Authenticated and authorized user  
**Role:** `RECEPTIONIST`

```text
RECEPTIONIST WORKSPACE
│
├── Authorized Operational Overview
│
├── Authorized Reception Tasks
│   └── Task or Record Details
│
└── Account and Session
    ├── Profile
    └── Security and Session Management
```

The final structure must be defined from validated receptionist workflows and actual backend permissions.

This sitemap intentionally avoids assigning Social Worker or Hospital Administrator capabilities to receptionists without evidence of authorization.

### 5.6 Hospital Administration Workspace

**Access:** Authenticated and authorized user  
**Role:** `HOSPITAL_ADMIN`

```text
HOSPITAL ADMINISTRATION
│
├── Institutional Overview
│
├── Authorized Institutional Operations
│
├── Institutional Records
│   └── Record Details
│
├── [CONDITIONAL] Operational Oversight
│
└── Account and Session
    ├── Profile
    └── Security and Session Management
```

The Hospital Administrator workspace must be scoped to the institution and permissions associated with the authenticated user.

The final destinations must be validated against existing institutional workflows, backend models, and authorized administrative operations.

Institutional administration must not imply unrestricted platform-wide access.

### 5.7 Platform Administration Workspace

**Access:** Authenticated and authorized user  
**Role:** `SYSTEM_ADMIN`  
**Primary platform:** Web

```text
PLATFORM ADMINISTRATION
│
├── Platform Overview
│
├── Authorized Platform Management
│
├── Administrative Records
│
├── [CONDITIONAL] Platform Configuration
│
├── [CONDITIONAL] Audit and Oversight
│
└── Account and Session
    ├── Profile
    └── Security and Session Management
```

This workspace is intended for platform-level administration.

The exact modules and their hierarchy must be derived from the actual system administration requirements.

The sitemap does not grant the `SYSTEM_ADMIN` role automatic unrestricted access to sensitive beneficiary or institutional information.

Administrative actions must remain governed by explicit permissions and audit requirements.

## 6. Native Mobile Application Sitemap

The native mobile application is a task-oriented experience designed primarily for donors and secondarily for authenticated frontline users.

Its information architecture must be optimized for mobile interaction rather than copied from the web application.

### 6.1 Public and Guest Experience

**Access:** Public / Guest

```text
MOBILE APPLICATION
│
├── Public Experience
│   │
│   ├── Campaign Discovery
│   ├── Campaign Listing
│   ├── Campaign Details
│   ├── Donation Entry
│   │
│   ├── Guest Donation
│   │   ├── Contribution Selection
│   │   ├── Donor Information
│   │   ├── Payment
│   │   └── Confirmation
│   │
│   ├── Language Selection
│   └── Sign In / Optional Registration
│
└── Public Fallback
    └── Corresponding Web Destination
```

Public campaign access and guest donation must work without authentication.

When a campaign is opened through a deep link, the mobile application should resolve the intended campaign directly when supported.

### 6.2 Authenticated Donor Experience

**Access:** Authenticated  
**Role:** `DONOR`

```text
MOBILE DONOR EXPERIENCE
│
├── Campaign Discovery
│   ├── Campaign Listing
│   └── Campaign Details
│
├── My Donations
│   ├── Donation History
│   └── Donation Details
│
├── Recurring Contributions
│   ├── Contribution Overview
│   ├── Contribution Details
│   ├── Modify Contribution
│   └── Cancel Contribution
│
└── Account
    ├── Profile
    ├── Language Preference
    ├── Notification Preferences
    └── Security and Account Management
```

The final primary navigation destinations must be selected according to the frequency and importance of donor tasks.

Some destinations may be nested within other sections rather than exposed as permanent navigation items.

The mobile experience should make recurring contribution management understandable without introducing unnecessary navigation depth.

### 6.3 Authenticated Frontline Experience

**Access:** Authenticated and authorized  
**Role:** `SOCIAL_WORKER`

```text
MOBILE FRONTLINE EXPERIENCE
│
├── Operational Overview
│
├── Assigned Work
│   ├── Assigned Records
│   └── Record Details
│
├── Authorized Beneficiary-Related Operations
│   └── Authorized Record Details
│
└── Account and Session
    ├── Profile
    └── Security and Session Management
```

The mobile frontline environment must reflect the operational responsibilities and permissions of the authenticated user.

It must not expose the donor workspace simply because both experiences exist in the same mobile application.

The exact mobile operational destinations must be validated against the backend and frontline workflows.

### 6.4 Mobile Platform Boundaries

The initial mobile scope does not automatically include:

- A dedicated beneficiary application.
- A separate mobile system administration workspace.
- A separate mobile Hospital Administrator application.
- Every administrative capability available on the web.
- Unvalidated offline operational functionality.

These capabilities may be considered in future product decisions, but they must not be assumed as part of the initial mobile sitemap.

## 7. Shared Account and Authentication Structure

Authentication-related destinations support multiple user experiences.

Their availability depends on the current user context.

```text
ACCOUNT AND AUTHENTICATION
│
├── Public Authentication
│   ├── Sign In
│   ├── Registration
│   ├── Password Recovery
│   └── Authentication Confirmation
│
├── Authenticated Account
│   ├── Profile
│   ├── Language Preference
│   ├── Notification Preferences
│   └── Security and Account Management
│
└── Session States
    ├── Active Session
    ├── Expired Session
    ├── Logged Out
    └── Access Denied
```

This structure is shared conceptually across web and mobile.

The actual presentation and interaction patterns must follow the conventions of each platform.

Guest donors must not be forced through this authentication structure to complete a donation.

Secure access to guest recurring contribution management may use an OTP or a time-limited secure link. The exact destination and interaction model remain subject to implementation validation.

## 8. Cross-Platform Destination Relationships

The following table identifies major destinations and their expected platform availability.

| Destination                       | Web | Native Mobile                  |
| --------------------------------- | --- | ------------------------------ |
| Home / Public entry               | Yes | Yes                            |
| Campaign discovery                | Yes | Yes                            |
| Campaign details                  | Yes | Yes                            |
| Guest donation                    | Yes | Yes                            |
| Donation confirmation             | Yes | Yes                            |
| Sign in                           | Yes | Yes                            |
| Registration                      | Yes | Yes                            |
| Donor overview                    | Yes | Yes                            |
| Donation history                  | Yes | Yes                            |
| Donation details                  | Yes | Yes                            |
| Recurring contribution management | Yes | Yes                            |
| Account settings                  | Yes | Yes                            |
| Social Worker workspace           | Yes | Yes                            |
| Receptionist workspace            | Yes | Not in confirmed initial scope |
| Hospital Administrator workspace  | Yes | Not in confirmed initial scope |
| System Administrator workspace    | Yes | Not in confirmed initial scope |

This table defines the target platform distribution based on the current product direction.

It does not imply that all destinations have already been implemented or that every feature is available through both clients.

## 9. Content and Navigation Hierarchy Rules

The following rules govern how destinations are organized within the sitemap.

### 9.1 Primary Destinations

Primary destinations represent major user-facing areas.

They should be limited to sections that users access frequently or that represent distinct product objectives.

### 9.2 Secondary Destinations

Secondary destinations organize related content within a primary area.

They should provide useful structure without introducing unnecessary navigation levels.

### 9.3 Detail Destinations

Detail destinations represent specific records or objects.

Examples include:

- Campaign details.
- Donation details.
- Recurring contribution details.
- Authorized operational record details.

Detail pages should maintain a clear relationship with their parent destination.

### 9.4 Workflow Destinations

Workflow destinations represent temporary progression through a task.

Examples include:

- Contribution selection.
- Donor information.
- Payment.
- Confirmation.

Workflow steps must not automatically become permanent navigation destinations.

### 9.5 System and Recovery Destinations

Some destinations exist to communicate application states rather than represent permanent product sections.

Examples include:

- Not found.
- Access denied.
- Session expired.
- Payment pending.
- Payment failed.
- Temporarily unavailable.

These states must be included in the screen inventory even when they do not appear in the primary sitemap navigation.

## 10. Sitemap and Authorization Boundaries

The sitemap defines the intended information structure, while authorization determines which destinations and records a user may access.

The following requirements apply:

- Public destinations must not expose private data.
- Guest donation destinations must not require an authenticated account.
- Donor destinations must only expose the authenticated donor's authorized information.
- Frontline destinations must respect institutional and assignment boundaries.
- Receptionist access must follow explicitly granted permissions.
- Hospital Administrator access must remain institution-scoped.
- System Administrator access must follow platform-level authorization policies.
- Deep links must not bypass authentication or authorization.
- Beneficiary records must remain protected even when linked from authorized operational screens.

A destination may exist in the sitemap while remaining unavailable to a particular user.

The backend must enforce access independently of the sitemap, navigation visibility, or frontend routing.

## 11. Open Structural Decisions

The following decisions require additional product or engineering validation before the sitemap can be considered final.

| ID      | Decision                            | Validation required                                           |
| ------- | ----------------------------------- | ------------------------------------------------------------- |
| MAP-001 | Final public informational pages    | Confirm approved public content                               |
| MAP-002 | Donor overview content              | Validate available donor information and actions              |
| MAP-003 | Donor account settings              | Confirm supported account capabilities                        |
| MAP-004 | Guest recurring management          | Define secure access and management destinations              |
| MAP-005 | Social Worker operational hierarchy | Validate backend models and actual workflows                  |
| MAP-006 | Receptionist sitemap                | Confirm authorized receptionist responsibilities              |
| MAP-007 | Hospital Administrator sitemap      | Confirm institution-level capabilities                        |
| MAP-008 | System Administrator modules        | Confirm platform administration scope                         |
| MAP-009 | Mobile donor primary destinations   | Validate task frequency and navigation priorities             |
| MAP-010 | Mobile frontline destinations       | Validate operational mobile requirements                      |
| MAP-011 | Multi-role account navigation       | Confirm whether multiple roles are supported                  |
| MAP-012 | Receipt access                      | Confirm receipt generation and retrieval behavior             |
| MAP-013 | Payment method availability         | Validate actual CamPay capabilities                           |
| MAP-014 | Recurring payment lifecycle         | Validate weekly automated payment support                     |
| MAP-015 | Future administrative mobile access | Determine whether any administrative mobile scope is required |

Open decisions must be resolved through the established governance and decision-log process.

## 12. Relationship With Other Documents

This sitemap is part of the Information Architecture domain.

It must be read alongside:

- `application-architecture.md`
- `navigation-model.md`
- `screen-inventory.md`
- `route-structure.md`
- `content-architecture.md`

It also depends on the following product foundations:

- `product-vision.md`
- `ux-vision.md`
- `product-context.md`
- `user-personas.md`
- `user-roles-and-permissions.md`
- `platform-strategy.md`
- `localization-strategy.md`

The sitemap provides the structural basis for defining individual screens, route relationships, and navigation destinations.

## 13. Maintenance

This document must be reviewed whenever:

- A new product area is introduced.
- A user role or permission model changes.
- A major workflow is introduced or removed.
- Web and mobile responsibilities change.
- A navigation hierarchy is modified.
- A backend capability materially changes the available product structure.
- Usability testing identifies structural problems.
- A new platform or user-facing application is approved.

Changes must be reflected in the relevant navigation, screen inventory, and route documentation.

Significant changes must be recorded in the design decision log and follow the design system's versioning and governance procedures.

---

## Final Statement

The JoyFund sitemap establishes a clear structure for the platform's public, donor, frontline, institutional, and administrative experiences.

It preserves public access and guest donations as fundamental product requirements while organizing authenticated capabilities according to user responsibilities and permissions.

The web and native mobile applications share a coherent product architecture but retain distinct information structures appropriate to their respective environments.

This sitemap is the structural foundation for the screen inventory and route architecture that follow.
