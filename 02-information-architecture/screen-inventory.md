# Screen and Experience Inventory

**Document ID:** JF-IA-004  
**Repository Path:** `02-information-architecture/screen-inventory.md`  
**Status:** Proposed  
**Version:** 2.0.0  
**Last Updated:** December 2026  
**Scope:** Web Application, Native Mobile Application

---

## 1. Purpose

This document defines the functional experience inventory for JoyFund across its web and native mobile applications.

It translates the approved sitemap, navigation model, product requirements, and UX decisions into a structured reference for the experiences that need to be designed and validated.

Its primary purpose is to distinguish actual user-facing destinations from the smaller interactions and interface elements that support them.

The inventory establishes:

- The major user-facing experiences across platforms.
- Their functional purpose and intended audience.
- Their classification as pages, workspaces, workflows, or other interface elements.
- Their relationship with other experiences.
- Their authentication and authorization requirements.
- Their validation status.
- Their relationship with detailed screen specifications.
- The lifecycle of existing identifiers.

This document is a functional design reference. It is not a direct representation of frontend routes, React components, backend modules, or implementation tasks.

## 2. Scope

This inventory covers:

1. Public web experience.
2. Guest donation workflow.
3. Authenticated donor workspace.
4. Social Worker workspace.
5. Receptionist workspace.
6. Hospital Administrator workspace.
7. System Administrator workspace.
8. Public and guest native mobile experience.
9. Authenticated donor mobile experience.
10. Authenticated frontline mobile experience.
11. Shared authentication workflows.
12. Shared interface states and recovery patterns.

It does not define:

- Final visual designs.
- Exact route paths or URL structures.
- Detailed component specifications.
- Backend API contracts.
- Database schemas.
- Complete role and permission definitions.
- Final content for institutional or legal pages.
- Pixel-level responsive behavior.
- Implementation progress or release commitments.

These concerns are addressed in their respective documentation areas.

## 3. Experience Classification

Not every functional element requires an independent screen or navigation destination.

The following classification must be used when documenting JoyFund experiences.

| Classification | Meaning                                                               | Typical examples                                   |
| -------------- | --------------------------------------------------------------------- | -------------------------------------------------- |
| `APP_SHELL`    | Structural application environment that hosts navigation and content  | Web application shell, native mobile shell         |
| `PAGE`         | Independent user-facing destination with its own navigational context | Campaign Listing, Donor Overview                   |
| `WORKSPACE`    | Functional environment grouping related destinations and activities   | Donor Workspace, Frontline Workspace               |
| `SUBVIEW`      | Contextual view within a page or workspace                            | Donation Details, Beneficiary Information          |
| `WORKFLOW`     | Multi-step or coordinated sequence of actions                         | Donation, Password Recovery                        |
| `MODAL`        | Temporary interaction presented above the current context             | Cancellation confirmation, account creation prompt |
| `DRAWER`       | Contextual panel used for secondary information or actions            | Filters, contextual record details                 |
| `COMPONENT`    | Reusable interface element or control                                 | Language selector, role switcher                   |
| `UI_STATE`     | A state that changes how an existing experience is presented          | Loading, Payment Pending, Access Denied            |
| `DOCUMENT`     | Standalone informational or legal content                             | Privacy Policy, Terms of Use                       |

### 3.1 Classification Rules

1. A functional destination should not become a separate page merely because it has a unique title or content section.
2. A workflow step does not automatically require its own route or independent page.
3. A modal, drawer, confirmation, or form state must not be counted as an independent destination unless its complexity and user context justify it.
4. A workspace groups related experiences; it does not necessarily correspond to a single screen.
5. A web page and a native mobile page may represent the same product capability while requiring different layouts and navigation.
6. Shared product functionality must not be duplicated as independent backend capabilities for each platform.
7. Classification describes the intended UX structure, not a mandatory technical implementation.

A contextual view may be implemented as a route on one platform and as an embedded view, modal, or native navigation destination on another when justified by the platform's conventions.

## 4. Inventory Status Definitions

The following statuses describe product and design maturity.

| Status                | Meaning                                                                         |
| --------------------- | ------------------------------------------------------------------------------- |
| Confirmed requirement | The underlying product requirement has been explicitly established              |
| Proposed              | The experience is part of the intended structure but requires formal validation |
| Requires validation   | Its existence, scope, or behavior depends on product or technical verification  |
| Conditional           | It is required only if a related capability or content scope is approved        |
| Future                | It is not included in the confirmed initial scope                               |

These statuses do not represent software implementation progress.

A confirmed requirement may still be unimplemented.

A proposed or conditional experience must not be treated as proof that a corresponding backend capability exists.

## 5. Identifier Governance

### 5.1 Identifier Convention

Stable identifiers follow this structure:

`JF-[AREA]-[NUMBER]`

Existing area codes are retained:

| Code | Area                               |
| ---- | ---------------------------------- |
| PUB  | Public experience                  |
| DON  | Donation experience                |
| DAC  | Donor account                      |
| FRO  | Frontline experience               |
| REC  | Receptionist experience            |
| HAD  | Hospital administration            |
| SAD  | System administration              |
| MOB  | Mobile public and guest experience |
| MDO  | Mobile donor experience            |
| MFR  | Mobile frontline experience        |
| AUT  | Authentication                     |
| SYS  | Shared system states               |

### 5.2 Identifier Rules

- Existing identifiers are retained when their associated functional experience remains meaningful.
- Identifiers are not assigned automatically to every subview, modal, drawer, workflow step, or UI state.
- When an existing entry is consolidated into another experience, its former identifier is marked as `Retired / Consolidated`.
- Retired identifiers must never be reassigned to unrelated experiences.
- New identifiers are introduced only when a genuine functional experience requires independent identification.
- Detailed screen specifications must reference an active identifier from this inventory.

### 5.3 Relationship With Existing Specifications

The existing specifications for the following experiences remain valid:

- `JF-PUB-002` — Campaign Listing.
- `JF-PUB-003` — Campaign Details.

Their consolidation or identifier changes are not part of this revision.

## 6. Web Application Experience Inventory

The web application is JoyFund's content-rich, multipage experience.

It supports public discovery, guest donations, donor account management, frontline operations, institutional administration, and platform administration.

### 6.1 Public Experience

**Access:** Public  
**Authentication:** Not required  
**Platform:** Web

| ID         | Experience        | Classification | Purpose                                                                                                | Status                |
| ---------- | ----------------- | -------------- | ------------------------------------------------------------------------------------------------------ | --------------------- |
| JF-PUB-001 | Home              | PAGE           | Introduce JoyFund and provide access to public campaigns and relevant information                      | Proposed              |
| JF-PUB-002 | Campaign Listing  | PAGE           | Allow visitors to discover and browse public campaigns                                                 | Confirmed requirement |
| JF-PUB-003 | Campaign Details  | PAGE           | Present campaign information, progress, context, and donation entry points                             | Confirmed requirement |
| JF-PUB-005 | About JoyFund     | PAGE           | Present approved institutional and organizational information                                          | Conditional           |
| JF-PUB-006 | Help Center       | PAGE           | Provide FAQs, assistance information, and available contact channels                                   | Conditional           |
| JF-PUB-008 | Legal Information | DOCUMENT       | Provide a shared inventory reference for two distinct legal documents: Privacy Policy and Terms of Use | Requires validation   |

`JF-PUB-008` is a shared inventory reference for the legal information area. It does not represent a single combined legal document.

Privacy Policy and Terms of Use remain two independent documents, with distinct content and access references. Both must be accessible through the public footer.

**Additional public interactions:**

| Element              | Classification            | Behavior                                                                                     |
| -------------------- | ------------------------- | -------------------------------------------------------------------------------------------- |
| Campaign Unavailable | UI_STATE                  | Explain why a campaign cannot currently be accessed and provide an appropriate recovery path |
| Language Selection   | COMPONENT / MODAL         | Allow users to switch between French and English                                             |
| Contact Information  | SUBVIEW / CONTENT SECTION | Present approved contact channels within the Help Center                                     |

**Navigation requirements:**

- Campaign discovery and campaign details remain publicly accessible.
- Campaign URLs must work independently of authentication.
- Public visitors must be able to initiate donations without creating an account.
- About JoyFund, Help Center, Privacy Policy, and Terms of Use must remain accessible through the footer.
- Institutional and legal destinations must not unnecessarily expand primary navigation.
- Language selection must remain accessible throughout the public experience.
- The public navigation must prioritize campaign discovery and donation access.

**Institutional content organization:**

The approved structure is hybrid:

- About JoyFund is a standalone institutional page, subject to approved content.
- Help Center is a standalone assistance destination.
- Contact information belongs within the Help Center rather than requiring an independent top-level page.
- Privacy Policy and Terms of Use are distinct legal documents accessible from the footer.

The existence of these destinations does not imply that their final content or official contact channels have already been approved.

### 6.2 Guest Donation Experience

**ID:** `JF-DON-001`  
**Classification:** WORKFLOW  
**Access:** Public / Guest  
**Authentication:** Not required  
**Platform:** Web and Native Mobile

The donation journey is one functional experience with four principal stages.

| Stage                | Functional purpose                                               | Classification |
| -------------------- | ---------------------------------------------------------------- | -------------- |
| 1. Contribution      | Select donation type and amount                                  | WORKFLOW STEP  |
| 2. Donor Information | Collect the minimum required donor information                   | WORKFLOW STEP  |
| 3. Payment           | Present available payment methods and process the transaction    | WORKFLOW STEP  |
| 4. Confirmation      | Present the donation result, summary, and available next actions | WORKFLOW STEP  |

**Workflow requirements:**

- One-time and recurring contributions must be supported in the intended product scope.
- Weekly frequency is the intended recurring contribution frequency.
- The amount and frequency must be clearly communicated before payment confirmation.
- Donors must understand the financial commitment associated with recurring contributions.
- Donor information collection must remain limited to legitimate requirements.
- Payment methods must be displayed dynamically according to actual provider support and configuration.
- Users must be able to navigate backward where safe without unnecessarily losing valid input.
- Account creation must remain optional.
- The receipt must not depend on the donor creating an account.

**Payment states**

The following states belong to the payment stage and are not additional mandatory workflow steps.

| State                     | Classification | Purpose                                                         |
| ------------------------- | -------------- | --------------------------------------------------------------- |
| Payment Processing        | UI_STATE       | Communicate that a payment operation is in progress             |
| Payment Pending           | UI_STATE       | Communicate that the provider has not yet confirmed the outcome |
| Payment Success           | UI_STATE       | Confirm a successful payment                                    |
| Payment Failure           | UI_STATE       | Explain a confirmed failure and provide safe recovery options   |
| Payment Outcome Uncertain | UI_STATE       | Explain that the transaction outcome cannot yet be determined   |

An uncertain or pending transaction must not trigger an unsafe request to pay again.

**Confirmation elements**

- Donation summary.
- Receipt access, subject to validated delivery and retrieval capabilities.
- Optional account creation after successful donation.

These elements belong to the confirmation experience. They are not independent top-level destinations.

**Payment provider considerations**

CamPay is the intended payment provider.

MTN Mobile Money, Orange Money, and card payments are target methods, subject to actual provider support and configuration.

Automated weekly recurring payments and card payment capabilities must be validated before they are presented as operational guarantees.

### 6.3 Authenticated Donor Workspace

**Workspace:** Donor Workspace  
**Authentication:** Required  
**Role:** `DONOR`  
**Platform:** Web

The donor workspace is organized around four principal destinations.

| ID         | Experience              | Classification | Included views and interactions                                   | Status                |
| ---------- | ----------------------- | -------------- | ----------------------------------------------------------------- | --------------------- |
| JF-DAC-001 | Donor Overview          | PAGE           | Summary of giving activity and relevant entry points              | Proposed              |
| JF-DAC-002 | My Donations            | PAGE           | Donation history and individual donation details                  | Confirmed requirement |
| JF-DAC-004 | Recurring Contributions | PAGE           | Recurring contribution list and individual contribution details   | Confirmed requirement |
| JF-DAC-009 | Account Settings        | PAGE           | Profile, language, notification preferences, and account security | Requires validation   |

**My Donations**

Donation Details is a contextual subview of My Donations.

It must present authoritative information about the selected donation without requiring an independent primary navigation destination.

**Recurring Contributions**

The experience includes:

- Recurring contribution overview.
- Individual contribution details.
- Modification of an eligible commitment.
- Cancellation of future scheduled contributions.
- Cancellation outcome confirmation.

Modification and cancellation are contextual workflows.

They may use a modal, drawer, dedicated form view, or another suitable interaction depending on complexity and platform conventions.

Cancellation must communicate its effective scope clearly.

It applies immediately to future scheduled contributions according to the confirmed product requirement. It does not automatically refund a transaction that has already been executed.

**Account Settings**

Account Settings groups the following subsections:

- Profile.
- Language preference.
- Notification preferences.
- Account security.

The existence and scope of profile, notification, and security controls remain subject to validation against available capabilities.

### 6.4 Social Worker Workspace

**Workspace:** Frontline Workspace  
**Authentication:** Required  
**Role:** `SOCIAL_WORKER`  
**Platform:** Web

The Social Worker experience is centered on assigned operational work.

It does not introduce an independent Beneficiaries workspace.

| ID         | Experience         | Classification | Included views                                                                                    | Status              |
| ---------- | ------------------ | -------------- | ------------------------------------------------------------------------------------------------- | ------------------- |
| JF-FRO-001 | Frontline Overview | PAGE           | Summary of authorized work and relevant attention items                                           | Proposed            |
| JF-FRO-002 | Assigned Work      | PAGE           | List of operational records assigned to the user                                                  | Requires validation |
| JF-FRO-003 | Operational Record | PAGE           | Authorized operational record information, beneficiary information, and relevant activity history | Requires validation |
| JF-FRO-007 | Frontline Account  | PAGE           | Profile and session/security settings                                                             | Requires validation |

**Operational Record**

The record experience may contain contextual sections or subviews for:

- Operational information.
- Authorized beneficiary information.
- Relevant activity history.

These sections do not automatically require separate destinations.

**Privacy and authorization requirements:**

- Information must be limited to the user's actual permissions.
- Institutional and assignment boundaries must be enforced.
- Only information necessary for the authorized task should be displayed.
- Sensitive information must not appear in unauthorized previews or notifications.
- Access must be validated by the backend.
- The client-side role selection or navigation structure must never be treated as an authorization mechanism.

The exact operational scope must be reconciled with actual backend models, APIs, and permission rules.

### 6.5 Receptionist Workspace

**Authentication:** Required  
**Role:** `RECEPTIONIST`  
**Platform:** Web

The Receptionist workspace is organized around three experiences.

| ID         | Experience            | Classification | Included views                                            | Status              |
| ---------- | --------------------- | -------------- | --------------------------------------------------------- | ------------------- |
| JF-REC-001 | Receptionist Overview | PAGE           | Summary of authorized operational activity                | Requires validation |
| JF-REC-002 | Authorized Operations | PAGE           | Authorized operational list and contextual record details | Requires validation |
| JF-REC-004 | Receptionist Account  | PAGE           | Profile and session/security settings                     | Proposed            |

The Authorized Operations experience must reflect the receptionist's actual responsibilities.

It must not imply access to complete beneficiary records, sensitive information, or Social Worker capabilities unless explicitly authorized.

### 6.6 Hospital Administrator Workspace

**Authentication:** Required  
**Role:** `HOSPITAL_ADMIN`  
**Platform:** Web

The Hospital Administrator workspace is organized around three experiences.

| ID         | Experience               | Classification | Included views                                               | Status              |
| ---------- | ------------------------ | -------------- | ------------------------------------------------------------ | ------------------- |
| JF-HAD-001 | Institutional Overview   | PAGE           | Summary of authorized institutional information              | Proposed            |
| JF-HAD-002 | Institutional Operations | PAGE           | Institutional operational list and contextual record details | Requires validation |
| JF-HAD-005 | Institutional Account    | PAGE           | Administrator profile and session/security settings          | Conditional         |

**Access requirements:**

- The administrator's visibility must remain limited to the authorized institution.
- Access to individual records must follow the user's permissions.
- Institutional administration must not imply global platform access.
- Sensitive operations must follow least-privilege and auditability requirements.

The actual operational and administrative capabilities must be validated before detailed specifications are approved.

### 6.7 System Administrator Workspace

**Authentication:** Required  
**Role:** `SYSTEM_ADMIN`  
**Platform:** Web

The System Administrator experience remains provisional because its full scope has not been confirmed.

| ID         | Experience              | Classification    | Included views                                                                                         | Status              |
| ---------- | ----------------------- | ----------------- | ------------------------------------------------------------------------------------------------------ | ------------------- |
| JF-SAD-001 | Platform Overview       | PAGE              | Overview of authorized platform-level information                                                      | Requires validation |
| JF-SAD-002 | Platform Administration | PAGE              | Validated platform management capabilities, including eligible configuration or administrative records | Requires validation |
| JF-SAD-005 | Audit and Oversight     | PAGE, conditional | Authorized audit and oversight information                                                             | Requires validation |
| JF-SAD-006 | Administrator Account   | PAGE              | Profile and session/security settings                                                                  | Proposed            |

`Platform Configuration` and `Administrative Records` are not independent destinations by default.

They may become contextual sections or subviews of Platform Administration if their capabilities are confirmed.

Audit and Oversight remains conditional on the existence of approved audit capabilities and explicit access requirements.

This inventory does not establish a complete platform administration module.

## 7. Native Mobile Experience Inventory

The native mobile application shares JoyFund's backend and business rules with the web application.

Its navigation and presentation must be adapted to native interaction conventions.

The primary mobile audience is Donors, followed by Frontline personnel.

### 7.1 Public and Guest Mobile Experience

**Authentication:** Not required for public discovery and guest donation  
**Platform:** Native Mobile

| ID         | Experience               | Classification | Purpose                                                     | Status                |
| ---------- | ------------------------ | -------------- | ----------------------------------------------------------- | --------------------- |
| JF-MOB-001 | Mobile Application Shell | APP_SHELL      | Provide the public mobile environment and navigation        | Proposed              |
| JF-MOB-002 | Campaign Discovery       | PAGE           | Browse and discover public campaigns                        | Confirmed requirement |
| JF-MOB-003 | Campaign Details         | PAGE           | Present campaign information and donation entry points      | Confirmed requirement |
| JF-DON-001 | Guest Donation Workflow  | WORKFLOW       | Complete a guest donation through the four principal stages | Confirmed requirement |

**Shared native interactions:**

- Language Selection is a native control or contextual modal.
- Sign In and Registration use the shared authentication experiences with native layouts.
- Payment states remain part of the donation workflow.
- Optional account creation remains separate from the mandatory donation journey.

The application shell is not an independent content page.

Public campaign discovery and guest donation must remain accessible without mandatory registration.

### 7.2 Authenticated Donor Mobile Experience

**Authentication:** Required  
**Role:** `DONOR`  
**Platform:** Native Mobile

| ID         | Experience              | Classification | Included views and interactions                           | Status                |
| ---------- | ----------------------- | -------------- | --------------------------------------------------------- | --------------------- |
| JF-MDO-001 | Donor Home              | PAGE           | Action-oriented donor overview and primary entry points   | Proposed              |
| JF-MDO-004 | My Donations            | PAGE           | Donation history and individual donation details          | Confirmed requirement |
| JF-MDO-006 | Recurring Contributions | PAGE           | Recurring contribution overview and details               | Confirmed requirement |
| JF-MDO-010 | Account Settings        | PAGE           | Profile, language, notification preferences, and security | Proposed              |

**Shared campaign experiences**

Authenticated donors use the same native Campaign Discovery and Campaign Details experiences defined in the Public and Guest Mobile Experience inventory:

- `JF-MOB-002` — Campaign Discovery.
- `JF-MOB-003` — Campaign Details.

Authentication may enable additional actions and contextual information, but it does not create separate donor-specific campaign destinations.

The former identifiers `JF-MDO-002` and `JF-MDO-003` are retired and consolidated into the corresponding public mobile experiences. Their mapping is maintained in Section 10.9.

**Recurring contribution interactions**

Modification, cancellation, and cancellation confirmation are contextual workflows or states.

They do not automatically require separate top-level screens.

**Account Settings**

The mobile settings experience contains the same functional subsections as the web experience, presented using native navigation and interaction patterns.

**Navigation requirements:**

- The bottom navigation must contain only the most relevant recurring destinations.
- Not every page or subview must appear in primary mobile navigation.
- Campaign discovery and details remain accessible without authentication.
- Mobile navigation must prioritize frequent donor tasks.
- The mobile experience must not introduce different business rules from the web application.

### 7.3 Authenticated Frontline Mobile Experience

**Authentication:** Required  
**Role:** `SOCIAL_WORKER`  
**Platform:** Native Mobile

| ID         | Experience         | Classification | Included views                                             | Status              |
| ---------- | ------------------ | -------------- | ---------------------------------------------------------- | ------------------- |
| JF-MFR-001 | Frontline Home     | PAGE           | Summary of operational work and relevant attention items   | Proposed            |
| JF-MFR-002 | Assigned Work      | PAGE           | List of authorized assigned records                        | Requires validation |
| JF-MFR-003 | Operational Record | PAGE           | Operational details and authorized beneficiary information | Requires validation |
| JF-MFR-006 | Frontline Account  | PAGE           | Profile and session/security settings                      | Proposed            |

Beneficiary information and activity history remain contextual sections within Operational Record.

The mobile experience must prioritize:

- Quick access to assigned work.
- Readable information in field conditions.
- Clear record context.
- Privacy and protection of sensitive information.
- Appropriate handling of network interruptions.
- Backend-enforced authorization.

The native application must not expose operational capabilities merely because equivalent functionality exists on the web.

## 8. Shared Authentication Workflows

Authentication is a shared product capability across web and native mobile.

The business logic and authorization rules must remain consistent, while presentation may follow platform-specific conventions.

| ID         | Experience or interaction                | Classification    | Purpose                                                  | Status                |
| ---------- | ---------------------------------------- | ----------------- | -------------------------------------------------------- | --------------------- |
| JF-AUT-001 | Sign In                                  | WORKFLOW / PAGE   | Authenticate an existing account                         | Proposed              |
| JF-AUT-002 | Registration                             | WORKFLOW / PAGE   | Create an account where registration is supported        | Proposed              |
| JF-AUT-003 | Password Recovery                        | WORKFLOW          | Initiate an approved account recovery process            | Requires validation   |
| JF-AUT-004 | Password Reset                           | WORKFLOW STEP     | Complete an approved password recovery process           | Requires validation   |
| JF-AUT-007 | Optional Account Creation After Donation | OPTIONAL WORKFLOW | Offer account creation after a completed guest donation  | Confirmed requirement |
| JF-AUT-008 | Guest Contribution Access                | WORKFLOW          | Initiate secure access to a guest recurring contribution | Requires validation   |

**Contextual authentication states:**

- Authentication confirmation.
- Invalid credentials.
- Recovery request submitted.
- Password reset completed.
- Session expired.

These are states or steps within authentication and shared system behavior. They are not automatically independent navigation destinations.

### 8.1 Guest Recurring Contribution Management

Guest donors must have a secure way to access and manage eligible recurring contributions without necessarily creating an account.

The access experience may involve:

- OTP verification.
- A time-limited secure management link.
- Another approved secure verification mechanism.

The exact mechanism must be validated before implementation.

Guest verification and guest contribution management are workflow steps or contextual experiences, not independent top-level pages.

The implementation must protect against unauthorized access to recurring contribution details and modification actions.

## 9. Shared System and Interface State Registry

System states are reusable interface conditions.

They may appear as:

- Inline content.
- A page-level presentation.
- A modal or dialog.
- A contextual message.
- A component state.
- A workflow transition.

They are not independent navigation destinations by default.

| ID         | State                   | Purpose                                                            | Applicable areas       | Status                |
| ---------- | ----------------------- | ------------------------------------------------------------------ | ---------------------- | --------------------- |
| JF-SYS-001 | Loading                 | Communicate that content or an operation is loading                | All                    | Confirmed requirement |
| JF-SYS-002 | Empty State             | Explain that no relevant content or records are available          | Applicable areas       | Confirmed requirement |
| JF-SYS-003 | General Error           | Communicate an unexpected application error                        | All                    | Confirmed requirement |
| JF-SYS-004 | Network Unavailable     | Explain that required services cannot currently be reached         | Web / Mobile           | Confirmed requirement |
| JF-SYS-005 | Not Found               | Communicate that a requested destination or record cannot be found | Public / Authenticated | Confirmed requirement |
| JF-SYS-006 | Access Denied           | Explain that the user cannot access a destination or resource      | Authenticated          | Confirmed requirement |
| JF-SYS-007 | Temporarily Unavailable | Communicate temporary service unavailability                       | All                    | Confirmed requirement |
| JF-SYS-008 | Session Expired         | Communicate an expired authentication session                      | Authenticated          | Confirmed requirement |
| JF-SYS-009 | Unsaved Changes         | Warn users before discarding meaningful unsaved input              | Forms / Workflows      | Confirmed requirement |
| JF-SYS-010 | Operation Successful    | Confirm completion of a non-financial operation                    | Applicable areas       | Confirmed requirement |
| JF-SYS-011 | Operation Failed        | Explain that an operation could not be completed                   | Applicable areas       | Confirmed requirement |
| JF-SYS-012 | Permission Changed      | Communicate that previously available access is no longer valid    | Authenticated          | Proposed              |

### 9.1 State Design Requirements

- Each state must provide information appropriate to the current user and context.
- Recovery actions must be relevant and safe.
- Protected information must not be disclosed through error messages.
- Offline behavior must not imply that an operation has been completed when server confirmation is unavailable.
- Permission changes must invalidate access where required.
- Financial transaction states must follow the payment-specific requirements of the donation workflow.

### 9.2 Financial State Integrity

Payment states must distinguish clearly between:

- Initiation.
- Processing.
- Pending confirmation.
- Successful payment.
- Confirmed failure.
- Uncertain transaction outcome.

A successful visual transition must not be displayed before authoritative payment confirmation.

An unresolved transaction must not be treated as a confirmed failure or successful donation.

Cancellation of future recurring contributions must remain distinct from refunds of executed transactions.

## 10. Retired and Consolidated Identifier Register

The following identifiers belonged to entries that are no longer treated as independent pages or primary experiences.

They are retained here for traceability.

Their retirement from the page inventory does not imply that the underlying functionality or information has been removed.

### 10.1 Public Experience

| Retired ID | Previous entry            | Consolidated into          |
| ---------- | ------------------------- | -------------------------- |
| JF-PUB-004 | Campaign Unavailable      | Shared contextual UI state |
| JF-PUB-007 | Contact Information       | JF-PUB-006 Help Center     |
| JF-PUB-009 | Public Language Selection | Shared language control    |

`JF-PUB-005`, `JF-PUB-006`, and `JF-PUB-008` remain active functional references.

### 10.2 Donation Experience

| Retired ID | Previous entry            | Consolidated into               |
| ---------- | ------------------------- | ------------------------------- |
| JF-DON-002 | Contribution Selection    | JF-DON-001 Donation Workflow    |
| JF-DON-003 | Donor Information         | JF-DON-001 Donation Workflow    |
| JF-DON-004 | Payment Method Selection  | JF-DON-001 Donation Workflow    |
| JF-DON-005 | Payment Processing        | Payment UI state                |
| JF-DON-006 | Payment Pending           | Payment UI state                |
| JF-DON-007 | Payment Success           | Payment UI state                |
| JF-DON-008 | Payment Failure           | Payment UI state                |
| JF-DON-009 | Payment Outcome Uncertain | Payment UI state                |
| JF-DON-010 | Donation Confirmation     | JF-DON-001 Donation Workflow    |
| JF-DON-011 | Receipt Access            | Confirmation experience         |
| JF-DON-012 | Optional Account Creation | Optional post-donation workflow |

`JF-DON-001` remains the active identifier for the donation workflow.

### 10.3 Donor Workspace

| Retired ID | Previous entry                 | Consolidated into                  |
| ---------- | ------------------------------ | ---------------------------------- |
| JF-DAC-003 | Donation Details               | JF-DAC-002 My Donations            |
| JF-DAC-005 | Recurring Contribution Details | JF-DAC-004 Recurring Contributions |
| JF-DAC-006 | Modify Recurring Contribution  | JF-DAC-004 contextual workflow     |
| JF-DAC-007 | Cancel Recurring Contribution  | JF-DAC-004 contextual workflow     |
| JF-DAC-008 | Cancellation Confirmation      | JF-DAC-004 confirmation state      |
| JF-DAC-010 | Notification Preferences       | JF-DAC-009 Account Settings        |
| JF-DAC-011 | Donor Language Preference      | JF-DAC-009 Account Settings        |
| JF-DAC-012 | Account Security               | JF-DAC-009 Account Settings        |

### 10.4 Social Worker Workspace

| Retired ID | Previous entry                 | Consolidated into             |
| ---------- | ------------------------------ | ----------------------------- |
| JF-FRO-004 | Beneficiary Record             | JF-FRO-003 Operational Record |
| JF-FRO-005 | Beneficiary Record Details     | JF-FRO-003 Operational Record |
| JF-FRO-006 | Operational Activity History   | JF-FRO-003 Operational Record |
| JF-FRO-008 | Frontline Session and Security | JF-FRO-007 Frontline Account  |

### 10.5 Receptionist Workspace

| Retired ID | Previous entry                    | Consolidated into                |
| ---------- | --------------------------------- | -------------------------------- |
| JF-REC-003 | Operational Record Details        | JF-REC-002 Authorized Operations |
| JF-REC-005 | Receptionist Session and Security | JF-REC-004 Receptionist Account  |

### 10.6 Hospital Administrator Workspace

| Retired ID | Previous entry                     | Consolidated into                   |
| ---------- | ---------------------------------- | ----------------------------------- |
| JF-HAD-003 | Institutional Record List          | JF-HAD-002 Institutional Operations |
| JF-HAD-004 | Institutional Record Details       | JF-HAD-002 Institutional Operations |
| JF-HAD-006 | Administrator Session and Security | JF-HAD-005 Institutional Account    |

### 10.7 System Administrator Workspace

| Retired ID | Previous entry                     | Consolidated into                                         |
| ---------- | ---------------------------------- | --------------------------------------------------------- |
| JF-SAD-003 | Administrative Records             | JF-SAD-002 Platform Administration, subject to validation |
| JF-SAD-004 | Platform Configuration             | JF-SAD-002 Platform Administration, subject to validation |
| JF-SAD-007 | Administrator Session and Security | JF-SAD-006 Administrator Account                          |

`JF-SAD-005` remains a conditional independent experience for Audit and Oversight.

### 10.8 Public and Guest Mobile Experience

| Retired ID | Previous entry               | Consolidated into            |
| ---------- | ---------------------------- | ---------------------------- |
| JF-MOB-004 | Guest Contribution Selection | JF-DON-001 Donation Workflow |
| JF-MOB-005 | Guest Donor Information      | JF-DON-001 Donation Workflow |
| JF-MOB-006 | Guest Payment                | JF-DON-001 Donation Workflow |
| JF-MOB-007 | Guest Payment Processing     | Payment UI state             |
| JF-MOB-008 | Guest Payment Pending        | Payment UI state             |
| JF-MOB-009 | Guest Payment Success        | Payment UI state             |
| JF-MOB-010 | Guest Payment Failure        | Payment UI state             |
| JF-MOB-011 | Guest Donation Confirmation  | JF-DON-001 Donation Workflow |
| JF-MOB-012 | Mobile Language Selection    | Shared language control      |
| JF-MOB-013 | Mobile Sign In               | JF-AUT-001 Sign In           |
| JF-MOB-014 | Mobile Registration          | JF-AUT-002 Registration      |

`JF-MOB-001` remains active as the native application shell.

`JF-MOB-002` and `JF-MOB-003` remain active as native campaign experiences.

### 10.9 Authenticated Donor Mobile Experience

| Retired ID | Previous entry                 | Consolidated into                  |
| ---------- | ------------------------------ | ---------------------------------- |
| JF-MDO-002 | Campaign Discovery             | JF-MOB-002 Campaign Discovery      |
| JF-MDO-003 | Campaign Details               | JF-MOB-003 Campaign Details        |
| JF-MDO-005 | Donation Details               | JF-MDO-004 My Donations            |
| JF-MDO-007 | Recurring Contribution Details | JF-MDO-006 Recurring Contributions |
| JF-MDO-008 | Modify Recurring Contribution  | JF-MDO-006 contextual workflow     |
| JF-MDO-009 | Cancel Recurring Contribution  | JF-MDO-006 contextual workflow     |
| JF-MDO-011 | Language Preference            | JF-MDO-010 Account Settings        |
| JF-MDO-012 | Notification Preferences       | JF-MDO-010 Account Settings        |
| JF-MDO-013 | Account Security               | JF-MDO-010 Account Settings        |

`JF-MDO-002` and `JF-MDO-003` are consolidated into the shared native campaign experiences. Their retirement does not remove authenticated donor access to campaign discovery or campaign details.

The `JF-MOB-002` and `JF-MOB-003` identifiers remain the authoritative references for these experiences across public and authenticated mobile contexts.

### 10.10 Authenticated Frontline Mobile Experience

| Retired ID | Previous entry                     | Consolidated into             |
| ---------- | ---------------------------------- | ----------------------------- |
| JF-MFR-004 | Authorized Beneficiary Information | JF-MFR-003 Operational Record |
| JF-MFR-005 | Beneficiary Record Details         | JF-MFR-003 Operational Record |
| JF-MFR-007 | Frontline Language Preference      | JF-MFR-006 Frontline Account  |
| JF-MFR-008 | Frontline Session and Security     | JF-MFR-006 Frontline Account  |

### 10.11 Authentication and Shared States

| Retired ID | Previous entry                | Consolidated into                             |
| ---------- | ----------------------------- | --------------------------------------------- |
| JF-AUT-005 | Authentication Confirmation   | Contextual authentication state               |
| JF-AUT-006 | Session Expired               | JF-SYS-008 Session Expired                    |
| JF-AUT-009 | Guest Verification            | JF-AUT-008 Guest Contribution Access workflow |
| JF-AUT-010 | Guest Contribution Management | JF-AUT-008 Guest Contribution Access workflow |

`JF-AUT-001`, `JF-AUT-002`, `JF-AUT-003`, `JF-AUT-004`, `JF-AUT-007`, and `JF-AUT-008` remain active workflow references.

The `JF-SYS` identifiers remain active because they belong to the shared state registry, not the page inventory.

## 11. Screen Specification Metadata

Every detailed screen specification must include the metadata relevant to its classification.

| Field                  | Description                                                  |
| ---------------------- | ------------------------------------------------------------ |
| Experience ID          | Active identifier from this inventory                        |
| Experience name        | Approved functional name                                     |
| Classification         | PAGE, WORKSPACE, WORKFLOW, SUBVIEW, or another approved type |
| Product area           | Public, Donation, Donor, Frontline, or Administration        |
| Platform               | Web, Native Mobile, or Both                                  |
| Primary user           | Main intended user                                           |
| Role requirement       | Required authenticated role, if applicable                   |
| Access level           | Public, Guest, Authenticated, or Role-Restricted             |
| Primary objective      | Main user task or information need                           |
| Entry points           | How users reach the experience                               |
| Exit destinations      | Expected next destinations                                   |
| Primary action         | Main action supported                                        |
| Secondary actions      | Other relevant actions                                       |
| Required information   | Data needed to present the experience                        |
| Applicable states      | Relevant loading, empty, error, success, or pending states   |
| Localization           | French and English requirements                              |
| Accessibility          | Relevant accessibility requirements                          |
| Privacy classification | Public, Personal, Confidential, or Sensitive                 |
| Dependencies           | Related components, workflows, and backend capabilities      |
| Acceptance criteria    | Conditions required for approval                             |

For subviews, modals, drawers, and workflow steps, the specification should reference the parent experience instead of inventing an independent page identifier.

## 12. Screen and Experience Quality Requirements

An experience must not be considered design-complete merely because its default visual presentation has been designed.

The relevant experience must be reviewed for:

- Correct user and role context.
- Correct platform behavior.
- Clear navigation entry and exit points.
- Understandable primary and secondary actions.
- French and English content.
- Responsive or native layout behavior.
- Accessibility.
- Applicable loading and empty states.
- Error handling and recovery.
- Privacy and authorization boundaries.
- Backend dependencies.
- Consistency with approved design tokens and components.

Donation and recurring contribution experiences require additional financial integrity checks.

Frontline and administrative experiences require additional permission and sensitive-information checks.

## 13. Experience Prioritization

The following groups provide a proposed sequence for design and validation.

They do not represent release commitments or implementation milestones.

### 13.1 Group A — Public and Donation Experience

- Home.
- Campaign Listing.
- Campaign Details.
- Guest Donation Workflow.
- Payment states.
- Donation confirmation.
- Receipt access validation.
- Public bilingual experience.
- Institutional information and legal content validation.

### 13.2 Group B — Donor Experience

- Donor Overview.
- My Donations.
- Recurring Contributions.
- Account Settings.
- Guest recurring contribution access validation.

### 13.3 Group C — Frontline Experience

- Frontline Overview.
- Assigned Work.
- Operational Record.
- Relevant native frontline experiences.
- Authorization and privacy validation.

### 13.4 Group D — Institutional and Platform Administration

- Receptionist workspace.
- Hospital Administrator workspace.
- System Administrator workspace.
- Audit and oversight validation.

Administrative and frontline experiences must be reconciled with actual backend capabilities before detailed specifications are approved.

## 14. Open Validation Register

The following items remain open.

| ID      | Validation item                  | Required outcome                                   |
| ------- | -------------------------------- | -------------------------------------------------- |
| SCR-001 | Public institutional content     | Approve About JoyFund and Help Center content      |
| SCR-002 | Legal information                | Approve Privacy Policy and Terms of Use            |
| SCR-003 | Campaign data                    | Validate campaign information and available fields |
| SCR-004 | Donation receipt behavior        | Confirm generation, delivery, and retrieval        |
| SCR-005 | CamPay payment methods           | Confirm supported and enabled payment methods      |
| SCR-006 | Weekly recurring payments        | Validate automated recurring payment capability    |
| SCR-007 | Guest recurring access           | Approve the secure management mechanism            |
| SCR-008 | Donor account capabilities       | Confirm profile and account operations             |
| SCR-009 | Social Worker workflows          | Validate operational tasks, data, and permissions  |
| SCR-010 | Receptionist workflows           | Validate actual responsibilities and access        |
| SCR-011 | Hospital Administrator workflows | Validate institutional capabilities and scope      |
| SCR-012 | System Administrator modules     | Confirm platform administration requirements       |
| SCR-013 | Mobile frontline requirements    | Validate native operational capabilities           |
| SCR-014 | Authentication behavior          | Confirm registration, recovery, and session flows  |
| SCR-015 | Multiple-role support            | Confirm whether accounts may hold multiple roles   |
| SCR-016 | Notification preferences         | Confirm available notification controls            |
| SCR-017 | Audit and oversight              | Confirm audit capabilities and access requirements |

Open validation items must be resolved through product approval, backend inspection, and the design system decision process.

## 15. Relationship With Other Documents

This document belongs to the Information Architecture domain.

It must be read alongside:

- `application-architecture.md`
- `navigation-model.md`
- `sitemap.md`
- `route-structure.md`
- `content-architecture.md`

It also depends on:

- `product-vision.md`
- `ux-vision.md`
- `product-context.md`
- `user-personas.md`
- `user-roles-and-permissions.md`
- `experience-principles.md`
- `platform-strategy.md`
- `localization-strategy.md`

Detailed UI specifications must use active experience identifiers from this inventory.

The inventory must remain consistent with the approved sitemap, navigation model, and relevant component and workflow patterns.

## 16. Maintenance

This document must be updated whenever:

- A functional experience is introduced, removed, or materially changed.
- A user role or permission changes.
- A workflow introduces a genuinely new destination.
- A platform gains or loses a product capability.
- A backend change materially affects the information available to an experience.
- A usability or accessibility review identifies a missing destination or state.
- Product validation changes the approved scope.
- An identifier is retired or consolidated.

Identifier changes must follow the governance rules in Section 5.

Retired identifiers must remain traceable and must never be silently reassigned.

Significant changes must be recorded in the decision log and follow the design system's governance and versioning procedures.

---

## Final Statement

The JoyFund experience inventory defines the product's major user-facing destinations without treating every workflow step, contextual view, modal, or interface state as an independent screen.

It preserves the distinction between public discovery, guest donations, donor account management, frontline operations, and administrative environments across web and native mobile.

By maintaining stable identifiers, documenting consolidated entries, and separating functional experiences from reusable interactions and states, this inventory provides a more maintainable foundation for detailed UX specifications, visual design, implementation planning, and quality assurance.
