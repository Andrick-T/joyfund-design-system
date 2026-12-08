# Sitemap

**Document ID:** JF-IA-003  
**Repository Path:** `02-information-architecture/sitemap.md`  
**Status:** Proposed  
**Version:** 2.0.0  
**Last Updated:** December 2026  
**Scope:** Web Application, Native Mobile Application

---

## 1. Purpose

This document defines the information architecture and hierarchical sitemap of JoyFund across its web and native mobile applications.

It establishes the organization of major product areas, user-facing destinations, authenticated workspaces, and administrative environments.

The sitemap translates the product vision, platform strategy, navigation model, and approved screen inventory into a coherent structural reference.

Its objectives are to:

- Define the major information domains of JoyFund.
- Establish the hierarchy between application areas and destinations.
- Distinguish public, guest, and authenticated experiences.
- Represent donor, frontline, and administrative environments.
- Maintain clear boundaries between web and native mobile architectures.
- Identify shared experiences and platform-specific destinations.
- Support route definition and screen-level specifications.
- Prevent unnecessary duplication and uncontrolled expansion of product navigation.

This document describes the intended product structure. It does not confirm that every destination, workflow, or capability already exists in the current implementation.

## 2. Sitemap Principles

### 2.1 User-Centered Organization

Information must be organized around user objectives and tasks rather than internal technical modules.

Users should not need to understand JoyFund's backend structure to find the information or actions they need.

### 2.2 Public Access First

Public campaigns must remain accessible without authentication.

Visitors must be able to open campaign details and complete a donation without being forced through registration or login.

### 2.3 Clear Experience Boundaries

Public, donor, frontline, institutional administration, and platform administration areas must remain logically distinct.

These boundaries must be reflected in the information architecture and supported by backend authorization.

### 2.4 Platform-Specific Structure

The web and native mobile applications share product concepts but do not require identical page hierarchies.

The web application supports deeper information structures and complex operational interfaces.

The native mobile application prioritizes frequent actions, concise navigation, and task-oriented screens.

### 2.5 Shared Experiences Across Authentication States

An experience must not be duplicated merely because it is accessible to both unauthenticated and authenticated users.

For example, public campaign discovery and campaign details are shared native mobile experiences. Authentication may change available actions or contextual information without creating separate screens.

### 2.6 Role-Aware Organization

Authenticated destinations must reflect the responsibilities and permissions of the active user.

The sitemap must not imply that every authenticated user can access every protected section.

### 2.7 Progressive Disclosure

Information and actions must be introduced at the level where they are relevant.

Workflow steps, contextual views, interface states, and temporary interactions must not automatically become independent pages or navigation destinations.

### 2.8 Expandability Without Overengineering

The architecture should support future product growth without introducing speculative sections or prematurely defining unvalidated capabilities.

## 3. Sitemap Classification and Status

The sitemap uses the following conventions.

| Notation        | Meaning                                                    |
| --------------- | ---------------------------------------------------------- |
| `[PUBLIC]`      | Accessible without authentication                          |
| `[GUEST]`       | Available to unauthenticated users within a guest workflow |
| `[AUTH]`        | Requires authentication                                    |
| `[ROLE]`        | Requires an authorized role or permission                  |
| `[WEB]`         | Web-specific experience                                    |
| `[MOBILE]`      | Native mobile experience                                   |
| `[SHARED]`      | Product experience available across platforms              |
| `[CONDITIONAL]` | Depends on product or backend validation                   |
| `[FUTURE]`      | Not part of the confirmed initial scope                    |

A destination appearing in the sitemap does not automatically imply that it must appear in primary navigation.

The sitemap distinguishes between:

- **Pages:** Independent user-facing destinations.
- **Workspaces:** Functional environments grouping related destinations.
- **Workflows:** Multi-step processes.
- **Subviews:** Contextual views within a destination.
- **Interface states:** Temporary or conditional states of a page or workflow.
- **Documents:** Independent legal or institutional content.
- **Application shells:** Shared platform structures rather than content pages.

The authoritative classification and identifier for each experience are maintained in `screen-inventory.md`.

## 4. High-Level Product Sitemap

JoyFund is structured around two client applications connected to a shared backend.

```text
JOYFUND
│
├── WEB APPLICATION
│   │
│   ├── Public Experience
│   ├── Donation Workflow
│   ├── Donor Workspace
│   ├── Frontline Workspace
│   ├── Receptionist Workspace
│   ├── Hospital Administration
│   └── Platform Administration
│
├── NATIVE MOBILE APPLICATION
│   │
│   ├── Public and Guest Experience
│   ├── Donor Experience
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
**Platform:** Web

```text
PUBLIC EXPERIENCE
│
├── Home
│
├── Campaigns
│   ├── Campaign Listing
│   └── Campaign Details
│
├── [CONDITIONAL] About JoyFund
│
├── [CONDITIONAL] Help Center
│   ├── Frequently Asked Questions
│   └── Contact Information
│
├── Legal Information
│   ├── Privacy Policy
│   └── Terms of Use
│
└── Shared Public Controls
    └── Language Selection
```

**Experience references:**

- `JF-PUB-001` — Home.
- `JF-PUB-002` — Campaign Listing.
- `JF-PUB-003` — Campaign Details.
- `JF-PUB-005` — About JoyFund.
- `JF-PUB-006` — Help Center.
- `JF-PUB-008` — Legal Information document group.

About JoyFund and Help Center remain conditional on approved content and product scope.

Contact Information is part of the Help Center and is not an independent primary destination.

Privacy Policy and Terms of Use are two distinct legal documents within the Legal Information group. They must retain independent content and access references.

Language Selection is a shared interface control, not an independent page.

Campaign Unavailable is a contextual interface state associated with campaign access. It is not a separate sitemap destination.

Public content pages must remain accessible without creating an account.

### 5.2 Donation Experience

**Access:** Public / Guest  
**Authentication:** Not required  
**Platforms:** Web and Native Mobile

```text
DONATION WORKFLOW
│
├── Contribution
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
│   │   └── Card [CONDITIONAL]
│   │
│   └── Payment States
│       ├── Processing
│       ├── Pending
│       ├── Successful
│       ├── Failed
│       └── Outcome Uncertain
│
└── Confirmation
    ├── Donation Summary
    ├── Receipt Access
    └── Optional Account Creation
```

**Experience reference:** `JF-DON-001` — Donation Workflow.

The donation experience is one shared workflow across web and native mobile. Its presentation and interaction patterns must adapt to each platform.

The four principal stages are:

1. Contribution.
2. Donor Information.
3. Payment.
4. Confirmation.

These stages are workflow steps, not independent pages in the sitemap.

Payment Processing, Pending, Successful, Failed, and Outcome Uncertain are interface states within the payment stage or its recovery handling. They must not be represented as additional workflow destinations.

The payment methods displayed to users must reflect the methods actually enabled and supported by the payment provider.

Card payments and automated weekly recurring payments must not be presented as confirmed capabilities until CamPay integration and operational behavior have been validated.

The application must distinguish between:

- A confirmed successful payment.
- A confirmed failed payment.
- A payment still being processed.
- An unresolved or uncertain transaction outcome.

Users must not be encouraged to repeat a payment while its outcome remains uncertain.

Receipt access must not depend on account creation.

Optional account creation may be offered after a successful donation without interrupting or invalidating the confirmation experience.

Guest recurring contribution management requires a secure access mechanism. Its final interaction model remains subject to validation.

### 5.3 Authenticated Donor Workspace

**Access:** Authenticated donor  
**Role:** `DONOR`  
**Platform:** Web

```text
DONOR WORKSPACE
│
├── Donor Overview
│
├── My Donations
│   └── Donation Details [SUBVIEW]
│
├── Recurring Contributions
│   ├── Contribution Details [SUBVIEW]
│   ├── Modify Contribution [CONTEXTUAL WORKFLOW]
│   └── Cancellation [CONTEXTUAL WORKFLOW]
│       └── Cancellation Confirmation [UI STATE]
│
└── Account Settings
    ├── Profile
    ├── Language Preference
    ├── Notification Preferences
    └── Security and Account Management
```

**Experience references:**

- `JF-DAC-001` — Donor Overview.
- `JF-DAC-002` — My Donations.
- `JF-DAC-004` — Recurring Contributions.
- `JF-DAC-009` — Account Settings.

The donor workspace provides access to personal donation information and account-related capabilities.

Public campaign discovery and campaign details remain shared public experiences. Authenticated donors can access them without requiring a separate donor-specific campaign destination.

The donor workspace must distinguish between:

- Personal donation information.
- Recurring financial commitments.
- Account management.
- Public campaign discovery.

Recurring contribution modification and cancellation are contextual interactions within Recurring Contributions, not independent primary pages.

Cancellation must clearly communicate that it stops future scheduled contributions according to the confirmed product behavior. It must not imply that already executed transactions are automatically refunded.

The final account settings subsections must be validated against actual product and backend capabilities.

### 5.4 Frontline Workspace — Social Worker

**Access:** Authenticated and authorized user  
**Role:** `SOCIAL_WORKER`  
**Platform:** Web

```text
FRONTLINE WORKSPACE
│
├── Frontline Overview
│
├── Assigned Work
│   └── Assigned Record Details [SUBVIEW]
│
├── Operational Record
│   ├── Authorized Beneficiary Information [SUBVIEW]
│   └── Operational Activity History [CONDITIONAL SUBVIEW]
│
└── Frontline Account
    ├── Profile
    └── Security and Session Management
```

**Experience references:**

- `JF-FRO-001` — Frontline Overview.
- `JF-FRO-002` — Assigned Work.
- `JF-FRO-003` — Operational Record.
- `JF-FRO-007` — Frontline Account.

This structure represents the intended operational organization, not confirmation that every listed capability currently exists in the backend.

Beneficiary information and activity history remain contextual sections within Operational Record. They are not independent top-level workspaces.

The final structure must be aligned with actual Social Worker responsibilities, assigned records, institutional boundaries, and backend authorization rules.

Beneficiary information must only be accessible to authorized personnel.

### 5.5 Receptionist Workspace

**Access:** Authenticated and authorized user  
**Role:** `RECEPTIONIST`  
**Platform:** Web

```text
RECEPTIONIST WORKSPACE
│
├── Receptionist Overview
│
├── Authorized Operations
│   └── Operation or Record Details [SUBVIEW]
│
└── Receptionist Account
    ├── Profile
    └── Security and Session Management
```

**Experience references:**

- `JF-REC-001` — Receptionist Overview.
- `JF-REC-002` — Authorized Operations.
- `JF-REC-004` — Receptionist Account.

The final structure must be defined from validated receptionist workflows and actual backend permissions.

Operation details remain contextual views within Authorized Operations.

This sitemap does not assign Social Worker or Hospital Administrator capabilities to receptionists without explicit authorization.

### 5.6 Hospital Administration Workspace

**Access:** Authenticated and authorized user  
**Role:** `HOSPITAL_ADMIN`  
**Platform:** Web

```text
HOSPITAL ADMINISTRATION
│
├── Institutional Overview
│
├── Institutional Operations
│   ├── Authorized Operational Records [SUBVIEW]
│   └── Record Details [SUBVIEW]
│
└── Institutional Account
    ├── Profile
    └── Security and Session Management
```

**Experience references:**

- `JF-HAD-001` — Institutional Overview.
- `JF-HAD-002` — Institutional Operations.
- `JF-HAD-005` — Institutional Account.

The Hospital Administrator workspace must be scoped to the institution and permissions associated with the authenticated user.

Institutional records and related operational details belong within Institutional Operations unless validated requirements justify a separate destination.

The sitemap does not imply unrestricted access to platform-wide information or operations.

### 5.7 Platform Administration Workspace

**Access:** Authenticated and authorized user  
**Role:** `SYSTEM_ADMIN`  
**Primary platform:** Web

```text
PLATFORM ADMINISTRATION
│
├── Platform Overview
│
├── Platform Administration
│   ├── Authorized Management Views [CONDITIONAL SUBVIEWS]
│   ├── Administrative Records [CONDITIONAL SUBVIEWS]
│   └── Platform Configuration [CONDITIONAL SUBVIEWS]
│
├── Audit and Oversight [CONDITIONAL]
│
└── Administrator Account
    ├── Profile
    └── Security and Session Management
```

**Experience references:**

- `JF-SAD-001` — Platform Overview.
- `JF-SAD-002` — Platform Administration.
- `JF-SAD-005` — Audit and Oversight.
- `JF-SAD-006` — Administrator Account.

This workspace is intended for platform-level administration.

The exact modules and their hierarchy must be derived from actual system administration requirements.

Administrative records and configuration are not assumed to be independent pages. They may be contextual views within Platform Administration if the corresponding capabilities are validated.

Audit and Oversight remains conditional until its scope and supporting backend capabilities are confirmed.

The `SYSTEM_ADMIN` role must not automatically imply unrestricted access to sensitive beneficiary or institutional information.

Privileged access must remain subject to explicit authorization policies and appropriate audit requirements.

## 6. Native Mobile Application Sitemap

The native mobile application is a task-oriented experience designed primarily for donors and secondarily for authenticated frontline users.

Its information architecture must be optimized for mobile interaction rather than copied from the web application.

### 6.1 Public and Guest Experience

**Access:** Public / Guest  
**Platform:** Native Mobile

```text
MOBILE APPLICATION SHELL
│
├── Campaign Discovery
│   ├── Campaign Listing
│   └── Campaign Details
│
├── Guest Donation Workflow
│   ├── Contribution
│   ├── Donor Information
│   ├── Payment
│   └── Confirmation
│
├── Language Selection [CONTROL / CONTEXTUAL MODAL]
│
└── Authentication Entry
    ├── Sign In
    └── Registration
```

**Experience references:**

- `JF-MOB-001` — Mobile Application Shell.
- `JF-MOB-002` — Campaign Discovery.
- `JF-MOB-003` — Campaign Details.
- `JF-DON-001` — Guest Donation Workflow.

Campaign Listing is included within Campaign Discovery.

Campaign Details is a contextual destination reached from discovery or through a direct campaign link.

Sign In and Registration reuse the shared authentication experiences with native mobile layouts. They do not require separate mobile authentication identities.

Payment states remain part of `JF-DON-001`.

Language Selection is a shared control or contextual interaction, not an independent page.

The mobile application shell is not an independent content page.

Public campaign discovery and guest donation must remain accessible without mandatory registration.

### 6.2 Authenticated Donor Experience

**Access:** Authenticated donor  
**Role:** `DONOR`  
**Platform:** Native Mobile

```text
MOBILE DONOR EXPERIENCE
│
├── Donor Home
│
├── Campaign Discovery [SHARED WITH PUBLIC EXPERIENCE]
│   └── Campaign Details [SHARED WITH PUBLIC EXPERIENCE]
│
├── My Donations
│   └── Donation Details [SUBVIEW]
│
├── Recurring Contributions
│   ├── Contribution Details [SUBVIEW]
│   ├── Modify Contribution [CONTEXTUAL WORKFLOW]
│   └── Cancel Contribution [CONTEXTUAL WORKFLOW]
│
└── Account Settings
    ├── Profile
    ├── Language Preference
    ├── Notification Preferences
    └── Security and Account Management
```

**Experience references:**

- `JF-MDO-001` — Donor Home.
- `JF-MOB-002` — Campaign Discovery.
- `JF-MOB-003` — Campaign Details.
- `JF-MDO-004` — My Donations.
- `JF-MDO-006` — Recurring Contributions.
- `JF-MDO-010` — Account Settings.

Campaign Discovery and Campaign Details are the same native experiences used by unauthenticated visitors.

Authentication changes the available actions and contextual capabilities where appropriate. It does not create a second set of campaign pages.

`JF-MDO-002` and `JF-MDO-003` are therefore consolidated into `JF-MOB-002` and `JF-MOB-003`. Their former identifiers must remain traceable in the retired and consolidated identifier register of `screen-inventory.md`.

The final primary navigation destinations must be selected according to the frequency and importance of donor tasks.

Modification and cancellation of recurring contributions remain contextual workflows, not independent primary destinations.

### 6.3 Authenticated Frontline Experience

**Access:** Authenticated and authorized  
**Role:** `SOCIAL_WORKER`  
**Platform:** Native Mobile

```text
MOBILE FRONTLINE EXPERIENCE
│
├── Frontline Home
│
├── Assigned Work
│   └── Assigned Record Details [SUBVIEW]
│
├── Operational Record
│   ├── Authorized Beneficiary Information [SUBVIEW]
│   └── Operational Activity History [CONDITIONAL SUBVIEW]
│
└── Frontline Account
    ├── Profile
    └── Security and Session Management
```

**Experience references:**

- `JF-MFR-001` — Frontline Home.
- `JF-MFR-002` — Assigned Work.
- `JF-MFR-003` — Operational Record.
- `JF-MFR-006` — Frontline Account.

The mobile frontline environment must reflect the operational responsibilities and permissions of the authenticated user.

Beneficiary information and operational history remain contextual sections within Operational Record.

The native application must not expose operational capabilities merely because equivalent functionality exists on the web.

The exact mobile destinations and workflows must be validated against backend capabilities and frontline requirements.

### 6.4 Mobile Platform Boundaries

The initial mobile scope does not automatically include:

- A dedicated beneficiary application.
- A separate mobile system administration workspace.
- A separate mobile Hospital Administrator application.
- A dedicated Receptionist mobile workspace.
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
│   └── Password Reset
│
├── Authenticated Account
│   ├── Profile
│   ├── Language Preference
│   ├── Notification Preferences
│   └── Security and Account Management
│
├── Optional Post-Donation Account Creation
│
└── Session and Authentication States
    ├── Authentication Confirmation
    ├── Session Expired
    ├── Logged Out
    └── Access Denied
```

**Shared authentication references:**

- `JF-AUT-001` — Sign In.
- `JF-AUT-002` — Registration.
- `JF-AUT-003` — Password Recovery.
- `JF-AUT-004` — Password Reset.
- `JF-AUT-007` — Optional Account Creation After Donation.
- `JF-AUT-008` — Guest Contribution Access.

Authentication Confirmation is a contextual authentication state, not an independent destination.

Session Expired is represented by the shared system state `JF-SYS-008`.

Guest donors must not be forced through the authentication structure to complete a donation.

Secure access to guest recurring contribution management may use an OTP or a time-limited secure link. The exact destination and interaction model remain subject to implementation validation.

## 8. Shared System and Interface States

System and interface states are transversal to the sitemap.

They may appear within public pages, authenticated workspaces, workflows, or contextual interactions.

They must not be treated as independent product destinations unless a validated requirement establishes otherwise.

The shared state registry is maintained in `screen-inventory.md`.

Relevant examples include:

- Loading.
- Empty State.
- General Error.
- Network Unavailable.
- Not Found.
- Access Denied.
- Temporarily Unavailable.
- Session Expired.
- Unsaved Changes.
- Operation Successful.
- Operation Failed.
- Permission Changed.

Campaign Unavailable is a contextual state associated with campaign access.

Payment Processing, Pending, Successful, Failed, and Outcome Uncertain are states of the donation workflow.

The presentation of each state must preserve the context of the page or workflow in which it occurs.

## 9. Cross-Platform Destination Relationships

The following table identifies the expected platform availability of major experiences.

| Experience                        | Web | Native Mobile                            |
| --------------------------------- | --- | ---------------------------------------- |
| Public home                       | Yes | Application entry                        |
| Campaign discovery                | Yes | Yes — shared public and donor experience |
| Campaign details                  | Yes | Yes — shared public and donor experience |
| Guest donation workflow           | Yes | Yes                                      |
| Donation confirmation             | Yes | Yes                                      |
| Sign In                           | Yes | Yes — native layout                      |
| Registration                      | Yes | Yes — native layout                      |
| Donor overview / home             | Yes | Yes                                      |
| Donation history                  | Yes | Yes                                      |
| Donation details                  | Yes | Yes                                      |
| Recurring contribution management | Yes | Yes                                      |
| Account settings                  | Yes | Yes                                      |
| Social Worker workspace           | Yes | Yes                                      |
| Receptionist workspace            | Yes | Not in confirmed initial scope           |
| Hospital Administrator workspace  | Yes | Not in confirmed initial scope           |
| System Administrator workspace    | Yes | Not in confirmed initial scope           |

This table defines the target platform distribution based on the current product direction.

Shared experiences do not necessarily have identical layouts or interactions across platforms.

The same experience may use different presentation patterns while preserving its functional identity and identifier.

The table does not imply that every destination has already been implemented or that every feature is available through both clients.

## 10. Content and Navigation Hierarchy Rules

### 10.1 Primary Destinations

Primary destinations represent major user-facing areas.

They should be limited to sections that users access frequently or that represent distinct product objectives.

### 10.2 Secondary Destinations

Secondary destinations organize related content within a primary area.

They should provide useful structure without introducing unnecessary navigation levels.

### 10.3 Detail Views

Detail views represent specific records or objects.

Examples include:

- Campaign details.
- Donation details.
- Recurring contribution details.
- Authorized operational record details.

A detail view must maintain a clear relationship with its parent destination.

It does not automatically require a separate primary navigation item.

### 10.4 Workflow Steps

Workflow steps represent temporary progression through a task.

Examples include:

- Contribution.
- Donor Information.
- Payment.
- Confirmation.

Workflow steps must not automatically become permanent navigation destinations.

### 10.5 Contextual Interactions

Actions such as modifying or cancelling a recurring contribution belong within the relevant parent experience.

They may use dedicated forms, dialogs, drawers, or contextual views according to the interaction requirements.

Their existence does not automatically justify independent sitemap entries.

### 10.6 Documents

Legal documents must remain independently accessible and identifiable even when grouped under one parent information area.

Privacy Policy and Terms of Use must not be merged into a single document merely because they share a navigation group.

### 10.7 System and Recovery States

States such as Not Found, Access Denied, Session Expired, Payment Pending, and Payment Outcome Uncertain must be represented in the screen inventory and relevant workflow specifications.

They do not belong in permanent application navigation.

## 11. Sitemap and Authorization Boundaries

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
- Search, navigation suggestions, and contextual links must respect access boundaries.

A destination may exist in the sitemap while remaining unavailable to a particular user.

The backend must enforce access independently of the sitemap, navigation visibility, or frontend routing.

## 12. Open Structural Decisions

The following decisions require additional product or engineering validation before the sitemap can be considered final.

| ID      | Decision                            | Validation Required                                           |
| ------- | ----------------------------------- | ------------------------------------------------------------- |
| MAP-001 | Public informational pages          | Confirm approved About and Help Center content                |
| MAP-002 | Donor overview content              | Validate available donor information and actions              |
| MAP-003 | Donor account settings              | Confirm supported account capabilities                        |
| MAP-004 | Guest recurring management          | Define secure access and management behavior                  |
| MAP-005 | Social Worker operational hierarchy | Validate backend models and actual workflows                  |
| MAP-006 | Receptionist sitemap                | Confirm authorized receptionist responsibilities              |
| MAP-007 | Hospital Administrator sitemap      | Confirm institution-level capabilities                        |
| MAP-008 | System Administrator modules        | Confirm platform administration scope                         |
| MAP-009 | Mobile donor primary destinations   | Validate task frequency and navigation priorities             |
| MAP-010 | Mobile frontline destinations       | Validate operational mobile requirements                      |
| MAP-011 | Multiple-role account navigation    | Confirm whether multiple roles are supported                  |
| MAP-012 | Receipt access                      | Confirm receipt generation and retrieval behavior             |
| MAP-013 | Payment method availability         | Validate actual CamPay capabilities                           |
| MAP-014 | Recurring payment lifecycle         | Validate weekly automated payment support                     |
| MAP-015 | Future administrative mobile access | Determine whether any administrative mobile scope is required |

These items are validation points, not confirmed product capabilities.

They must be resolved through the established governance and decision-log process.

## 13. Relationship With Other Documents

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

The sitemap provides the structural basis for defining individual experiences, route relationships, and navigation destinations.

`screen-inventory.md` remains the authoritative source for experience identifiers, classifications, and status.

`navigation-model.md` defines how users move between the destinations represented here.

## 14. Maintenance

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

The JoyFund sitemap establishes a coherent structure for the platform's public, donor, frontline, institutional, and administrative experiences.

It preserves public access and guest donations as fundamental product requirements while organizing authenticated capabilities according to user responsibilities and permissions.

The web and native mobile applications share a coherent product architecture while retaining distinct information structures appropriate to their respective environments.

Shared experiences remain shared across authentication states when their functional identity is the same. This avoids unnecessary duplication while allowing each platform and user context to present the appropriate actions and interactions.

The sitemap is the structural foundation for screen specifications, navigation behavior, and route architecture.
