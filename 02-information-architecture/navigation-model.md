# Navigation Model

**Document ID:** JF-IA-002  
**Repository Path:** `02-information-architecture/navigation-model.md`  
**Status:** Proposed  
**Version:** 2.0.0  
**Last Updated:** December 2026  
**Scope:** Web Application, Native Mobile Application

---

## 1. Purpose

This document defines how users navigate JoyFund across its web and native mobile applications.

It translates the approved information architecture and sitemap into practical navigation rules. It establishes how users enter public experiences, discover campaigns, complete donations, access their personal giving information, and work within authorized operational or administrative environments.

The navigation model defines:

- Navigation principles and hierarchy.
- Public and guest navigation.
- Donor navigation on web and native mobile.
- Frontline and administrative navigation.
- Platform-specific navigation patterns.
- Role-aware navigation behavior.
- Cross-platform continuity and deep linking.
- Authentication and session-aware transitions.
- Navigation states, accessibility, and recovery.
- Navigation governance and validation requirements.

The sitemap defines the destinations and their relationships. The screen inventory defines their classifications and identifiers. This document defines how users move between them.

It does not establish new product capabilities or replace backend authorization rules.

## 2. Navigation Principles

JoyFund navigation must make the product understandable, predictable, and efficient without exposing unnecessary complexity.

The following principles apply across platforms.

### 2.1 User-Centered Navigation

Navigation must reflect user objectives and tasks rather than internal technical modules.

Users should be able to understand where they are, what they can do next, and how to return to a relevant previous context.

### 2.2 Public Access First

Public campaign discovery, campaign details, and guest donation must remain accessible without mandatory registration.

Authentication must not become a prerequisite for browsing public campaigns or initiating a donation.

### 2.3 Clear Experience Boundaries

Public, donor, frontline, institutional administration, and platform administration experiences must remain logically distinct.

A user's active navigation environment must reflect their authenticated identity and authorized context.

### 2.4 Platform Appropriateness

Web and native mobile share product concepts and business rules, but they do not need identical navigation structures.

- Web navigation supports content-rich pages, deeper information structures, and complex operational environments.
- Native mobile navigation prioritizes frequent tasks, concise navigation, native interaction conventions, and immediate context.

### 2.5 Shared Experiences Without Duplication

An experience must not be duplicated merely because it is accessible to both unauthenticated and authenticated users.

In particular, native Campaign Discovery and Campaign Details are shared between public visitors and authenticated donors. Authentication may change available actions or contextual information, but it does not create separate campaign destinations.

### 2.6 Progressive Disclosure

Navigation must expose information and actions at the level where they are relevant.

Workflow steps, subviews, tabs, modal interactions, and interface states must not automatically become primary navigation destinations.

### 2.7 Role and Permission Awareness

Navigation must reflect the responsibilities and permissions of the current user.

However, navigation visibility is not an authorization mechanism. Every protected resource and operation must be authorized independently by the backend.

### 2.8 Minimal Complexity

Primary navigation must remain limited to meaningful destinations.

Secondary navigation and contextual actions should be used when they provide useful structure without creating unnecessary levels or duplicate entry points.

### 2.9 Localization and Accessibility

Navigation labels, hierarchy indicators, accessible names, and navigation feedback must support French and English.

Navigation must remain usable with keyboards, assistive technologies, touch interactions, and supported platform accessibility settings.

## 3. Navigation Architecture

JoyFund uses four complementary navigation layers.

| Layer                        | Purpose                                                   | Examples                                                        |
| ---------------------------- | --------------------------------------------------------- | --------------------------------------------------------------- |
| Primary navigation           | Access major product areas or frequent destinations       | Public campaign discovery, Donor Overview, Assigned Work        |
| Secondary navigation         | Organize related destinations within a workspace          | My Donations, Recurring Contributions, Account Settings         |
| Contextual navigation        | Move between related information within a destination     | Campaign Details, Donation Details, Operational Record sections |
| Local navigation and actions | Support immediate interactions within the current context | Tabs, filters, pagination, workflow progression, back actions   |

These layers must remain distinct.

A prominent action is not automatically a navigation destination. A workflow step is not a permanent application section. A subview may have its own route where technically appropriate, but it does not automatically require a primary navigation item or a new experience identifier.

### 3.1 Navigation Hierarchy

The high-level navigation structure follows the sitemap:

```text
JOYFUND
│
├── WEB APPLICATION
│   │
│   ├── Public Experience
│   │   ├── Home
│   │   ├── Campaign Listing
│   │   ├── Campaign Details
│   │   ├── [CONDITIONAL] About JoyFund
│   │   ├── [CONDITIONAL] Help Center
│   │   └── Legal Documents
│   │
│   ├── Donation Workflow
│   │
│   ├── Donor Workspace
│   │   ├── Donor Overview
│   │   ├── My Donations
│   │   ├── Recurring Contributions
│   │   └── Account Settings
│   │
│   ├── Frontline Workspace
│   │   ├── Frontline Overview
│   │   ├── Assigned Work
│   │   ├── Operational Record
│   │   └── Frontline Account
│   │
│   ├── Receptionist Workspace
│   │   ├── Receptionist Overview
│   │   ├── Authorized Operations
│   │   └── Receptionist Account
│   │
│   ├── Hospital Administration
│   │   ├── Institutional Overview
│   │   ├── Institutional Operations
│   │   └── Institutional Account
│   │
│   └── Platform Administration
│       ├── Platform Overview
│       ├── Platform Administration
│       ├── [CONDITIONAL] Audit and Oversight
│       └── Administrator Account
│
└── NATIVE MOBILE APPLICATION
    │
    ├── Public and Guest Experience
    │   ├── Campaign Discovery
    │   ├── Campaign Details
    │   └── Donation Workflow
    │
    ├── Donor Experience
    │   ├── Donor Home
    │   ├── Shared Campaign Discovery
    │   ├── Shared Campaign Details
    │   ├── My Donations
    │   ├── Recurring Contributions
    │   └── Account Settings
    │
    └── Frontline Experience
        ├── Frontline Home
        ├── Assigned Work
        ├── Operational Record
        └── Frontline Account
```

The diagram represents logical navigation environments. It does not imply that every listed destination must appear in primary navigation or that every proposed capability is already implemented.

The authoritative destination classification and identifiers are maintained in `screen-inventory.md`.

## 4. Web Application Navigation

The web application is JoyFund's content-rich, multipage experience.

It supports public visitors, donors, frontline personnel, institutional administrators, and platform administrators.

The web navigation must adapt to the user's current context without unnecessarily mixing public and protected areas.

### 4.1 Public Web Navigation

**Access:** Public  
**Authentication:** Not required

Public navigation must prioritize campaign discovery and donation access.

Its main responsibilities are:

- Providing access to Home.
- Providing access to Campaign Listing.
- Supporting navigation to Campaign Details.
- Making the donation action easy to identify.
- Providing access to language selection.
- Providing access to approved institutional, help, and legal information.

The primary public navigation must remain lightweight.

About JoyFund, Help Center, Privacy Policy, and Terms of Use must remain accessible through the footer rather than unnecessarily expanding the primary navigation.

The institutional and legal content structure follows the approved hybrid organization:

- About JoyFund is a standalone page when its content is approved.
- Help Center is a standalone assistance destination.
- Contact Information belongs within Help Center.
- Privacy Policy and Terms of Use remain distinct legal documents within the Legal Information group.
- Language Selection is a shared control, not an independent destination.

About JoyFund and Help Center remain conditional on approved content and product scope.

**Mandatory behavior:**

- Public campaign URLs must work independently of authentication.
- Visitors must be able to move from Campaign Listing to Campaign Details.
- Visitors must be able to initiate a donation from a campaign.
- The donation workflow must not require account creation.
- Public navigation must not expose private donor, frontline, or institutional information.
- Language selection must remain accessible throughout the public experience.
- Footer destinations must remain available without requiring users to enter an authenticated workspace.

### 4.2 Campaign Navigation

Campaign Listing and Campaign Details are public web destinations.

Campaign navigation must preserve a clear relationship between discovery, campaign information, and donation entry.

Users may reach Campaign Details through:

- Campaign Listing.
- A direct campaign URL.
- A shared link.
- A QR code or external communication channel.
- Another approved internal entry point.

Campaign Details must provide a clear path to the donation workflow.

Returning from Campaign Details to Campaign Listing should preserve relevant discovery context where practical, including search terms, filters, sorting, and pagination.

Campaign Unavailable is a contextual interface state associated with campaign access. It is not an independent navigation destination.

### 4.3 Guest Donation Navigation

**Experience:** `JF-DON-001` — Donation Workflow  
**Access:** Public / Guest  
**Authentication:** Not required  
**Platforms:** Web and Native Mobile

The donation journey is one functional workflow across web and native mobile.

Its four principal stages are:

1. Contribution.
2. Donor Information.
3. Payment.
4. Confirmation.

These stages represent temporary workflow progression, not permanent navigation destinations.

Navigation behavior must support:

- Clear progression between stages.
- An understandable indication of workflow progress.
- Returning to a previous stage where safe.
- Preserving valid information when moving backward.
- Preventing accidental loss of meaningful input.
- Distinguishing processing, pending, successful, failed, and uncertain payment outcomes.
- Providing safe recovery without encouraging duplicate payment submission.

The workflow must not introduce mandatory account creation as an additional stage.

Optional account creation may be offered after a successful donation. It must not interrupt, invalidate, or replace the donation confirmation experience.

Receipt access must not depend on account creation.

Guest recurring contribution management requires a secure access mechanism. Its exact interaction model remains subject to validation. It must not be treated as a normal public navigation destination before the access and verification model is approved.

### 4.4 Authenticated Donor Web Navigation

**Access:** Authenticated donor  
**Role:** `DONOR`  
**Platform:** Web

The donor workspace provides access to personal giving information and account-related capabilities.

Its four principal destinations are:

- Donor Overview — `JF-DAC-001`.
- My Donations — `JF-DAC-002`.
- Recurring Contributions — `JF-DAC-004`.
- Account Settings — `JF-DAC-009`.

The navigation must distinguish between:

- Personal donation information.
- Recurring financial commitments.
- Account management.
- Public campaign discovery.

Public Campaign Listing and Campaign Details remain shared public destinations. Authenticated donors must be able to access them without a separate donor-specific campaign navigation area.

When a donor opens a public campaign from the authenticated workspace, the application must preserve the authenticated session and relevant navigation context.

Within My Donations:

- Individual Donation Details remain contextual views of the donation history.
- They do not require a separate primary navigation destination.

Within Recurring Contributions:

- Contribution Details are contextual views.
- Modification is a contextual workflow.
- Cancellation is a contextual workflow.
- Cancellation Confirmation is an interface state.

These interactions must not become independent primary navigation destinations by default.

Account Settings groups the relevant profile, language, notification, and security capabilities. Their final availability remains subject to product and backend validation.

### 4.5 Social Worker Web Navigation

**Access:** Authenticated and authorized user  
**Role:** `SOCIAL_WORKER`  
**Platform:** Web

The Social Worker navigation must prioritize assigned operational work and authorized records.

Its principal destinations are:

- Frontline Overview — `JF-FRO-001`.
- Assigned Work — `JF-FRO-002`.
- Operational Record — `JF-FRO-003`.
- Frontline Account — `JF-FRO-007`.

Assigned Record Details are contextual views within Assigned Work.

Authorized Beneficiary Information and Operational Activity History remain contextual sections within Operational Record. They are not independent navigation destinations.

The navigation must:

- Keep operational tasks distinct from donor-facing functionality.
- Respect institutional and assignment boundaries.
- Avoid displaying unrelated donor account destinations.
- Avoid exposing beneficiary information through public navigation or unauthorized search suggestions.
- Preserve context when moving between assigned work and related operational records.
- Provide a clear return path to the relevant operational workspace.

The exact operational information and actions must remain aligned with validated Social Worker responsibilities and backend permissions.

### 4.6 Receptionist Web Navigation

**Access:** Authenticated and authorized user  
**Role:** `RECEPTIONIST`  
**Platform:** Web

The Receptionist navigation must expose only the responsibilities explicitly authorized for this role.

Its principal destinations are:

- Receptionist Overview — `JF-REC-001`.
- Authorized Operations — `JF-REC-002`.
- Receptionist Account — `JF-REC-004`.

Operation or Record Details remain contextual views within Authorized Operations.

Receptionists must not automatically inherit Social Worker or Hospital Administrator navigation.

The exact tasks, records, and available actions remain subject to validation against actual receptionist workflows and backend permissions.

### 4.7 Hospital Administrator Web Navigation

**Access:** Authenticated and authorized user  
**Role:** `HOSPITAL_ADMIN`  
**Platform:** Web

The Hospital Administrator navigation must remain institution-scoped.

Its principal destinations are:

- Institutional Overview — `JF-HAD-001`.
- Institutional Operations — `JF-HAD-002`.
- Institutional Account — `JF-HAD-005`.

Authorized Operational Records and Record Details remain contextual views within Institutional Operations.

The navigation must not imply unrestricted access to other institutions, all beneficiaries, or platform-wide information.

The exact institutional capabilities must be validated against the user's institutional context and backend authorization rules.

### 4.8 Platform Administrator Web Navigation

**Access:** Authenticated and authorized user  
**Role:** `SYSTEM_ADMIN`  
**Primary platform:** Web

The Platform Administrator navigation must remain separate from public, donor, frontline, and institution-specific environments.

Its principal destinations are:

- Platform Overview — `JF-SAD-001`.
- Platform Administration — `JF-SAD-002`.
- Audit and Oversight — `JF-SAD-005`, conditional.
- Administrator Account — `JF-SAD-006`.

Management views, administrative records, and platform configuration may appear as contextual views within Platform Administration only if their corresponding capabilities are validated.

Audit and Oversight remains conditional until its scope, data, and backend support are confirmed.

The `SYSTEM_ADMIN` role must not automatically imply unrestricted access to sensitive beneficiary or institutional information.

Privileged access must remain subject to explicit authorization policies and appropriate audit requirements.

## 5. Native Mobile Application Navigation

The native mobile application serves two primary audiences:

1. Donors, as the primary audience.
2. Authenticated Frontline users, as the secondary audience.

It must not reproduce the web navigation structure mechanically.

Mobile navigation must prioritize frequent actions, short navigation paths, clear screen context, and platform conventions.

### 5.1 Public and Guest Mobile Navigation

**Access:** Public / Guest  
**Authentication:** Not required

The public mobile experience must provide access to:

- Campaign Discovery — `JF-MOB-002`.
- Campaign Details — `JF-MOB-003`.
- Donation Workflow — `JF-DON-001`.
- Language Selection as a shared control.
- Sign In and Registration through shared authentication experiences.

Campaign Listing is included within Campaign Discovery.

Campaign Details is reached from discovery or through a direct campaign link.

The native application shell — `JF-MOB-001` — provides the structural environment and is not an independent content destination.

Public users must be able to discover campaigns and complete guest donations without mandatory registration.

### 5.2 Authenticated Donor Mobile Navigation

**Access:** Authenticated donor  
**Role:** `DONOR`  
**Platform:** Native Mobile

The donor mobile experience must prioritize frequent giving-related tasks.

Its distinct authenticated destination is Donor Home — `JF-MDO-001`, together with the following donor destinations:

- My Donations — `JF-MDO-004`.
- Recurring Contributions — `JF-MDO-006`.
- Account Settings — `JF-MDO-010`.

Campaign Discovery and Campaign Details are shared with the public mobile experience:

- Campaign Discovery — `JF-MOB-002`.
- Campaign Details — `JF-MOB-003`.

They must not be duplicated as separate donor-specific destinations.

Authentication may enable additional actions or contextual information within the shared campaign experiences. It must not create a second campaign navigation hierarchy.

The previous identifiers `JF-MDO-002` and `JF-MDO-003` are consolidated into `JF-MOB-002` and `JF-MOB-003`. Their retirement and mapping must remain documented in the screen inventory.

The final primary navigation arrangement must be validated against donor task frequency and usability. Not every available destination must appear in the bottom navigation.

Within My Donations, individual Donation Details remain contextual views.

Within Recurring Contributions, contribution details, modification, cancellation, and cancellation confirmation remain contextual views or workflows.

Account Settings groups profile, language, notification, and security capabilities using native navigation patterns.

### 5.3 Frontline Mobile Navigation

**Access:** Authenticated and authorized user  
**Role:** `SOCIAL_WORKER`  
**Platform:** Native Mobile

The mobile frontline experience must provide a role-aware environment separate from the donor experience.

Its principal destinations are:

- Frontline Home — `JF-MFR-001`.
- Assigned Work — `JF-MFR-002`.
- Operational Record — `JF-MFR-003`.
- Frontline Account — `JF-MFR-006`.

Assigned Record Details remain contextual views within Assigned Work.

Authorized Beneficiary Information and Operational Activity History remain contextual sections within Operational Record.

The mobile navigation must prioritize:

- Quick access to assigned work.
- Clear record context.
- Readability in field conditions.
- Safe handling of sensitive information.
- Appropriate recovery from network interruptions.
- Backend-enforced authorization.

The native application must not expose operational capabilities merely because equivalent functionality exists on the web.

The exact mobile frontline destinations and workflows remain subject to validation.

### 5.4 Mobile Navigation Patterns

The following patterns may be used where they serve the information architecture and platform conventions.

| Pattern                  | Appropriate use                                                            |
| ------------------------ | -------------------------------------------------------------------------- |
| Bottom navigation        | Switching between a small number of frequent, independent destinations     |
| Stack navigation         | Moving progressively into details or nested workflows                      |
| Top-level screen header  | Communicating the current destination and providing contextual actions     |
| Tabs                     | Switching between closely related views within one destination             |
| Modal presentation       | Focused temporary interactions that do not require a permanent destination |
| Drawer or secondary menu | Accessing less frequent destinations when justified                        |

A bottom navigation bar must not become a container for every application feature.

Its final destinations must be selected according to user priorities and validated mobile information architecture.

The same product capability may use different web and native navigation patterns without creating different business rules or unnecessary duplicate experiences.

## 6. Role-Aware Navigation

Navigation visibility must reflect the authenticated user's identity, authorized roles, institutional context, and available permissions.

### 6.1 Navigation Environments

| User context          | Navigation environment                  |
| --------------------- | --------------------------------------- |
| Public visitor        | Public experience                       |
| Guest donor           | Public experience and Donation Workflow |
| Authenticated `DONOR` | Public experience and Donor Workspace   |
| `SOCIAL_WORKER`       | Authorized Frontline Workspace          |
| `RECEPTIONIST`        | Authorized Receptionist Workspace       |
| `HOSPITAL_ADMIN`      | Authorized Institutional Administration |
| `SYSTEM_ADMIN`        | Authorized Platform Administration      |

This table defines intended navigation environments, not a complete authorization matrix.

### 6.2 Navigation Visibility Rules

The interface must:

- Avoid displaying destinations irrelevant to the user's authorized context.
- Avoid presenting unauthorized actions as available.
- Avoid implying access to records the user cannot retrieve.
- Respond appropriately to expired permissions or changed access.
- Update the navigation environment when the authenticated context changes.

Hiding a navigation item does not provide security.

Every protected destination, record, and operation must be independently authorized by the backend.

### 6.3 Multiple-Role Support

The product must not assume that every account has exactly one role.

If multiple-role accounts are supported, the application may provide a way to identify or switch between authorized work contexts.

A role or workspace switcher must only be introduced after the underlying identity and authorization model has been validated.

Switching contexts must:

- Preserve the authenticated identity.
- Apply the permissions of the selected context.
- Prevent unauthorized access through previously open routes.
- Update the navigation environment.
- Avoid accidental mixing of donor, institutional, and frontline information.

Multiple-role support and the corresponding role-switching behavior remain subject to product and backend validation.

### 6.4 Unauthorized Destinations

When a user opens a destination they are not authorized to access, the application must provide a safe and understandable response.

Depending on the context, this may involve:

- Displaying an Access Denied state.
- Returning the user to an authorized destination.
- Redirecting to an appropriate workspace when the user's session and permissions allow it.

The application must not reveal sensitive information through error messages, route metadata, or navigation labels.

## 7. Cross-Platform Navigation and Deep Linking

JoyFund must support reliable navigation from external entry points and between web and native mobile experiences.

### 7.1 Direct Campaign Access

Public campaign links are important entry points.

A user must be able to access a campaign through:

- A shared URL.
- A QR code.
- A link received through a communication channel.
- Campaign Discovery.
- Another approved public entry point.

The destination must open the intended public campaign without requiring authentication.

### 7.2 Native Deep Links

Where native deep linking is supported, recognized public campaign links should resolve to the corresponding mobile Campaign Details experience.

Examples include:

- A campaign link opening its matching Campaign Details screen.
- A campaign discovery link opening Campaign Discovery.
- A donation-related link opening the appropriate public donation context.

If the native application cannot resolve a link, the application must provide a reliable fallback to the corresponding public web experience where available.

### 7.3 Protected Deep Links

Account-related and operational deep links must undergo normal authentication and authorization checks.

Deep links must never bypass:

- Authentication requirements.
- Role restrictions.
- Institutional boundaries.
- Record-level permissions.
- Sensitive information access controls.

An expired or invalid protected link must not reveal private information.

### 7.4 Context Preservation

Where technically practical, navigation between platforms should preserve relevant non-sensitive context, including:

- Campaign identifier.
- Intended public destination.
- Selected language.
- Safe navigation context.

Authentication tokens, payment credentials, and sensitive beneficiary information must never be embedded in ordinary public URLs.

## 8. Navigation State and Behavior

Navigation must communicate the user's current location and support predictable transitions.

### 8.1 Current Location Awareness

Depending on the platform and navigation depth, the current location may be communicated through:

- Active navigation item.
- Screen title.
- Breadcrumbs.
- Selected tab.
- Contextual header.
- Workflow progress indicator.

The current destination must not rely exclusively on color to communicate its active state.

### 8.2 Back Navigation

Back navigation must follow platform-appropriate conventions.

On the web:

- Browser back and forward navigation must behave predictably.
- Internal navigation should preserve relevant query parameters and state where appropriate.
- Breadcrumbs may be used in sufficiently deep administrative or operational environments.

On mobile:

- Native back gestures and controls should follow platform conventions.
- Back navigation must respect the navigation stack.
- Users should not lose meaningful form data when returning to a previous screen.
- Modal dismissal must not accidentally interrupt an active financial operation.

Leaving a payment-processing context must not create uncertainty about whether a transaction has been completed.

### 8.3 Breadcrumbs

Breadcrumbs may be used on web interfaces where they meaningfully communicate hierarchical location.

They are particularly relevant to sufficiently complex administrative or operational areas.

Breadcrumbs must:

- Reflect the actual information hierarchy.
- Use clear and concise labels.
- Provide valid navigation destinations.
- Remain understandable in French and English.
- Avoid exposing sensitive record information unnecessarily.

Breadcrumbs are generally not a primary navigation pattern for native mobile.

### 8.4 Tabs and Local Navigation

Tabs should organize closely related content within the same destination.

They must not be used as a substitute for global navigation.

Tabs must have clear labels, accessible selected states, and predictable behavior.

Search, filtering, sorting, and pagination are local navigation aids within their relevant information domains. They must preserve useful context where practical and respect authorization boundaries.

### 8.5 External Navigation

Links to external services must be distinguishable from internal navigation.

This is particularly important for payment-provider interactions and other external workflows.

When users leave JoyFund:

- The destination should be clear.
- Relevant transaction context should be preserved where safe.
- Returning users should receive a meaningful status or recovery state.
- Leaving the application must not be interpreted as proof of payment success or failure.

## 9. Language Selection and Navigation

French and English are mandatory product languages from launch.

Language selection is a shared navigation control rather than an independent page.

### 9.1 Selector Placement

The language selector should be accessible from:

- Public web navigation.
- Relevant authenticated web navigation.
- Public mobile navigation.
- Authenticated mobile settings or another appropriate persistent location.

Its placement must respect the conventions of each platform.

Institutional and legal footer destinations must also remain available in the supported languages where translated content exists.

### 9.2 Language Switching

Changing the interface language must not unexpectedly reset the user's navigation context.

Where possible, the application should preserve:

- Current public destination.
- Current campaign.
- Relevant navigation state.
- Safe form progress.
- Authenticated session.
- Current authorized operational context.

Language switching must not trigger payment submission, recurring contribution cancellation, or another financial operation.

### 9.3 Localized Navigation Labels

Navigation labels, tooltips, breadcrumbs, accessibility names, empty states, and related feedback must be available in French and English.

Labels must use centralized localization resources rather than hardcoded strings.

Translations must preserve the meaning and purpose of each destination.

## 10. Authentication and Session-Aware Navigation

Navigation must respond appropriately to authentication state without restricting public access unnecessarily.

### 10.1 Public and Guest Access

Unauthenticated users must retain access to public destinations.

Guest donation workflows must not be interrupted by mandatory registration.

Optional account creation after donation must preserve the donation confirmation and other relevant context.

Guest recurring contribution management must use an approved secure access mechanism. OTP, a time-limited secure link, or another validated method may be considered, but the final mechanism is not established by this navigation model.

### 10.2 Authenticated Access

Authenticated users should enter the navigation environment corresponding to their authorized context.

The application must distinguish between:

- Unauthenticated users.
- Authenticated donors.
- Authenticated Social Workers.
- Receptionists.
- Hospital Administrators.
- System Administrators.

The availability of each destination must follow the user's actual permissions.

### 10.3 Authentication Experiences

The following authentication experiences are shared across web and native mobile:

- Sign In — `JF-AUT-001`.
- Registration — `JF-AUT-002`.
- Password Recovery — `JF-AUT-003`.
- Password Reset — `JF-AUT-004`.
- Optional Account Creation After Donation — `JF-AUT-007`.
- Guest Contribution Access — `JF-AUT-008`.

Their business logic and authorization requirements remain shared. Their layouts and interaction patterns may differ by platform.

Authentication Confirmation is a contextual state, not a separate navigation destination.

Session Expired is represented by the shared system state `JF-SYS-008`.

### 10.4 Expired Sessions

When a session expires:

- Protected destinations must no longer be accessible.
- Public campaign browsing must remain available.
- The user must receive a clear explanation when authentication is required.
- Relevant non-sensitive navigation intent may be preserved where safe.
- Sensitive information must not remain exposed through cached or previously rendered protected screens.

### 10.5 Logout

Logout must terminate the authenticated application context.

After logout:

- Privileged navigation must no longer be available.
- Protected destinations must require authentication again.
- Previously opened protected screens must not remain accessible through ordinary navigation.
- The user should return to an appropriate public destination.

## 11. Navigation and Security

Navigation must operate within JoyFund's authentication, authorization, and privacy architecture.

The following requirements are mandatory:

1. Navigation visibility must never be treated as an authorization decision.
2. Backend permissions must be checked for every protected resource and operation.
3. Deep links must not bypass authentication or authorization.
4. Sensitive beneficiary information must not appear in public navigation.
5. Search and navigation suggestions must respect access boundaries.
6. Role or context changes must trigger appropriate navigation updates.
7. Logout and session expiration must invalidate access to protected destinations.
8. External links must not expose sensitive tokens or personal data.
9. Administrative navigation must reflect institutional and platform access boundaries.
10. Navigation error states must not reveal private system information.
11. Payment navigation must not encourage duplicate submission while a transaction outcome is unresolved.
12. Navigation must not imply that cancellation of future recurring contributions refunds transactions already executed.

The navigation experience must remain consistent with the privacy, authentication, and authorization requirements defined in `11-security-and-trust/`.

## 12. Accessibility Requirements

Navigation must be accessible across web and native mobile platforms.

### 12.1 Web Accessibility

The web application must provide:

- Semantic navigation landmarks.
- Keyboard-accessible navigation controls.
- Visible keyboard focus.
- Meaningful link names.
- Accessible active and selected states.
- Logical focus order.
- Appropriate heading hierarchy.
- Screen-reader-compatible menus and expandable navigation.
- Sufficient contrast for labels and indicators.
- Clear focus management when navigation changes.

### 12.2 Mobile Accessibility

The native application must provide:

- Accessible labels for navigation controls.
- Appropriate touch target sizes.
- Clear selected states for assistive technologies.
- Logical navigation order.
- Screen-reader support.
- Predictable back behavior.
- Support for system accessibility settings.
- Appropriate focus handling when presenting or dismissing modal navigation.

Navigation must not depend solely on icons without accessible labels or another clear means of identification.

## 13. Navigation Failure and Recovery

Navigation failures must be handled in a way that preserves user confidence and prevents accidental data loss.

Relevant situations include:

- Invalid routes.
- Unavailable destinations.
- Expired sessions.
- Unauthorized access.
- Broken deep links.
- Network interruptions.
- Interrupted workflows.
- Missing or deleted records.

The application should provide:

- A clear explanation of the issue.
- A safe alternative destination where appropriate.
- A retry action when the failure may be temporary.
- Preservation of relevant non-sensitive context.
- Protection against duplicate financial actions.

For payment-related navigation, the application must distinguish an unknown transaction outcome from a confirmed failure.

Users must not be encouraged to submit the same payment again before the transaction state has been resolved.

The shared state definitions are maintained in `screen-inventory.md`.

## 14. Navigation Governance and Validation

The navigation model must remain aligned with the approved sitemap and screen inventory.

The following items require validation before the corresponding navigation behavior is treated as final.

| ID      | Validation item                     | Required outcome                                                                                       |
| ------- | ----------------------------------- | ------------------------------------------------------------------------------------------------------ |
| NAV-001 | Public institutional content        | Confirm approved About JoyFund and Help Center scope and content                                       |
| NAV-002 | Legal destinations                  | Confirm Privacy Policy and Terms of Use content and access references                                  |
| NAV-003 | Public navigation labels            | Validate French and English labels and hierarchy                                                       |
| NAV-004 | Donor primary navigation            | Validate the final web and mobile navigation arrangements                                              |
| NAV-005 | Recurring contribution management   | Confirm available modification and cancellation operations                                             |
| NAV-006 | Guest recurring access              | Approve the secure access and verification mechanism                                                   |
| NAV-007 | Receptionist navigation             | Validate actual responsibilities and authorized destinations                                           |
| NAV-008 | Hospital Administrator navigation   | Validate institutional scope and available capabilities                                                |
| NAV-009 | System Administrator navigation     | Confirm platform administration modules and their hierarchy                                            |
| NAV-010 | Audit and Oversight                 | Confirm whether this is an independent destination and validate its permissions                        |
| NAV-011 | Multiple-role support               | Confirm whether accounts may hold multiple roles and whether context switching is required             |
| NAV-012 | Native frontline navigation         | Validate mobile operational destinations and workflows                                                 |
| NAV-013 | Deep linking                        | Confirm supported web-to-mobile and external link behavior                                             |
| NAV-014 | Authentication and session behavior | Validate sign-in, registration, recovery, logout, and session expiration                               |
| NAV-015 | Backend authorization               | Confirm alignment with actual endpoints, roles, institutional boundaries, and record-level permissions |

These items are validation requirements, not confirmation that the related capabilities already exist.

### 14.1 Source of Truth

The documents have distinct responsibilities:

- `sitemap.md` defines the destination hierarchy and cross-platform relationships.
- `screen-inventory.md` defines experience classifications, identifiers, and lifecycle status.
- `navigation-model.md` defines navigation behavior and access patterns.
- `route-structure.md` defines technical route organization.

If a navigation destination conflicts with the sitemap or screen inventory, the inconsistency must be resolved before implementation.

A navigation model must not introduce a new destination or identifier independently of the inventory governance process.

## 15. Relationship With Other Documents

This document belongs to the Information Architecture domain.

It must be read alongside:

- `application-architecture.md`
- `sitemap.md`
- `screen-inventory.md`
- `route-structure.md`
- `content-architecture.md`

It also depends on:

- `product-vision.md`
- `ux-vision.md`
- `product-context.md`
- `user-personas.md`
- `user-roles-and-permissions.md`
- `platform-strategy.md`
- `localization-strategy.md`
- `experience-principles.md`

Detailed screen specifications must follow the active experience identifiers and classifications maintained in `screen-inventory.md`.

## 16. Maintenance

This document must be reviewed whenever:

- A major product area is introduced or removed.
- User roles or permissions change.
- The web or mobile platform strategy changes.
- The sitemap is materially revised.
- New navigation patterns are introduced.
- Deep-link behavior changes.
- Authentication or session behavior changes.
- Localization requirements change.
- Usability or accessibility reviews identify structural navigation problems.

All significant changes must be recorded in the design system decision log and follow the governance and versioning procedures.

---

## Final Statement

JoyFund navigation must make relevant destinations understandable and accessible to the people authorized to use them.

The public experience must remain open, the donation journey must remain straightforward, and authenticated workspaces must reflect the responsibilities and permissions of their users.

The web and native mobile applications must share a coherent information architecture without sacrificing the conventions and usability requirements of their respective platforms.

Navigation must serve the user's task, preserve trust, and reinforce the clarity and integrity of the entire JoyFund experience.
