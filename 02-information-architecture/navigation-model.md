# Navigation Model

**Document ID:** JF-IA-002  
**Repository Path:** `02-information-architecture/navigation-model.md`  
**Status:** Proposed  
**Version:** 1.0.0  
**Last Updated:** December 2026  
**Scope:** Web Application, Native Mobile Application

---

## 1. Purpose

This document defines the navigation model for JoyFund across its web and native mobile applications.

It establishes how users move between public experiences, donation workflows, authenticated account areas, frontline operational interfaces, and administrative environments.

The navigation model provides a consistent structural foundation while respecting the different interaction conventions, capabilities, and usage contexts of each platform.

It defines:

- Navigation principles and hierarchy.
- Public and guest navigation.
- Authenticated donor navigation.
- Frontline and institutional navigation.
- Platform administration navigation.
- Web and mobile navigation structures.
- Role-aware navigation behavior.
- Cross-platform navigation continuity.
- Deep linking and direct access.
- Navigation states, transitions, and recovery.
- Localization and accessibility requirements.

This document establishes navigation rules rather than a final list of every screen or route. Detailed destinations will be defined in the sitemap, screen inventory, and route structure.

## 2. Navigation Philosophy

JoyFund navigation must make the product understandable, predictable, and easy to use.

Users should be able to identify where they are, understand which sections are available to them, and reach their intended destination without unnecessary navigation steps.

Navigation must support the following principles:

1. **Clarity:** Navigation labels must communicate the destination or task clearly.
2. **Predictability:** Similar navigation structures must behave consistently.
3. **Role awareness:** Authenticated users must see navigation relevant to their authorized responsibilities.
4. **Public accessibility:** Public campaigns and guest donation workflows must remain accessible without authentication.
5. **Platform appropriateness:** Web and native mobile applications must use navigation patterns appropriate to their respective environments.
6. **Context preservation:** Navigation should preserve relevant user progress, filters, and workflow context whenever practical.
7. **Minimal complexity:** Navigation must not expose unnecessary destinations or duplicate access paths without a clear purpose.
8. **Accessibility:** Navigation must be usable through keyboards, assistive technologies, and touch interactions.
9. **Localization:** All navigation labels and supporting descriptions must be available in French and English.
10. **Security:** Navigation visibility must never be treated as an authorization mechanism.

Navigation should help users accomplish their objectives rather than force them to understand the internal organization of the software.

## 3. Navigation Architecture

JoyFund uses a layered navigation architecture.

### 3.1 Navigation Layers

The navigation system is organized into four complementary layers.

| Layer                        | Purpose                                                           | Examples                                                           |
| ---------------------------- | ----------------------------------------------------------------- | ------------------------------------------------------------------ |
| Primary navigation           | Provides access to major product areas                            | Campaign discovery, donor workspace, frontline workspace           |
| Secondary navigation         | Organizes destinations within a major area                        | Donation history, recurring contributions, operational records     |
| Contextual navigation        | Provides access to related information within a specific workflow | Campaign details, transaction details, beneficiary record sections |
| Local navigation and actions | Supports immediate interactions within a screen                   | Tabs, filters, pagination, back actions, form progression          |

These layers must remain conceptually distinct.

A local action should not become a primary navigation destination simply because it is visually prominent.

Similarly, a temporary workflow step should not be represented as a permanent application section.

### 3.2 Navigation Hierarchy

The general hierarchy is:

```text
Application
│
├── Public Experience
│   ├── Campaign Discovery
│   ├── Campaign Details
│   └── Donation Workflow
│
├── Donor Experience
│   ├── Donor Overview
│   ├── Donation Activity
│   ├── Recurring Contributions
│   └── Account Settings
│
├── Frontline Experience
│   ├── Operational Overview
│   ├── Assigned Work
│   └── Authorized Operational Records
│
├── Institutional Administration
│   └── Authorized Institutional Operations
│
└── Platform Administration
    └── Authorized Platform Management
```

This diagram represents logical navigation domains, not a finalized sitemap or confirmation that every listed subsection already exists in the backend.

The final destinations and their relationships must be validated against actual product requirements and backend capabilities.

## 4. Web Application Navigation

The web application is a content-rich, multipage experience intended to support public discovery, donation, account management, frontline operations, and administrative workflows.

Its navigation must accommodate different user groups without exposing an unnecessarily complex interface to everyone.

### 4.1 Public Web Navigation

Public navigation must be accessible without requiring an account or authenticated session.

Its primary responsibilities are:

- Providing access to public campaign discovery.
- Allowing visitors to open campaign details.
- Supporting direct access to individual campaigns.
- Providing access to the donation workflow.
- Making the interface language selectable.
- Providing access to relevant public information and support destinations when available.

The public navigation should remain relatively lightweight.

The donation action must be easy to identify without overwhelming campaign content or creating unnecessary visual competition.

**Mandatory behavior:**

- Public campaign URLs must work independently of authentication.
- Visitors must be able to navigate from campaign discovery to campaign details.
- Visitors must be able to initiate a donation directly from a campaign.
- The donation workflow must not require account creation.
- Public navigation must not expose private donor, frontline, or institutional information.
- Language selection must remain available throughout the public experience.

A visitor arriving through a shared campaign URL or QR code must land directly on the intended campaign rather than being redirected to registration or a generic homepage.

### 4.2 Guest Donation Navigation

The guest donation experience is a dedicated workflow entered from a campaign or another legitimate donation entry point.

It must not be treated as a separate authenticated application area.

Its navigation should focus on completing the contribution while preserving the user's understanding of the campaign and financial commitment.

The standard donation flow is limited to four main stages:

1. Contribution selection.
2. Donor information.
3. Payment.
4. Confirmation.

Navigation behavior must support:

- Clear progression between stages.
- A visible indication of workflow progress.
- Returning to a previous stage where safe.
- Preserving entered information when moving backward.
- Preventing accidental loss of valid input.
- Distinguishing payment processing from successful payment.
- Displaying an appropriate confirmation or recovery state.

The donation workflow must not introduce mandatory account creation as an additional stage.

Where account creation is offered, it must remain optional and must not interrupt the completion of the donation.

For payment operations, navigation must respect transaction state. A user must not be encouraged to repeat a payment while its outcome remains uncertain.

### 4.3 Authenticated Donor Web Navigation

Authenticated donors require access to their personal donation-related information and account settings.

The donor navigation area should provide a coherent entry point to the capabilities supported by the product.

Its logical destinations include:

- Donor overview.
- Donation history.
- Recurring contribution management.
- Relevant donation details.
- Account and profile settings.
- Notification or communication preferences, where supported.

These destinations must be finalized through the screen inventory and sitemap.

Navigation should distinguish between:

- Public campaign discovery.
- Personal donation information.
- Account management.

Public campaign discovery must remain accessible to authenticated donors. Authentication must not create an isolated environment that prevents donors from browsing public campaigns.

When a donor opens a campaign from their authenticated area, the application should preserve their session and relevant context.

### 4.4 Frontline Web Navigation

Frontline navigation is intended for authenticated operational users, particularly Social Workers.

It must prioritize operational clarity, access to authorized work, and efficient movement between relevant records.

The navigation structure should support only the operational capabilities assigned to the authenticated user.

Potential logical areas include:

- Operational overview.
- Assigned work or cases.
- Authorized beneficiary-related records.
- Relevant operational details.
- Account and session controls.

These are navigation domains, not confirmation of specific backend features or permissions.

The final navigation destinations must be validated against existing workflows, backend endpoints, authorization rules, and institutional responsibilities.

Frontline navigation must:

- Keep operational tasks distinct from donor-facing functionality.
- Avoid displaying unrelated donor account management destinations.
- Respect institutional and assignment boundaries.
- Avoid exposing beneficiary information through global navigation labels, search suggestions, or public destinations.
- Preserve context when moving between related operational records.
- Provide a clear route back to the relevant operational workspace.

The interface must not assume that every Social Worker has access to every beneficiary or institutional record.

### 4.5 Institutional Administration Navigation

Hospital Administrators require an institutional navigation environment appropriate to their authorized administrative responsibilities.

This environment must be separated conceptually from both donor and platform administration experiences.

Its navigation should expose only the institutional capabilities validated for the `HOSPITAL_ADMIN` role.

The structure may accommodate authorized institutional management, operational oversight, and relevant administrative records where these capabilities exist.

The navigation model must not assume unrestricted access to all institutions, users, beneficiaries, or operational data.

Institutional boundaries and authorization rules must determine the destinations and records available to each administrator.

### 4.6 Receptionist Navigation

The `RECEPTIONIST` role must have a role-appropriate navigation experience.

Its structure must prioritize the tasks explicitly authorized for receptionists.

The final destinations must be established after validating the actual receptionist workflows and backend permissions.

Receptionists must not automatically inherit Social Worker or Hospital Administrator navigation merely because their responsibilities may involve related operational information.

Navigation must not expose unauthorized beneficiary information or administrative actions.

### 4.7 Platform Administration Navigation

The `SYSTEM_ADMIN` experience is primarily web-based at launch.

Its navigation must remain separate from public, donor, and institution-specific navigation.

The platform administration environment should expose only the platform-level capabilities authorized for this role.

Potential logical categories include:

- Platform overview.
- Authorized platform management.
- Relevant system configuration.
- Administrative records and oversight.
- Account and session controls.

These categories must not be interpreted as confirmation that corresponding modules already exist.

The final navigation structure must be derived from the actual platform administration requirements and backend implementation.

Platform administrators must not automatically receive unrestricted access to sensitive institutional or beneficiary data simply because they have a system-level role.

Privileged access must remain subject to explicit authorization policies and appropriate audit requirements.

## 5. Native Mobile Application Navigation

The native mobile application serves two primary audiences:

1. Donors, as the primary audience.
2. Authenticated Frontline users, as the secondary audience.

It must not reproduce the web application's navigation structure mechanically.

Mobile navigation should prioritize frequent actions, immediate context, short navigation paths, and usability on smaller screens.

### 5.1 Public and Guest Mobile Navigation

The mobile application must allow unauthenticated users to:

- Discover public campaigns.
- Open campaign details.
- Initiate donations.
- Complete guest donation workflows.
- Select or change the interface language.
- Access relevant public information where available.

Account registration must not be required before accessing public campaigns or initiating donations.

The mobile experience should avoid unnecessary authentication prompts and should not make public campaign browsing dependent on an account.

Campaign links opened from external applications must resolve to the intended campaign within the mobile application when supported.

If the application cannot handle the link directly, it must provide a reliable fallback to the corresponding public web experience.

### 5.2 Authenticated Donor Mobile Navigation

The donor mobile experience should emphasize the actions and information most relevant to personal giving.

Its navigation should provide straightforward access to:

- Campaign discovery.
- Donation activity.
- Recurring contribution management.
- Relevant account settings.

The final set of primary navigation destinations must be determined through the sitemap and validated against actual mobile usage priorities.

Mobile navigation should avoid duplicating the same destination across multiple permanent navigation elements without a clear usability reason.

Frequent donor actions should be accessible without requiring users to navigate through several nested screens.

### 5.3 Frontline Mobile Navigation

Frontline users must authenticate before accessing protected operational information.

Once authenticated, the mobile application should present a role-aware navigation environment that prioritizes the user's authorized operational responsibilities.

The navigation must support:

- Access to authorized operational destinations.
- Clear distinction between operational areas.
- Context preservation when navigating between related records.
- Appropriate back navigation.
- Recovery from interrupted sessions or connectivity problems.
- Safe handling of sensitive information.

The mobile interface must not simply reuse the donor navigation with additional menu entries.

Its structure should reflect frontline tasks and the conditions under which operational users work.

The exact destinations and workflows must be validated before implementation.

### 5.4 Mobile Navigation Patterns

The following patterns may be used when appropriate:

| Pattern                  | Appropriate use                                                                            |
| ------------------------ | ------------------------------------------------------------------------------------------ |
| Bottom navigation        | Switching between a small number of major, frequently used destinations                    |
| Stack navigation         | Moving progressively into details or nested workflows                                      |
| Top-level screen header  | Communicating the current screen and providing contextual actions                          |
| Tabs                     | Switching between closely related views within one destination                             |
| Modal navigation         | Focused temporary interactions that do not require a permanent navigation destination      |
| Drawer or secondary menu | Accessing less frequent destinations when justified by the mobile information architecture |

A bottom navigation bar must not become a container for every application feature.

The number and identity of its destinations must be determined by the final mobile information architecture.

Navigation patterns must follow platform conventions and be validated on supported iOS and Android versions.

## 6. Role-Aware Navigation

JoyFund uses role-aware navigation to present a relevant interface to authenticated users.

Navigation visibility is determined by the authenticated user's identity, roles, institutional context, and available permissions.

### 6.1 Role-Based Navigation Behavior

| User context        | Navigation environment                  |
| ------------------- | --------------------------------------- |
| Public visitor      | Public navigation                       |
| Guest donor         | Public navigation and donation workflow |
| Authenticated DONOR | Public navigation and donor workspace   |
| SOCIAL_WORKER       | Authorized frontline workspace          |
| RECEPTIONIST        | Authorized receptionist workspace       |
| HOSPITAL_ADMIN      | Authorized institutional administration |
| SYSTEM_ADMIN        | Authorized platform administration      |

This table defines intended navigation environments, not a complete authorization matrix.

### 6.2 Navigation Visibility Rules

Navigation items must be displayed according to the user's authorized context.

The interface must:

- Avoid displaying destinations that are irrelevant to the user's role.
- Avoid presenting unauthorized actions as available.
- Avoid implying access to records that the user cannot retrieve.
- Provide meaningful handling for expired permissions or changed access.
- Update navigation when the authenticated context changes.

However, hiding a navigation item does not provide security.

Every protected destination and operation must be independently authorized by the backend.

### 6.3 Users With Multiple Roles

The product must not assume that every account has exactly one role.

If multiple roles are supported, the application must provide a clear way to identify or switch between authorized work contexts.

A role or workspace switcher should only be introduced when the underlying identity and authorization model supports it.

Switching contexts must:

- Preserve the authenticated identity.
- Apply the permissions of the selected context.
- Prevent unauthorized access through previously open routes.
- Update the navigation environment.
- Avoid accidental mixing of institutional and donor information.

The exact multi-role behavior remains subject to backend and product validation.

### 6.4 Unauthorized Destinations

If a user opens a destination they are not authorized to access, the application must respond appropriately.

Possible outcomes include:

- Redirecting to an authorized workspace.
- Displaying an access-denied state.
- Returning the user to a safe previous destination.

The appropriate behavior depends on whether the destination is private, whether the session remains valid, and whether the user has an alternative authorized context.

The application must not expose sensitive information through error messages or route metadata.

## 7. Cross-Platform Navigation and Deep Linking

JoyFund must support navigation continuity between external entry points, the web application, and the native mobile application.

### 7.1 Direct Campaign Access

Public campaign links are an important product entry point.

A user must be able to access a campaign through:

- A shared URL.
- A QR code.
- A link received through a communication channel.
- An internal campaign discovery destination.

The destination must open the correct public campaign without requiring authentication.

### 7.2 Deep Link Behavior

Where native deep linking is supported, the application should resolve recognized public links to their corresponding mobile destinations.

Examples include:

- Campaign links opening the corresponding campaign detail screen.
- Donation-related links opening the appropriate public or authenticated destination.
- Account-related links resolving only when the user has the required authentication and authorization.

Deep links must not bypass access controls.

Protected destinations must undergo normal authentication and authorization checks.

### 7.3 Fallback Behavior

If a deep link cannot be resolved, the application must provide a predictable fallback.

For example:

- A campaign link should fall back to the corresponding public web campaign page.
- An unsupported application route should resolve to a safe public destination or an appropriate unavailable state.
- An expired or invalid protected link should not reveal private information.

Fallback behavior must preserve the original intent whenever possible.

### 7.4 Context Preservation

Where technically practical, navigation between platforms should preserve relevant context, including:

- Campaign identifier.
- Intended public destination.
- Selected language.
- Non-sensitive navigation context.

Authentication tokens, payment credentials, and sensitive beneficiary information must never be embedded in ordinary public URLs.

## 8. Navigation State and Behavior

Navigation must communicate the user's current location and provide predictable transitions.

### 8.1 Current Location Awareness

Users should be able to identify their current position within the application.

Depending on the platform and navigation depth, this may be communicated through:

- Active navigation item.
- Screen title.
- Breadcrumbs.
- Selected tab.
- Contextual header.
- Clearly identified workflow stage.

The current destination must not rely exclusively on color to communicate its active state.

### 8.2 Back Navigation

Back navigation must follow platform-appropriate conventions.

On the web:

- Browser back and forward navigation must behave predictably.
- Internal navigation should preserve relevant query parameters and state where appropriate.
- Breadcrumbs may be used to communicate hierarchy in sufficiently deep administrative environments.

On mobile:

- Native back gestures and controls should follow platform conventions.
- Back navigation must respect the navigation stack.
- Users should not lose important form data when returning to a previous screen.
- Modal dismissal must not accidentally discard an active financial operation.

The behavior of the back action must be context-sensitive.

For example, leaving a payment-processing state must not create uncertainty about whether a transaction has been completed.

### 8.3 Breadcrumbs

Breadcrumbs may be used on web interfaces where they meaningfully communicate hierarchical location.

They are particularly relevant to complex administrative or operational areas.

Breadcrumbs should not be introduced on every page.

They must:

- Reflect the actual information hierarchy.
- Use clear and concise labels.
- Provide valid navigation destinations.
- Remain understandable in both supported languages.
- Avoid exposing sensitive record information unnecessarily.

Breadcrumbs are generally not a primary navigation pattern for the native mobile application.

### 8.4 Tabs

Tabs should organize closely related content within the same destination.

They must not be used as a substitute for global navigation.

Tabs should:

- Have clear and mutually understandable labels.
- Preserve the current destination context.
- Communicate the selected state accessibly.
- Avoid unnecessary nesting.
- Remain usable on smaller screens.

### 8.5 Search and Filtering

Where search and filtering are supported, they should be treated as navigation aids within their relevant information domain.

Search results must respect authorization rules.

Search interfaces must not expose private records or sensitive information through suggestions, autocomplete, recent searches, or result previews.

Filters should preserve their state when users navigate between relevant result and detail screens where practical.

### 8.6 External Navigation

Links to external services must be clearly distinguishable from internal navigation.

This is particularly important for payment-provider interactions and other external workflows.

Where users leave JoyFund:

- The destination should be clear.
- The application should preserve the relevant transaction context where safe.
- Returning users should receive a meaningful status or recovery state.
- The application must not assume that leaving the application means a payment succeeded or failed.

## 9. Language Selection and Navigation

French and English are mandatory product languages from launch.

Language selection is part of the navigation experience rather than an isolated settings feature.

### 9.1 Language Selector Placement

The language selector should be accessible from:

- Public web navigation.
- Relevant authenticated web navigation.
- Public mobile navigation.
- Authenticated mobile settings or other appropriate persistent locations.

Its placement must respect the visual and interaction conventions of each platform.

### 9.2 Language Switching

Changing the interface language must not unexpectedly reset the user's navigation context.

The application should preserve, where possible:

- Current public destination.
- Current campaign.
- Relevant navigation state.
- Safe form progress.
- Authenticated session.
- Current operational context.

Language switching must not trigger payment submission, cancellation, or other financial operations.

### 9.3 Translated Navigation Labels

All navigation labels, tooltips, breadcrumbs, accessibility names, empty states, and related feedback must be available in French and English.

Navigation labels must use centralized localization resources rather than hardcoded strings.

Translation must preserve the meaning and purpose of each destination.

## 10. Authentication and Session-Aware Navigation

Navigation must respond appropriately to authentication state without making public access unnecessarily restrictive.

### 10.1 Public and Guest Sessions

Unauthenticated users must retain access to public destinations.

Guest donation workflows must not be interrupted by mandatory registration.

If a user chooses to create an account after donating, the application should transition to the authenticated experience without losing the relevant donation confirmation or other appropriate context.

### 10.2 Authenticated Sessions

Authenticated users should be directed to the navigation environment corresponding to their authorized role and context.

The application must distinguish between:

- Unauthenticated users.
- Authenticated donors.
- Authenticated frontline users.
- Institutional administrators.
- Platform administrators.

### 10.3 Expired Sessions

When a session expires:

- Protected destinations must no longer be accessible.
- Public campaign browsing should remain available.
- The user should receive a clear explanation when authentication is required.
- Relevant non-sensitive navigation intent should be preserved where safe.
- Sensitive information must not remain exposed through cached or previously rendered protected screens.

### 10.4 Logout

Logout must terminate the authenticated application context.

After logout, the user should return to an appropriate public destination.

The application must not leave privileged navigation visible or allow previously opened protected screens to remain accessible through ordinary navigation.

## 11. Navigation and Security

Navigation is part of the user experience, but it must operate within the product's security architecture.

The following requirements are mandatory:

1. Navigation visibility must never be treated as an authorization decision.
2. Backend permissions must be checked for every protected resource and operation.
3. Deep links must not bypass authentication or authorization.
4. Sensitive beneficiary information must not appear in public navigation.
5. Search and navigation suggestions must respect access boundaries.
6. Role changes must trigger appropriate navigation updates.
7. Logout and session expiration must invalidate access to protected destinations.
8. External links must not expose sensitive tokens or personal data.
9. Administrative navigation must reflect institutional and platform access boundaries.
10. Navigation error states must not reveal private system information.

The navigation experience must remain consistent with the privacy, authentication, and authorization requirements defined in `11-security-and-trust/`.

## 12. Accessibility Requirements

Navigation must be accessible across web and mobile platforms.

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

### 12.2 Mobile Accessibility

The native application must provide:

- Accessible labels for navigation controls.
- Appropriate touch target sizes.
- Clear focus and selected states for assistive technologies.
- Logical navigation order.
- Screen-reader support.
- Predictable back behavior.
- Support for system accessibility settings.

Navigation must not depend solely on icons without accessible labels or other clear identification.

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

## 14. Navigation Governance and Validation

The navigation model must remain aligned with product requirements, the backend authorization model, and the final screen inventory.

The following items require validation before the navigation structure is finalized.

| ID      | Validation item                   | Expected outcome                                                  |
| ------- | --------------------------------- | ----------------------------------------------------------------- |
| NAV-001 | Public web navigation             | Approved public destinations and hierarchy                        |
| NAV-002 | Guest donation entry points       | Consistent access from campaigns and other approved entry points  |
| NAV-003 | Donor web navigation              | Validated donor destinations and hierarchy                        |
| NAV-004 | Social Worker navigation          | Navigation aligned with actual operational permissions            |
| NAV-005 | Receptionist navigation           | Validated receptionist-specific destinations                      |
| NAV-006 | Hospital Administrator navigation | Validated institutional administration structure                  |
| NAV-007 | System Administrator navigation   | Validated platform administration structure                       |
| NAV-008 | Mobile donor navigation           | Approved primary mobile destinations                              |
| NAV-009 | Mobile frontline navigation       | Approved operational navigation structure                         |
| NAV-010 | Multiple-role behavior            | Defined role and workspace switching behavior, if supported       |
| NAV-011 | Deep linking                      | Approved public and protected link resolution                     |
| NAV-012 | Navigation state preservation     | Defined behavior for forms, filters, and workflow transitions     |
| NAV-013 | Authentication transitions        | Consistent behavior for login, logout, and session expiration     |
| NAV-014 | Language switching                | Context-preserving bilingual navigation                           |
| NAV-015 | Navigation accessibility          | Verified keyboard, screen reader, and touch support               |
| NAV-016 | Backend alignment                 | Confirmed alignment with actual endpoints and authorization rules |

No navigation destination should be considered finalized solely because it appears in this document.

Final approval requires alignment with the actual product scope, backend capabilities, role permissions, and screen inventory.

## 15. Relationship With Other Documents

This document is part of the Information Architecture domain.

It must be read alongside:

- `application-architecture.md`
- `sitemap.md`
- `screen-inventory.md`
- `route-structure.md`
- `content-architecture.md`

It also depends on the product foundations defined in:

- `product-vision.md`
- `ux-vision.md`
- `product-context.md`
- `user-personas.md`
- `user-roles-and-permissions.md`
- `platform-strategy.md`
- `localization-strategy.md`

The navigation model provides the structural foundation for the sitemap and route structure.

It does not replace screen-level specifications, detailed user flows, or backend authorization policies.

## 16. Maintenance

This document must be reviewed whenever:

- A major product area is introduced or removed.
- User roles or permissions change.
- The web or mobile platform strategy changes.
- New navigation patterns are introduced.
- Deep-link behavior changes.
- Authentication or session behavior changes.
- Localization requirements change.
- Usability or accessibility reviews identify structural navigation problems.

All significant changes must be recorded in the design system decision log and follow the governance and versioning procedures.

---

## Final Statement

JoyFund navigation must make every relevant destination understandable and accessible to the people authorized to use it.

The public experience must remain open, the donation journey must remain straightforward, and authenticated workspaces must reflect the responsibilities and permissions of their users.

The web and native mobile applications must share a coherent information architecture without sacrificing the conventions and usability requirements of their respective platforms.

Navigation must ultimately serve the user's task, preserve trust, and reinforce the clarity and integrity of the entire JoyFund experience.
