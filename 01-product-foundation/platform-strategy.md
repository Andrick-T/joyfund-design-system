# Platform Strategy

**Project:** JoyFund  
**Document:** Product Foundations — Platform Strategy  
**Document ID:** JF-PF-007  
**Version:** 1.0.0  
**Status:** Proposed  
**Owner:** Product / Design System  
**Applies to:** Web Application, Native Mobile Application, Shared Product Experience  
**Last Updated:** December 2026

---

## 1. Purpose

This document defines the platform strategy for JoyFund and establishes how its web and native mobile applications should coexist as parts of one coherent digital product.

It describes:

- The purpose and responsibilities of each platform.
- The primary audiences and use cases supported by each platform.
- The relationship between shared product foundations and platform-specific experiences.
- Platform-specific interaction and navigation expectations.
- Cross-platform consistency requirements.
- Functional boundaries and capability considerations.
- Design and implementation principles governing platform decisions.
- The criteria used to evaluate whether a capability belongs on web, mobile, or both.

The objective is not to reproduce the same interface across different devices. It is to deliver coherent experiences that respect the capabilities, contexts, and expectations of each platform.

## 2. Platform Strategy Statement

JoyFund will operate through two complementary client applications:

1. **Web Application:** A content-rich, multipage experience designed for public campaign discovery, donor engagement, account management, institutional operations, and administrative workflows.
2. **Native Mobile Application:** A focused, action-oriented experience designed primarily for donors and secondarily for authenticated frontline users.

Both applications will rely on the same backend and shared product rules.

They will share brand foundations, design principles, semantic design tokens, terminology, localization requirements, accessibility standards, and relevant interaction patterns.

However, they will maintain distinct navigation structures, layouts, component implementations, and interaction behaviors where required by their respective platforms.

**Strategic principle:** One product, two purposefully designed platform experiences, and one shared source of product truth.

## 3. Platform Overview

### 3.1 Web Application

The web application serves as JoyFund's primary content and institutional interface.

It should support a broad range of information needs and operational workflows through a structured, multipage experience.

Its responsibilities include:

- Public campaign discovery and exploration.
- Detailed campaign presentation.
- Guest donation journeys.
- Account-based donor experiences.
- Donor history and contribution management.
- Institutional and frontline-related web workflows where applicable.
- Administrative dashboards and operational management.
- System administration.
- Access to detailed information and supporting documentation.

The web application should prioritize:

- Information clarity.
- Strong content hierarchy.
- Efficient navigation across multiple sections.
- Responsive layouts.
- Rich information presentation.
- Search, filtering, and data exploration where appropriate.
- Productivity for operational and administrative users.

The web experience must remain usable on desktop, tablet, and mobile browsers.

A responsive web interface does not replace the native mobile application. Each serves a different interaction context.

### 3.2 Native Mobile Application

The native mobile application is designed around frequent, focused actions and mobile operating-system conventions.

Its primary audience is donors, with frontline users as a secondary audience.

Its responsibilities include:

- Discovering and following relevant campaigns.
- Making one-time donations.
- Initiating recurring contributions.
- Accessing supported donor account features.
- Managing supported recurring commitments.
- Receiving relevant notifications.
- Supporting authenticated frontline operations.
- Accessing role-appropriate operational functionality.

The mobile experience should prioritize:

- Short and focused workflows.
- Direct access to frequent actions.
- Native navigation conventions.
- Appropriate touch interactions.
- Clear feedback and transaction states.
- Efficient use of screen space.
- Accessibility features provided by mobile operating systems.
- Resilience under variable network conditions.

The mobile application should not be treated as a compressed version of the web application.

It must be designed around mobile tasks, usage contexts, and device capabilities.

### 3.3 Shared Backend

Both platforms will communicate with the same backend services.

The backend remains the authoritative source for:

- User identity and authentication.
- Role and permission enforcement.
- Campaign information.
- Donation records.
- Payment processing.
- Recurring contribution records.
- Beneficiary information.
- Institutional relationships.
- Operational workflows.
- Audit and accountability records.

The web and mobile applications must not independently implement conflicting versions of business rules.

Platform-specific interfaces may organize or present functionality differently, but they must respect the same underlying product rules and backend authorization requirements.

## 4. Platform Audience Strategy

### 4.1 Web Application Audiences

The web application supports the broadest range of JoyFund users.

| Audience                | Primary needs                                        | Platform priority                       |
| ----------------------- | ---------------------------------------------------- | --------------------------------------- |
| Public visitors         | Discover campaigns and understand their purpose      | Core                                    |
| Guest donors            | Complete contributions without authentication        | Core                                    |
| Account-based donors    | Review history and manage supported account features | Core                                    |
| Social workers          | Access and manage authorized operational workflows   | Core, subject to workflow validation    |
| Receptionists           | Perform authorized reception-related operations      | Core, subject to workflow validation    |
| Hospital administrators | Oversee authorized institutional activities          | Core, subject to workflow validation    |
| System administrators   | Manage platform-level operations                     | Primarily web                           |
| Beneficiaries           | Benefit from supported institutional services        | Not assumed to be direct platform users |

The web application should provide the information density and interaction flexibility required by these audiences.

### 4.2 Native Mobile Application Audiences

The mobile application has two principal user groups.

**Primary audience: Donors**

Donors should be able to:

- Discover campaigns.
- Access campaign information.
- Make one-time contributions.
- Initiate recurring contributions.
- Review relevant contribution information.
- Manage supported recurring commitments.
- Receive relevant updates.
- Access account-related features when authenticated.

The mobile experience must preserve guest donation access. Users should not be required to register or authenticate simply to contribute.

**Secondary audience: Frontline users**

Frontline users should be able to access the operational functionality authorized for their role.

Their mobile experience should prioritize:

- Secure authentication.
- Access to assigned or authorized records.
- Focused operational workflows.
- Efficient data entry.
- Clear task status and feedback.
- Privacy and confidentiality.
- Recovery from interrupted operations.

The exact functionality must be validated against existing backend roles, data models, API endpoints, and operational requirements.

### 4.3 Beneficiary Access

The existence of beneficiaries in JoyFund's operational ecosystem does not imply that beneficiaries require their own mobile application or direct authenticated interface.

Any future beneficiary-facing functionality must be introduced as an explicit product decision supported by validated user needs, security requirements, and operational capabilities.

Until then, beneficiary information should be accessed only through authorized institutional workflows.

## 5. Shared Foundations and Platform-Specific Experiences

JoyFund should distinguish between the foundations that must remain consistent and the presentation decisions that should adapt to each platform.

### 5.1 Shared Foundations

The following elements should be governed centrally across web and mobile:

| Foundation             | Shared expectation                                                            |
| ---------------------- | ----------------------------------------------------------------------------- |
| Brand identity         | Consistent visual identity and brand expression                               |
| Design principles      | Common human-centered and trust-oriented principles                           |
| Color semantics        | Consistent meaning for primary, secondary, success, warning, and error states |
| Typography system      | Shared typographic roles and hierarchy                                        |
| Design tokens          | Common semantic foundations with platform adaptations                         |
| Content terminology    | Consistent naming of product concepts and actions                             |
| Localization           | Complete French and English support                                           |
| Accessibility          | Shared accessibility objectives and platform-specific implementation          |
| Product rules          | Consistent donation, account, and recurring contribution rules                |
| Security principles    | Consistent privacy and authorization expectations                             |
| Feedback semantics     | Consistent meaning of loading, pending, success, failure, and cancellation    |
| Interaction principles | Predictable and understandable behavior                                       |

Shared foundations must be documented and maintained through the Design System.

### 5.2 Platform-Specific Decisions

The following elements may differ where platform conventions or user needs justify adaptation:

- Navigation structure.
- Screen composition.
- Information density.
- Layout dimensions.
- Component implementation.
- Touch and pointer interactions.
- Modal and dialog behavior.
- Form presentation.
- Gestures and transitions.
- System integration.
- Notification presentation.
- Platform-specific accessibility implementation.
- Loading and recovery behavior.

A shared design language does not require identical component implementations.

For example, a confirmation interaction may use a web dialog on desktop and a native presentation pattern on mobile while preserving the same meaning, content, and decision requirements.

## 6. Web Platform Strategy

### 6.1 Experience Direction

The web application should provide a structured and information-rich experience.

It must support users who need to explore, compare, review, manage, and oversee information across multiple sections.

The web experience should feel:

- Clear.
- Editorially structured.
- Reliable.
- Professional.
- Human.
- Efficient.
- Responsive.

The visual design should avoid unnecessary dashboard conventions, excessive cards, and decorative complexity.

### 6.2 Navigation

The web application should use navigation patterns appropriate to the user's context.

Potential patterns include:

- Public site navigation.
- Contextual section navigation.
- Role-specific application navigation.
- Side navigation for appropriate administrative workspaces.
- Breadcrumbs for hierarchical sections.
- Tabs for closely related content within a section.

Navigation should reflect actual information architecture and user tasks rather than organizational structure alone.

Authenticated workspaces should make the current user context and authorized working area understandable.

### 6.3 Information Density

The web application may present more information simultaneously than the native mobile application when doing so improves productivity and understanding.

Appropriate patterns include:

- Structured data tables.
- Detailed campaign information.
- Filtering and search.
- Multi-section forms.
- Operational summaries.
- Administrative reporting.
- Contextual information panels.

Information density must remain controlled.

A screen should not become difficult to understand simply because the available viewport is larger.

### 6.4 Responsive Behavior

The web application must adapt to different viewport sizes.

Responsive behavior should be designed according to the needs of each screen rather than achieved through indiscriminate scaling.

The design should account for:

- Desktop browser layouts.
- Tablet layouts.
- Narrow mobile browser layouts.
- Touch and pointer interaction.
- Content reflow.
- Accessible text resizing.
- Navigation adaptation.

Critical public experiences, especially campaign discovery and donation, must remain usable on mobile browsers.

### 6.5 Web-Specific Considerations

The web application should account for:

- Browser navigation and history.
- Deep links to public campaigns.
- Shareable campaign URLs.
- Direct navigation to relevant sections.
- Appropriate session handling.
- Search engine discoverability for public content where applicable.
- Browser accessibility.
- Keyboard interaction.
- Responsive content presentation.

Public campaign URLs must remain accessible without requiring authentication.

## 7. Native Mobile Platform Strategy

### 7.1 Native Direction

JoyFund's mobile direction is native application development for iOS and Android.

The implementation should follow the platform capabilities and conventions of each operating system.

The mobile application should not simply wrap the web application or reproduce its responsive layouts inside a mobile container.

The precise native technology and implementation architecture should be documented in the platform implementation section after technical evaluation.

### 7.2 Experience Direction

The mobile experience should prioritize direct action and frequent user needs.

Its primary tasks should be easy to reach without requiring users to navigate through unnecessary sections.

The experience should feel:

- Focused.
- Fast.
- Accessible.
- Predictable.
- Personal.
- Trustworthy.
- Operationally reliable.

### 7.3 Navigation

Mobile navigation should remain focused on the principal tasks and destinations relevant to the authenticated or public user context.

Potential patterns include:

- Native navigation stacks.
- Bottom navigation for a limited number of primary destinations.
- Contextual navigation within workflows.
- Native modal or sheet presentations where appropriate.
- Role-aware navigation for authenticated frontline users.

Navigation must not expose irrelevant or unauthorized destinations.

The final navigation model should be defined in the Information Architecture section.

### 7.4 Mobile Interaction

Mobile interactions should respect the conventions of iOS and Android.

The experience should account for:

- Touch targets.
- Safe areas.
- On-screen keyboards.
- System back navigation.
- Gesture expectations.
- Native input behavior.
- Permission requests.
- Operating-system accessibility services.
- Appropriate haptic and visual feedback.
- Interruptions caused by calls, notifications, or application switching.

Gestures must not be the only way to access essential actions.

### 7.5 Native Capabilities

Native device capabilities may be used where they provide clear user or operational value.

Potential capabilities include:

- Push notifications.
- Secure local credential storage.
- Biometric authentication where supported and appropriate.
- Camera access for validated operational workflows.
- QR code scanning for campaign access.
- Secure deep linking.
- Native sharing.
- Device accessibility services.

These capabilities must be introduced only when justified by product requirements, user consent, privacy considerations, and technical feasibility.

The availability of a device capability must never be treated as a replacement for backend security or authorization.

### 7.6 Mobile Network Resilience

The mobile application must account for variable connectivity and interruptions.

Design requirements include:

- Clear network-dependent operation states.
- Appropriate loading feedback.
- Safe retry behavior.
- Protection against accidental duplicate submissions.
- Preservation of user-entered information where safe.
- Explicit feedback when an operation cannot be completed.

Payment and other security-sensitive operations must always reflect authoritative backend or provider confirmation.

The application must not present locally cached or optimistic states as confirmed financial outcomes.

## 8. Cross-Platform Experience Continuity

Users should experience JoyFund as one coherent product when moving between web and mobile.

### 8.1 Shared Product Identity

The following should remain recognizable across platforms:

- Brand identity.
- Product terminology.
- Core visual language.
- Semantic status indicators.
- Content principles.
- User-facing explanations.
- Language options.
- Core task meanings.

### 8.2 Shared Business Behavior

The following product behaviors must remain consistent:

- Public campaign accessibility.
- Guest donation eligibility.
- Donation types and contribution rules.
- Recurring contribution commitments.
- Cancellation semantics.
- Account requirements.
- Payment status meanings.
- Role and authorization boundaries.
- Privacy expectations.

Platform-specific presentation must never change the underlying meaning of a business operation.

### 8.3 Cross-Platform Continuity

Where a user can access the same capability on both platforms, the product should preserve continuity of relevant information and state.

Examples include:

- A campaign opened from a shared link.
- A donor reviewing contribution history.
- A recurring commitment modified through an authorized interface.
- A user receiving a notification and opening the relevant destination.
- A frontline user accessing an authorized operational record.

The experience should not imply that information is synchronized or available across platforms until the underlying implementation supports it.

### 8.4 Deep Linking

Deep links should provide direct access to relevant destinations where supported.

Examples include:

- Public campaign URLs.
- Campaign QR codes.
- Notification destinations.
- Authenticated operational destinations.
- Relevant account-management destinations.

Deep linking must respect authentication and authorization requirements.

A public campaign link should remain publicly accessible. An operational link requiring authorization should lead users through an appropriate authentication and access-validation process.

## 9. Functional Distribution Across Platforms

The following matrix establishes the initial platform direction.

| Capability                          | Web                                  | Native mobile                                           |
| ----------------------------------- | ------------------------------------ | ------------------------------------------------------- |
| Public campaign discovery           | Primary                              | Supported                                               |
| Campaign detail pages               | Primary                              | Supported                                               |
| Guest one-time donation             | Required                             | Required                                                |
| Guest recurring donation initiation | Required                             | Required                                                |
| Account creation                    | Supported                            | Supported                                               |
| Donor authentication                | Supported                            | Supported                                               |
| Donation history                    | Required                             | Supported                                               |
| Recurring commitment management     | Required                             | Supported, subject to validation                        |
| Campaign sharing                    | Required                             | Required                                                |
| Public campaign QR access           | Supported                            | Native scanning where implemented                       |
| Donor notifications                 | Web-supported where appropriate      | Push notifications where implemented                    |
| Frontline authentication            | Required for protected workflows     | Required                                                |
| Frontline operational workflows     | Required, subject to role validation | Required, subject to workflow validation                |
| Receptionist workflows              | Required, subject to role validation | To be validated                                         |
| Hospital administration             | Primary                              | Limited role-appropriate functionality, to be validated |
| System administration               | Primary                              | Not a launch priority                                   |
| Beneficiary-facing account          | Not assumed                          | Not assumed                                             |

**Interpretation:**

- **Primary:** The platform is the principal environment for the capability.
- **Required:** The capability must be available on the platform.
- **Supported:** The capability is available when appropriate and implemented.
- **To be validated:** Final availability depends on operational requirements, backend support, and technical feasibility.
- **Not assumed:** The capability is not part of the current confirmed product direction.

This matrix defines strategic intent. It does not replace detailed screen specifications, API validation, or release planning.

## 10. Authentication and Access Strategy

Authentication requirements must be determined by the nature of the action and the sensitivity of the information involved.

### 10.1 Public Access

Public campaign discovery must not require authentication.

Visitors should be able to access campaign information directly through web URLs, QR codes, and supported mobile deep links.

### 10.2 Guest Donations

Donations must remain possible without a JoyFund account.

The same product requirement applies to web and mobile.

Guest users should be able to complete supported donation flows without being forced through account registration.

### 10.3 Authenticated Donor Features

Authentication may be required for account-specific features such as:

- Reviewing account-associated contribution history.
- Managing account profile information.
- Accessing account-specific preferences.
- Managing supported commitments associated with the account.

Guest recurring management must use a separately validated secure verification mechanism, such as OTP or a time-limited secure link.

### 10.4 Frontline Access

Frontline users must authenticate before accessing protected operational functionality.

The interface must reflect the user's authorized role and contextual access.

The backend remains responsible for enforcing all permissions.

### 10.5 Session and Authentication Consistency

Authentication and session behavior should be coherent across platforms while respecting platform-specific security mechanisms.

The detailed session lifecycle, token handling, credential storage, and authorization requirements belong in the Security and Platform Implementation documentation.

## 11. Localization Across Platforms

Both platforms must support French and English from launch.

The language experience must remain consistent in terms of meaning and functional completeness.

Requirements include:

- Equivalent essential functionality in both languages.
- Shared terminology and translation standards.
- Localized interface and system feedback.
- Appropriate language-specific formatting.
- Platform-aware text layout.
- Explicit handling of missing campaign translations.
- Consistent language preference behavior where technically supported.

The design system must not assume that French and English text occupy identical space.

Both platforms must be evaluated with realistic translated content rather than placeholder text alone.

Detailed localization behavior belongs in `localization-strategy.md`.

## 12. Accessibility Across Platforms

Accessibility objectives must be shared while implementation follows platform-specific guidance.

### Web

The web application should support:

- Semantic document structure.
- Keyboard navigation.
- Visible focus states.
- Accessible forms.
- Screen reader compatibility.
- Appropriate contrast.
- Responsive text and layout.
- Accessible feedback and error messages.

### Native Mobile

The mobile application should support:

- VoiceOver on iOS.
- TalkBack on Android.
- Accessible touch targets.
- Appropriate accessibility labels and hints.
- Logical reading and focus order.
- Dynamic text sizing where supported.
- Accessible native controls.
- Respect for operating-system accessibility settings.

Accessibility must be validated on the actual target platforms.

A shared visual token does not guarantee equivalent accessibility across web and mobile implementations.

## 13. Platform Design and Implementation Boundaries

### 13.1 What Should Be Shared

The Design System should centrally maintain:

- Brand identity definitions.
- Design principles.
- Semantic design tokens.
- Color meaning.
- Typography roles.
- Spacing foundations.
- Content and terminology standards.
- Localization requirements.
- Accessibility objectives.
- Shared interaction semantics.
- Product experience requirements.

### 13.2 What Should Remain Platform-Specific

Each platform should maintain appropriate implementation guidance for:

- Navigation.
- Layout and screen composition.
- Component architecture.
- Native or browser-specific interaction behavior.
- Responsive and adaptive behavior.
- Accessibility implementation.
- Platform-specific system integrations.
- Performance considerations.
- Platform release and testing processes.

### 13.3 Avoiding Unnecessary Duplication

A shared product concept should not require duplicated business logic simply because it appears in two applications.

For example:

- Donation eligibility must be governed by the same product rules.
- Payment status must retain the same meaning.
- Recurring cancellation must follow the same business semantics.
- Authorization must be enforced by the same backend policies.

However, the user interface used to express these operations may differ when required by platform conventions.

## 14. Platform Decision Framework

New features and significant changes should be evaluated before deciding where and how they are implemented.

The following questions should guide platform decisions:

1. Which user need does the capability address?
2. Which user roles require access?
3. How frequently will the capability be used?
4. Does it require detailed information or operational data?
5. Does it benefit from native device capabilities?
6. Does it require mobile-first access or direct interaction?
7. Does it require authentication or access to sensitive information?
8. Is it already supported by the shared backend?
9. Can the capability be implemented consistently without duplicating business logic?
10. What accessibility, privacy, performance, and maintenance implications does it introduce?

### 14.1 Platform Placement

A capability should generally be:

- **Web-first** when it requires extensive information presentation, detailed management, administrative oversight, or complex desktop-oriented workflows.
- **Mobile-first** when it supports frequent, focused actions, contextual field operations, or meaningful native device integration.
- **Cross-platform** when users have a legitimate need to access the capability across both environments.

A capability should not be implemented on both platforms solely to create feature parity.

Availability should follow user needs and product priorities.

## 15. Platform Quality and Validation

Both applications must undergo platform-specific quality evaluation.

### 15.1 Web Validation

Review should include:

- Responsive behavior.
- Browser compatibility.
- Navigation and deep linking.
- Keyboard interaction.
- Screen reader behavior.
- Form usability.
- Data presentation.
- Performance.
- Session behavior.
- Public access and guest donation flows.

### 15.2 Native Mobile Validation

Review should include:

- iOS and Android conventions.
- Navigation behavior.
- Touch interactions.
- Device accessibility.
- Permission requests.
- Application lifecycle interruptions.
- Network recovery.
- Push notification behavior.
- Deep linking.
- Secure authentication.
- Payment-state communication.

### 15.3 Cross-Platform Validation

Review should verify:

- Shared product terminology.
- Consistent business behavior.
- Correct transaction semantics.
- Localization completeness.
- Privacy and authorization boundaries.
- Design token consistency.
- Appropriate platform-specific presentation.

## 16. Open Decisions and Validation Requirements

The following items require further definition before implementation can be considered final.

| ID       | Decision or validation item          | Required outcome                                                          |
| -------- | ------------------------------------ | ------------------------------------------------------------------------- |
| PLAT-001 | Native mobile technology             | Select and document the implementation technology                         |
| PLAT-002 | Final mobile navigation              | Approve the primary navigation model                                      |
| PLAT-003 | Mobile donor feature scope           | Confirm the launch capabilities available to donors                       |
| PLAT-004 | Frontline mobile workflows           | Validate against actual operational requirements and backend capabilities |
| PLAT-005 | Receptionist mobile access           | Determine whether mobile access is necessary                              |
| PLAT-006 | Hospital administrator mobile access | Define the appropriate mobile scope                                       |
| PLAT-007 | System administrator mobile access   | Confirm whether any mobile functionality is required                      |
| PLAT-008 | Guest recurring management           | Validate secure verification and management mechanisms                    |
| PLAT-009 | Cross-platform session behavior      | Define session and account continuity requirements                        |
| PLAT-010 | Push notification capabilities       | Define notification use cases, consent, and privacy rules                 |
| PLAT-011 | Offline behavior                     | Identify operations that may safely support offline interaction           |
| PLAT-012 | QR code and deep-link behavior       | Define campaign access and authenticated destination behavior             |
| PLAT-013 | Cross-platform design token delivery | Define the technical token distribution approach                          |
| PLAT-014 | Platform-specific release strategy   | Define deployment and compatibility expectations                          |

These decisions must be recorded through the Design System governance process.

No unresolved item should be treated as an implemented or guaranteed product capability.

## 17. Relationship with Other Documents

This document is closely related to:

| Document                                                  | Relationship                                               |
| --------------------------------------------------------- | ---------------------------------------------------------- |
| `README.md`                                               | Establishes the overall product and Design System scope.   |
| `00-governance/design-system-charter.md`                  | Defines the authority and boundaries of the Design System. |
| `00-governance/design-principles.md`                      | Establishes the values guiding platform experiences.       |
| `01-product-foundations/product-vision.md`                | Defines the overall product direction.                     |
| `01-product-foundations/ux-vision.md`                     | Establishes the desired user experience.                   |
| `01-product-foundations/product-context.md`               | Describes the operating and technical environment.         |
| `01-product-foundations/experience-principles.md`         | Defines practical expectations for product experiences.    |
| `01-product-foundations/user-roles-and-permissions.md`    | Establishes the authorization context for platform users.  |
| `01-product-foundations/localization-strategy.md`         | Defines the multilingual experience requirements.          |
| `02-information-architecture/application-architecture.md` | Defines the structural organization of the applications.   |
| `12-platform-implementation/implementation-strategy.md`   | Defines implementation-level platform decisions.           |

## 18. Maintenance and Evolution

This strategy should be reviewed whenever:

- A new platform is introduced.
- The primary audience of a platform changes.
- Major functionality moves between platforms.
- Native capabilities materially change the experience.
- Backend capabilities or authorization models evolve.
- Accessibility or localization requirements change.
- Cross-platform duplication or inconsistency becomes a significant issue.

All changes must follow the established governance and versioning processes.

## 19. Final Statement

JoyFund's web and mobile applications should not compete to provide identical experiences.

They should complement each other by serving the same product vision through interfaces designed for their respective contexts.

The web application provides depth, structured information, and institutional capability.

The native mobile application provides focused access, efficient actions, and mobile-first interactions.

Both remain connected through shared product rules, a consistent design language, accessible bilingual experiences, and a common commitment to trust, dignity, and user control.

**One JoyFund product. Two purpose-built platforms. One coherent experience.**
