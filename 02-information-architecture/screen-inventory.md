# Screen Inventory

**Document ID:** JF-IA-004  
**Repository Path:** `02-information-architecture/screen-inventory.md`  
**Status:** Proposed  
**Version:** 1.0.0  
**Last Updated:** December 2026  
**Scope:** Web Application, Native Mobile Application

---

## 1. Purpose

This document defines the screen inventory for JoyFund across its web and native mobile applications.

It translates the product sitemap into an actionable list of user-facing screens and interface states.

For every identified screen, this document establishes:

- A unique screen identifier.
- Its name and functional purpose.
- Its target user or role.
- Its supported platform.
- Its authentication and authorization requirements.
- Its relationship with other screens.
- Its implementation and validation status.
- Its relevant UX, security, and accessibility considerations.

The screen inventory provides a shared reference for product design, UX research, UI specifications, frontend implementation, and quality assurance.

It is intended to prevent missing screens, duplicated experiences, inconsistent access requirements, and premature implementation of unvalidated functionality.

## 2. Scope

This inventory covers:

1. Public web screens.
2. Guest donation screens.
3. Authenticated donor screens.
4. Frontline Social Worker screens.
5. Receptionist screens.
6. Hospital Administrator screens.
7. Platform Administrator screens.
8. Public and guest mobile screens.
9. Authenticated donor mobile screens.
10. Authenticated frontline mobile screens.
11. Shared authentication, account, and system states.

It does not define:

- Final visual designs.
- Detailed component specifications.
- Exact frontend route paths.
- Backend API contracts.
- Database schemas.
- Complete permission definitions.
- Pixel-level responsive behavior.
- Final content and copy for every screen.

Those concerns are covered by their respective documentation areas.

## 3. Screen Inventory Principles

### 3.1 One Screen, One Primary Purpose

Each screen must have a clearly defined primary objective.

A screen may contain several related actions, but its structure must support one understandable user task or information need.

### 3.2 User and Role Awareness

Every protected screen must identify its intended user context.

The presence of a screen in this inventory does not grant access to every authenticated user.

### 3.3 Platform-Specific Design

A web screen and its mobile equivalent may serve the same product purpose while having different layouts, navigation structures, interaction patterns, and information density.

They should therefore be identified separately when their UX requirements materially differ.

### 3.4 Explicit System States

Loading, empty, error, success, pending, unavailable, and access-denied states must be considered part of the screen design.

They must not be treated as implementation details to be addressed after the main interface is completed.

### 3.5 Financial Integrity

Donation and payment screens must communicate financial commitments and transaction states accurately.

The design must distinguish between:

- Payment initiation.
- Payment processing.
- Pending confirmation.
- Successful payment.
- Failed payment.
- Uncertain transaction outcome.
- Cancellation of future recurring contributions.
- Refund of an executed transaction.

### 3.6 Privacy and Data Protection

Screens containing beneficiary or operational information must be designed according to the user's actual permissions.

Sensitive information must not appear in public interfaces, unauthorized previews, or unnecessary navigation contexts.

### 3.7 Validation Before Implementation

Screens marked as proposed or requiring validation must not be interpreted as confirmed backend capabilities.

Implementation must follow product approval and technical verification.

## 4. Inventory Status Definitions

The following statuses are used throughout this document.

| Status                | Meaning                                                                        |
| --------------------- | ------------------------------------------------------------------------------ |
| Confirmed requirement | The underlying product requirement has been explicitly established             |
| Proposed              | The screen is part of the intended experience but requires formal validation   |
| Requires validation   | Its existence, scope, or behavior depends on product or technical verification |
| Conditional           | It is required only if a related capability is approved                        |
| Future                | Not included in the confirmed initial scope                                    |

These statuses describe product and design maturity, not software implementation progress.

A screen may be a confirmed requirement while remaining unimplemented.

## 5. Screen Identification Convention

Each screen receives a stable identifier using the following structure:

`JF-[AREA]-[NUMBER]`

Area codes:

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

Screen identifiers must remain stable when labels or route paths change.

If a screen is removed, its identifier must not be silently reassigned to another screen.

## 6. Web Application Screen Inventory

### 6.1 Public Experience

**Area:** `PUBLIC`  
**Authentication:** Not required  
**Platform:** Web

| ID         | Screen                    | Primary purpose                                                                           | Target user    | Status                |
| ---------- | ------------------------- | ----------------------------------------------------------------------------------------- | -------------- | --------------------- |
| JF-PUB-001 | Home                      | Introduce JoyFund and provide access to public campaigns and relevant product information | Public visitor | Proposed              |
| JF-PUB-002 | Campaign Listing          | Allow visitors to discover and browse available campaigns                                 | Public visitor | Confirmed requirement |
| JF-PUB-003 | Campaign Details          | Present campaign information, progress, context, and donation entry points                | Public visitor | Confirmed requirement |
| JF-PUB-004 | Campaign Unavailable      | Explain that a requested campaign cannot currently be accessed                            | Public visitor | Proposed              |
| JF-PUB-005 | About JoyFund             | Present approved information about the organization or platform                           | Public visitor | Conditional           |
| JF-PUB-006 | Help and Information      | Provide public assistance and relevant guidance                                           | Public visitor | Conditional           |
| JF-PUB-007 | Contact Information       | Provide approved contact channels                                                         | Public visitor | Conditional           |
| JF-PUB-008 | Privacy and Terms         | Present approved privacy and legal information                                            | Public visitor | Requires validation   |
| JF-PUB-009 | Public Language Selection | Allow users to select French or English                                                   | Public visitor | Confirmed requirement |

**Design requirements:**

- Campaign discovery must not require authentication.
- Campaign details must provide a clear path to donation.
- Campaign information must distinguish verified information from content that is unavailable or untranslated.
- Campaign progress and financial information must reflect trustworthy data.
- Campaign unavailable states must provide an understandable recovery path.
- Language selection must remain accessible throughout the public experience.

### 6.2 Guest Donation Experience

**Area:** `DONATION`  
**Authentication:** Not required  
**Platform:** Web

| ID         | Screen                    | Primary purpose                                                       | Target user | Status                |
| ---------- | ------------------------- | --------------------------------------------------------------------- | ----------- | --------------------- |
| JF-DON-001 | Donation Entry            | Begin a contribution from a campaign or approved entry point          | Guest donor | Confirmed requirement |
| JF-DON-002 | Contribution Selection    | Select donation type and amount                                       | Guest donor | Confirmed requirement |
| JF-DON-003 | Donor Information         | Collect the minimum required donor information                        | Guest donor | Confirmed requirement |
| JF-DON-004 | Payment Method Selection  | Present the payment methods actually available for the transaction    | Guest donor | Confirmed requirement |
| JF-DON-005 | Payment Processing        | Communicate that a payment operation is being processed               | Guest donor | Confirmed requirement |
| JF-DON-006 | Payment Pending           | Communicate that the payment outcome has not yet been confirmed       | Guest donor | Confirmed requirement |
| JF-DON-007 | Payment Success           | Confirm successful payment processing                                 | Guest donor | Confirmed requirement |
| JF-DON-008 | Payment Failure           | Explain a confirmed payment failure and provide safe recovery options | Guest donor | Confirmed requirement |
| JF-DON-009 | Payment Outcome Uncertain | Explain that the transaction outcome cannot yet be determined         | Guest donor | Proposed              |
| JF-DON-010 | Donation Confirmation     | Present the completed donation summary                                | Guest donor | Confirmed requirement |
| JF-DON-011 | Receipt Access            | Provide access to the donation receipt where supported                | Guest donor | Requires validation   |
| JF-DON-012 | Optional Account Creation | Offer account creation after donation without making it mandatory     | Guest donor | Confirmed requirement |

**Design requirements:**

The guest donation journey must contain no more than four principal stages:

1. Contribution selection.
2. Donor information.
3. Payment.
4. Confirmation.

The payment method selection and processing states belong within the payment stage. They must not unnecessarily expand the journey into additional mandatory steps.

The interface must:

- Clearly distinguish one-time and weekly recurring contributions.
- Display the amount and frequency before payment confirmation.
- Explain recurring financial commitments.
- Collect only information required for the transaction or legitimate operational purposes.
- Present available payment methods dynamically.
- Avoid requesting payment again while an earlier transaction remains unresolved.
- Preserve safe form progress when navigating backward.
- Confirm successful donations before presenting optional account creation.

**Payment provider considerations:**

CamPay is the intended payment provider.

MTN Mobile Money, Orange Money, and card payments are target payment methods, subject to actual provider support and configuration.

The inventory must not be interpreted as confirmation that every method is currently operational.

### 6.3 Authenticated Donor Workspace

**Area:** `DONOR ACCOUNT`  
**Authentication:** Required  
**Role:** `DONOR`  
**Platform:** Web

| ID         | Screen                           | Primary purpose                                                 | Target user         | Status                |
| ---------- | -------------------------------- | --------------------------------------------------------------- | ------------------- | --------------------- |
| JF-DAC-001 | Donor Overview                   | Present a useful summary of the donor's giving activity         | Authenticated donor | Proposed              |
| JF-DAC-002 | Donation History                 | Display the donor's accessible donation records                 | Authenticated donor | Confirmed requirement |
| JF-DAC-003 | Donation Details                 | Present details of an individual donation                       | Authenticated donor | Proposed              |
| JF-DAC-004 | Recurring Contributions Overview | Display active and relevant recurring commitments               | Authenticated donor | Confirmed requirement |
| JF-DAC-005 | Recurring Contribution Details   | Present the terms and current state of a recurring contribution | Authenticated donor | Confirmed requirement |
| JF-DAC-006 | Modify Recurring Contribution    | Allow an eligible recurring contribution to be modified         | Authenticated donor | Confirmed requirement |
| JF-DAC-007 | Cancel Recurring Contribution    | Allow the donor to cancel future recurring contributions        | Authenticated donor | Confirmed requirement |
| JF-DAC-008 | Cancellation Confirmation        | Confirm the cancellation outcome and its effective scope        | Authenticated donor | Confirmed requirement |
| JF-DAC-009 | Donor Profile                    | View and manage supported profile information                   | Authenticated donor | Requires validation   |
| JF-DAC-010 | Notification Preferences         | Manage available communication preferences                      | Authenticated donor | Requires validation   |
| JF-DAC-011 | Donor Language Preference        | Change the preferred interface language                         | Authenticated donor | Confirmed requirement |
| JF-DAC-012 | Account Security                 | Manage supported account security settings                      | Authenticated donor | Requires validation   |

**Design requirements:**

The donor workspace must distinguish between donation records and recurring commitments.

A recurring contribution must communicate:

- Amount.
- Frequency.
- Current status.
- Relevant payment information.
- Available modification actions.
- Cancellation behavior.

Cancellation must be clear and accessible.

It must apply immediately to future scheduled contributions according to the confirmed product requirement.

The interface must not imply that cancellation automatically refunds payments already executed.

Donation history and details must reflect authoritative backend transaction data.

### 6.4 Frontline Workspace — Social Worker

**Area:** `FRONTLINE`  
**Authentication:** Required  
**Role:** `SOCIAL_WORKER`  
**Platform:** Web

| ID         | Screen                         | Primary purpose                                              | Target user   | Status              |
| ---------- | ------------------------------ | ------------------------------------------------------------ | ------------- | ------------------- |
| JF-FRO-001 | Frontline Overview             | Provide a contextual overview of authorized operational work | Social Worker | Proposed            |
| JF-FRO-002 | Assigned Work List             | Present operational records assigned to the user             | Social Worker | Requires validation |
| JF-FRO-003 | Operational Record Details     | Present information about an authorized operational record   | Social Worker | Requires validation |
| JF-FRO-004 | Beneficiary Record             | Present authorized beneficiary-related information           | Social Worker | Requires validation |
| JF-FRO-005 | Beneficiary Record Details     | Present additional authorized beneficiary information        | Social Worker | Requires validation |
| JF-FRO-006 | Operational Activity History   | Present relevant historical activity where supported         | Social Worker | Conditional         |
| JF-FRO-007 | Frontline Profile              | Present supported user profile information                   | Social Worker | Requires validation |
| JF-FRO-008 | Frontline Session and Security | Provide access to relevant session and security controls     | Social Worker | Proposed            |

**Design requirements:**

The frontline interface must prioritize operational tasks and relevant records.

Beneficiary-related screens must:

- Display only information necessary for the authorized task.
- Respect institutional and assignment boundaries.
- Avoid exposing unnecessary personal or sensitive details.
- Provide clear identification of the current record context.
- Prevent accidental disclosure through navigation, previews, or notifications.
- Communicate access restrictions without revealing protected information.

The exact scope of operational screens must be reconciled with actual backend models, API endpoints, and permissions.

### 6.5 Receptionist Workspace

**Area:** `RECEPTIONIST`  
**Authentication:** Required  
**Role:** `RECEPTIONIST`  
**Platform:** Web

| ID         | Screen                            | Primary purpose                                           | Target user  | Status              |
| ---------- | --------------------------------- | --------------------------------------------------------- | ------------ | ------------------- |
| JF-REC-001 | Receptionist Overview             | Present the receptionist's authorized operational context | Receptionist | Requires validation |
| JF-REC-002 | Authorized Operational List       | Present records or tasks available to the receptionist    | Receptionist | Requires validation |
| JF-REC-003 | Operational Record Details        | Present the details necessary for an authorized task      | Receptionist | Requires validation |
| JF-REC-004 | Receptionist Profile              | Present supported account information                     | Receptionist | Proposed            |
| JF-REC-005 | Receptionist Session and Security | Provide relevant session and security controls            | Receptionist | Proposed            |

The final screen list must reflect the actual receptionist responsibilities.

The inventory does not assume that receptionists can access the complete beneficiary record, modify sensitive information, or perform Social Worker operations.

### 6.6 Hospital Administrator Workspace

**Area:** `HOSPITAL ADMINISTRATION`  
**Authentication:** Required  
**Role:** `HOSPITAL_ADMIN`  
**Platform:** Web

| ID         | Screen                             | Primary purpose                                              | Target user            | Status              |
| ---------- | ---------------------------------- | ------------------------------------------------------------ | ---------------------- | ------------------- |
| JF-HAD-001 | Institutional Overview             | Present an overview of authorized institutional information  | Hospital Administrator | Proposed            |
| JF-HAD-002 | Institutional Operational View     | Present authorized institutional operational information     | Hospital Administrator | Requires validation |
| JF-HAD-003 | Institutional Record List          | Present records available within the administrator's scope   | Hospital Administrator | Requires validation |
| JF-HAD-004 | Institutional Record Details       | Present an individual authorized institutional record        | Hospital Administrator | Requires validation |
| JF-HAD-005 | Institutional Profile              | Present supported institutional or administrator information | Hospital Administrator | Conditional         |
| JF-HAD-006 | Administrator Session and Security | Provide access to relevant session and security controls     | Hospital Administrator | Proposed            |

**Design requirements:**

All screens must respect the administrator's authorized institutional scope.

The interface must not imply that the Hospital Administrator can access records from other institutions unless explicitly authorized.

Administrative operations involving sensitive information must follow least-privilege and auditability requirements.

### 6.7 Platform Administrator Workspace

**Area:** `SYSTEM ADMINISTRATION`  
**Authentication:** Required  
**Role:** `SYSTEM_ADMIN`  
**Platform:** Web

| ID         | Screen                             | Primary purpose                                              | Target user          | Status              |
| ---------- | ---------------------------------- | ------------------------------------------------------------ | -------------------- | ------------------- |
| JF-SAD-001 | Platform Overview                  | Present an overview of authorized platform-level information | System Administrator | Proposed            |
| JF-SAD-002 | Platform Management                | Provide access to validated platform management capabilities | System Administrator | Requires validation |
| JF-SAD-003 | Administrative Records             | Present authorized administrative records                    | System Administrator | Requires validation |
| JF-SAD-004 | Platform Configuration             | Manage approved platform configuration where supported       | System Administrator | Conditional         |
| JF-SAD-005 | Audit and Oversight                | Access authorized audit or oversight information             | System Administrator | Conditional         |
| JF-SAD-006 | Administrator Profile              | Present supported administrator account information          | System Administrator | Proposed            |
| JF-SAD-007 | Administrator Session and Security | Provide relevant session and security controls               | System Administrator | Proposed            |

This inventory does not establish a complete platform administration module.

The final screen list must be validated against actual system administration requirements and backend capabilities.

Privileged access to sensitive information must remain subject to explicit authorization policies.

## 7. Native Mobile Screen Inventory

Mobile screens must be designed according to native interaction conventions.

Where a mobile screen serves the same product purpose as a web screen, its identifier should remain associated with the relevant product domain while retaining a distinct mobile identifier.

### 7.1 Public and Guest Mobile Experience

**Area:** `MOBILE PUBLIC`  
**Authentication:** Not required  
**Platform:** Native Mobile

| ID         | Screen                       | Primary purpose                                        | Target user    | Status                |
| ---------- | ---------------------------- | ------------------------------------------------------ | -------------- | --------------------- |
| JF-MOB-001 | Mobile Public Entry          | Provide a direct entry point to the public experience  | Public visitor | Proposed              |
| JF-MOB-002 | Campaign Discovery           | Allow visitors to browse available campaigns           | Public visitor | Confirmed requirement |
| JF-MOB-003 | Campaign Details             | Present campaign information and donation entry points | Public visitor | Confirmed requirement |
| JF-MOB-004 | Guest Contribution Selection | Select contribution type and amount                    | Guest donor    | Confirmed requirement |
| JF-MOB-005 | Guest Donor Information      | Collect minimum required donor information             | Guest donor    | Confirmed requirement |
| JF-MOB-006 | Guest Payment                | Present available payment options and initiate payment | Guest donor    | Confirmed requirement |
| JF-MOB-007 | Guest Payment Processing     | Communicate payment processing status                  | Guest donor    | Confirmed requirement |
| JF-MOB-008 | Guest Payment Pending        | Communicate an unresolved payment state                | Guest donor    | Confirmed requirement |
| JF-MOB-009 | Guest Payment Success        | Confirm successful payment                             | Guest donor    | Confirmed requirement |
| JF-MOB-010 | Guest Payment Failure        | Explain payment failure and recovery options           | Guest donor    | Confirmed requirement |
| JF-MOB-011 | Guest Donation Confirmation  | Present the donation confirmation                      | Guest donor    | Confirmed requirement |
| JF-MOB-012 | Mobile Language Selection    | Select French or English                               | Public visitor | Confirmed requirement |
| JF-MOB-013 | Mobile Sign In               | Authenticate an existing user                          | Public visitor | Proposed              |
| JF-MOB-014 | Mobile Registration          | Create an optional account                             | Public visitor | Proposed              |

The mobile guest donation journey must preserve the same financial and authentication requirements as the web experience.

A native implementation must not introduce mandatory registration or additional financial confirmation stages.

### 7.2 Authenticated Donor Mobile Experience

**Area:** `MOBILE DONOR`  
**Authentication:** Required  
**Role:** `DONOR`  
**Platform:** Native Mobile

| ID         | Screen                         | Primary purpose                              | Target user         | Status                |
| ---------- | ------------------------------ | -------------------------------------------- | ------------------- | --------------------- |
| JF-MDO-001 | Donor Mobile Home              | Provide an actionable donor entry point      | Authenticated donor | Proposed              |
| JF-MDO-002 | Campaign Discovery             | Browse public campaigns                      | Authenticated donor | Confirmed requirement |
| JF-MDO-003 | Campaign Details               | Present a selected campaign                  | Authenticated donor | Confirmed requirement |
| JF-MDO-004 | Donation History               | Access personal donation records             | Authenticated donor | Confirmed requirement |
| JF-MDO-005 | Donation Details               | View an individual donation                  | Authenticated donor | Proposed              |
| JF-MDO-006 | Recurring Contributions        | View recurring contribution commitments      | Authenticated donor | Confirmed requirement |
| JF-MDO-007 | Recurring Contribution Details | View the details of a recurring contribution | Authenticated donor | Confirmed requirement |
| JF-MDO-008 | Modify Recurring Contribution  | Modify an eligible recurring contribution    | Authenticated donor | Confirmed requirement |
| JF-MDO-009 | Cancel Recurring Contribution  | Cancel future recurring contributions        | Authenticated donor | Confirmed requirement |
| JF-MDO-010 | Account and Profile            | Access supported account information         | Authenticated donor | Proposed              |
| JF-MDO-011 | Language Preference            | Change the preferred language                | Authenticated donor | Confirmed requirement |
| JF-MDO-012 | Notification Preferences       | Manage supported communication preferences   | Authenticated donor | Requires validation   |
| JF-MDO-013 | Account Security               | Access supported security settings           | Authenticated donor | Requires validation   |

The final primary navigation arrangement must be determined after validating the frequency and importance of donor tasks.

Not every screen in this inventory must appear in the mobile bottom navigation.

### 7.3 Authenticated Frontline Mobile Experience

**Area:** `MOBILE FRONTLINE`  
**Authentication:** Required  
**Role:** `SOCIAL_WORKER`  
**Platform:** Native Mobile

| ID         | Screen                             | Primary purpose                                    | Target user   | Status                |
| ---------- | ---------------------------------- | -------------------------------------------------- | ------------- | --------------------- |
| JF-MFR-001 | Frontline Mobile Home              | Present an operational entry point                 | Social Worker | Proposed              |
| JF-MFR-002 | Assigned Work                      | Access authorized assigned records                 | Social Worker | Requires validation   |
| JF-MFR-003 | Operational Record Details         | View an authorized operational record              | Social Worker | Requires validation   |
| JF-MFR-004 | Authorized Beneficiary Information | Access information required for an authorized task | Social Worker | Requires validation   |
| JF-MFR-005 | Beneficiary Record Details         | View additional authorized record information      | Social Worker | Requires validation   |
| JF-MFR-006 | Frontline Profile                  | Access supported profile information               | Social Worker | Proposed              |
| JF-MFR-007 | Frontline Language Preference      | Change the preferred interface language            | Social Worker | Confirmed requirement |
| JF-MFR-008 | Frontline Session and Security     | Access relevant session and security controls      | Social Worker | Proposed              |

The mobile frontline application must not expose operational capabilities merely because they are available in the web interface.

Every screen must be evaluated against actual mobile workflows, privacy constraints, connectivity conditions, and backend permissions.

## 8. Shared Authentication and Account Screens

Authentication is a shared product capability, but its screens may require separate implementations or layouts for web and mobile.

| ID         | Screen                                   | Primary purpose                                           | Target user                    | Platform     | Status                |
| ---------- | ---------------------------------------- | --------------------------------------------------------- | ------------------------------ | ------------ | --------------------- |
| JF-AUT-001 | Sign In                                  | Authenticate an existing account                          | All applicable account holders | Web / Mobile | Proposed              |
| JF-AUT-002 | Registration                             | Create an account where registration is supported         | Prospective account holder     | Web / Mobile | Proposed              |
| JF-AUT-003 | Password Recovery                        | Initiate account recovery                                 | Existing account holder        | Web / Mobile | Requires validation   |
| JF-AUT-004 | Password Reset                           | Complete an approved password recovery process            | Existing account holder        | Web / Mobile | Requires validation   |
| JF-AUT-005 | Authentication Confirmation              | Communicate successful or unsuccessful authentication     | Account holder                 | Web / Mobile | Proposed              |
| JF-AUT-006 | Session Expired                          | Explain that the authenticated session is no longer valid | Authenticated user             | Web / Mobile | Confirmed requirement |
| JF-AUT-007 | Optional Account Creation After Donation | Offer account creation after a completed guest donation   | Guest donor                    | Web / Mobile | Confirmed requirement |

Authentication screens must not obstruct public campaign access or guest donation.

### 8.1 Guest Recurring Contribution Access

A guest donor must have a secure method to access and manage recurring contributions without necessarily creating an account.

The exact interaction may involve:

- OTP verification.
- A time-limited secure management link.
- Another approved secure verification mechanism.

The following screens may be required depending on the final mechanism:

| ID         | Screen                        | Primary purpose                                              | Target user           | Status              |
| ---------- | ----------------------------- | ------------------------------------------------------------ | --------------------- | ------------------- |
| JF-AUT-008 | Guest Contribution Access     | Initiate secure access to a guest recurring contribution     | Guest recurring donor | Requires validation |
| JF-AUT-009 | Guest Verification            | Verify the donor's authority to access the contribution      | Guest recurring donor | Requires validation |
| JF-AUT-010 | Guest Contribution Management | Manage an eligible recurring contribution without an account | Guest recurring donor | Requires validation |

The exact mechanism must be validated before implementation.

## 9. Shared System and Recovery States

System states are part of the screen inventory because they affect user understanding and task completion.

They may appear as full screens, inline states, overlays, or contextual messages depending on their purpose.

| ID         | State                   | Primary purpose                                                       | Applicable areas       | Status                |
| ---------- | ----------------------- | --------------------------------------------------------------------- | ---------------------- | --------------------- |
| JF-SYS-001 | Loading                 | Communicate that content or an operation is loading                   | All                    | Confirmed requirement |
| JF-SYS-002 | Empty State             | Explain that no relevant content or records are currently available   | All applicable areas   | Confirmed requirement |
| JF-SYS-003 | General Error           | Communicate an unexpected application error                           | All                    | Confirmed requirement |
| JF-SYS-004 | Network Unavailable     | Explain that the application cannot currently reach required services | Mobile / Web           | Confirmed requirement |
| JF-SYS-005 | Not Found               | Communicate that a requested destination or record cannot be found    | Public / Authenticated | Confirmed requirement |
| JF-SYS-006 | Access Denied           | Explain that the current user cannot access a destination             | Authenticated          | Confirmed requirement |
| JF-SYS-007 | Temporarily Unavailable | Communicate temporary service unavailability                          | All                    | Confirmed requirement |
| JF-SYS-008 | Session Expired         | Communicate an expired authentication session                         | Authenticated          | Confirmed requirement |
| JF-SYS-009 | Unsaved Changes         | Warn users before discarding meaningful unsaved input                 | Forms / Workflows      | Confirmed requirement |
| JF-SYS-010 | Operation Successful    | Confirm completion of a non-financial operation                       | Applicable areas       | Confirmed requirement |
| JF-SYS-011 | Operation Failed        | Explain that an operation could not be completed                      | Applicable areas       | Confirmed requirement |
| JF-SYS-012 | Permission Changed      | Communicate that previously available access is no longer valid       | Authenticated          | Proposed              |

These states must use clear language and provide appropriate recovery actions.

Financial states must follow the payment-specific requirements defined in the donation experience.

## 10. Screen State Requirements

Every screen must be evaluated for the states applicable to its function.

The following state categories form the baseline.

| State        | Description                                                          | Design consideration                                                |
| ------------ | -------------------------------------------------------------------- | ------------------------------------------------------------------- |
| Default      | Normal screen presentation                                           | Clear hierarchy and primary action                                  |
| Loading      | Data or operation in progress                                        | Communicate progress without creating false completion expectations |
| Empty        | No relevant data exists                                              | Explain the state and provide a useful next step                    |
| Error        | Operation or content retrieval failed                                | Explain the problem and support recovery                            |
| Success      | An operation completed successfully                                  | Confirm the outcome and relevant next action                        |
| Pending      | Outcome is not yet confirmed                                         | Avoid implying success or failure prematurely                       |
| Unavailable  | Destination or service cannot currently be used                      | Explain the limitation and available alternatives                   |
| Unauthorized | User lacks required access                                           | Protect private information and provide safe navigation             |
| Offline      | Network connectivity is unavailable                                  | Preserve safe local context where supported                         |
| Partial      | Some information is available while other information is unavailable | Clearly identify incomplete information                             |

Not every state requires a separate full-page screen.

The design specification must determine whether a state is represented inline, through a dedicated page, a dialog, or another appropriate interaction pattern.

## 11. Screen-Level Metadata Requirements

Every screen specification created from this inventory must include the following metadata.

| Field                  | Description                                                  |
| ---------------------- | ------------------------------------------------------------ |
| Screen ID              | Stable identifier from this inventory                        |
| Screen name            | Approved screen title                                        |
| Product area           | Public, Donation, Donor, Frontline, or Administrative        |
| Platform               | Web, Native Mobile, or Both                                  |
| Primary user           | Main intended user                                           |
| Role requirement       | Required authenticated role, if applicable                   |
| Access level           | Public, Guest, Authenticated, or Role-Restricted             |
| Primary objective      | Main task or information need                                |
| Entry points           | How users arrive at the screen                               |
| Exit destinations      | Expected next destinations                                   |
| Primary action         | Main action available                                        |
| Secondary actions      | Additional relevant actions                                  |
| Required information   | Information needed to render the screen                      |
| States                 | Applicable loading, empty, error, success, or pending states |
| Localization           | French and English requirements                              |
| Accessibility          | Relevant accessibility requirements                          |
| Privacy classification | Public, Personal, Confidential, or Sensitive                 |
| Dependencies           | Related components, workflows, and backend capabilities      |
| Acceptance criteria    | Conditions required for approval                             |

This metadata ensures that screen design remains traceable to product and engineering requirements.

## 12. Screen Priority and Implementation Planning

The inventory identifies screens by product scope and validation status.

Implementation priority must be established separately through the product roadmap and backlog.

The following priority groups provide an initial planning framework.

### 12.1 Priority Group A — Core Public and Donation Experience

The initial design and validation effort should prioritize:

- Public home and campaign discovery.
- Campaign details.
- Guest donation entry.
- Contribution selection.
- Donor information.
- Payment.
- Payment states.
- Donation confirmation.
- Receipt access validation.
- Public bilingual experience.

These screens support the fundamental public and financial purpose of JoyFund.

### 12.2 Priority Group B — Donor Experience

The next design focus should include:

- Donor overview.
- Donation history.
- Donation details.
- Recurring contribution overview.
- Recurring contribution details.
- Modification and cancellation.
- Account settings.

These screens support returning donors and recurring contribution management.

### 12.3 Priority Group C — Frontline Experience

The design focus should include:

- Frontline overview.
- Assigned work.
- Authorized operational records.
- Beneficiary-related information.
- Relevant mobile frontline screens.

The final scope depends on validating actual operational workflows and permissions.

### 12.4 Priority Group D — Institutional and Platform Administration

The design focus should include:

- Receptionist workspace.
- Hospital Administrator workspace.
- System Administrator workspace.

These areas require closer alignment with the actual backend and operational requirements before detailed screen specifications are approved.

Priority groups represent a proposed design planning sequence, not a commitment to a specific release schedule.

## 13. Screen Coverage and Quality Assurance

A screen must not be considered design-complete merely because its default visual state has been designed.

Before approval, the relevant screen must be reviewed for:

- Correct user and role context.
- Correct platform behavior.
- Valid navigation entry and exit points.
- Clear primary and secondary actions.
- French and English content.
- Responsive or native layout behavior.
- Accessibility requirements.
- Loading and empty states.
- Error and recovery states.
- Privacy and authorization boundaries.
- Relevant backend dependencies.
- Consistency with the approved design system.

Donation and recurring contribution screens require additional financial integrity checks.

Frontline and administrative screens require additional permission and sensitive-information checks.

## 14. Open Validation Register

The following items require further confirmation before the complete screen inventory can be finalized.

| ID      | Validation item                  | Required outcome                                    |
| ------- | -------------------------------- | --------------------------------------------------- |
| SCR-001 | Public informational pages       | Confirm approved public content and screens         |
| SCR-002 | Campaign data and details        | Validate available campaign information             |
| SCR-003 | Donation receipt behavior        | Confirm receipt generation, delivery, and retrieval |
| SCR-004 | CamPay payment methods           | Confirm supported and enabled methods               |
| SCR-005 | Weekly recurring payments        | Validate automated recurring payment capability     |
| SCR-006 | Guest recurring access           | Approve the secure management mechanism             |
| SCR-007 | Donor account capabilities       | Confirm available profile and account operations    |
| SCR-008 | Social Worker workflows          | Validate actual operational screens and permissions |
| SCR-009 | Receptionist workflows           | Validate actual receptionist responsibilities       |
| SCR-010 | Hospital Administrator workflows | Validate institutional administration capabilities  |
| SCR-011 | System Administrator modules     | Confirm platform management scope                   |
| SCR-012 | Mobile frontline requirements    | Validate mobile operational capabilities            |
| SCR-013 | Authentication behavior          | Confirm registration, recovery, and session flows   |
| SCR-014 | Multiple-role support            | Confirm whether accounts can hold multiple roles    |
| SCR-015 | Notification preferences         | Confirm available notification controls             |
| SCR-016 | Audit and oversight screens      | Confirm administrative access requirements          |

Open items must be resolved through product validation, backend inspection, and the design system decision process.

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

The screen inventory is the foundation for detailed screen specifications, UI design, interaction design, and implementation planning.

## 16. Maintenance

This document must be updated whenever:

- A screen is introduced, removed, or materially changed.
- A user role or permission changes.
- A workflow introduces new screens or states.
- A platform gains or loses product capabilities.
- A backend change materially affects the information available to a screen.
- A usability or accessibility review identifies missing states or destinations.
- Product validation changes the approved scope.

Screen identifiers must remain stable.

All significant changes must be recorded in the decision log and follow the design system's governance and versioning procedures.

---

## Final Statement

The JoyFund screen inventory provides a traceable reference for every major user-facing destination and system state required by the product experience.

It ensures that public access, guest donations, donor account management, frontline operations, and administrative environments are represented explicitly across web and native mobile platforms.

By defining screen purpose, access requirements, platform scope, and validation status before detailed UI design begins, JoyFund can develop a consistent and maintainable experience without confusing proposed capabilities with confirmed product functionality.
