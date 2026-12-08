# Product Context

**Document:** Product Context  
**Project:** JoyFund  
**Version:** 1.0.0  
**Status:** Proposed  
**Last Updated:** December 2026  
**Applies To:** Web Application, Native Mobile Application, Shared Backend and Operational Ecosystem

---

## 1. Purpose

This document describes the environment in which JoyFund operates and the contextual factors that influence its product design, user experience, technical architecture, and operational requirements.

It establishes a shared understanding of the platform's institutional, social, operational, technological, and user-related context.

The purpose is not to define every business process or technical implementation detail. Instead, it provides the background necessary to make informed product and design decisions.

This document should be used as a reference when defining user personas, roles, permissions, information architecture, user journeys, platform behavior, and implementation priorities.

## 2. Product Overview

JoyFund is a digital donation and social support platform designed to connect people willing to contribute resources with campaigns addressing identified social and humanitarian needs.

The platform also supports authorized frontline and institutional users involved in coordinating, documenting, and managing relevant operational activities.

JoyFund brings together three complementary dimensions:

1. **Public engagement:** enabling individuals to discover campaigns and contribute without unnecessary barriers.
2. **Contribution management:** supporting one-time and recurring donations through integrated payment services.
3. **Operational coordination:** providing authorized institutional and frontline users with tools to perform their responsibilities.

The platform consists of a web application, a native mobile application, and a shared backend responsible for central business logic, data management, authentication, authorization, and integrations.

## 3. Operating Environment

### 3.1 Institutional and Social Context

JoyFund operates in a social support environment where digital contributions may support individuals, families, communities, or institutions facing specific needs.

The platform must account for the fact that campaigns can involve sensitive personal circumstances, institutional responsibilities, and public financial contributions.

Its operating environment therefore requires:

- Responsible representation of social needs.
- Appropriate handling of personal and sensitive information.
- Clear communication of campaign objectives.
- Transparent presentation of contribution information.
- Reliable coordination between public-facing and operational activities.
- Appropriate accountability for information and actions performed through the platform.

The platform must not treat social support as a purely transactional activity. Its design should reflect the human and institutional responsibilities associated with the campaigns it facilitates.

### 3.2 Geographic and Market Context

JoyFund's initial product context is Cameroon.

Product and design decisions should account for the realities of the local digital environment while maintaining an architecture capable of supporting future geographic expansion.

Relevant considerations include:

- Widespread use of mobile devices for digital services.
- The importance of mobile money in everyday financial activity.
- Differences in access to reliable internet connectivity.
- Variations in device performance and storage capacity.
- Different levels of digital literacy.
- The use of French and English in the product's operating environment.
- The need for clear and familiar payment instructions.
- The practical constraints faced by frontline users working outside traditional office environments.

These considerations should inform product decisions without assuming that every user has the same device, connectivity, language preference, or level of technical familiarity.

### 3.3 Language Context

JoyFund must support French and English from its initial release.

Bilingual support is a product requirement, not a future enhancement.

Both languages must be supported across the relevant user-facing experiences, including:

- Web interfaces.
- Native mobile interfaces.
- Forms and validation messages.
- Notifications and confirmations.
- Authentication-related messages.
- Payment instructions and transaction feedback.
- System-generated emails and other controlled communications.

Campaign content must also support translation where available, with explicit fallback behavior when a translation is missing.

The platform should avoid presenting incomplete translations as fully localized content.

## 4. Stakeholder Ecosystem

JoyFund operates through interactions between several groups with different responsibilities and expectations.

### 4.1 Donors

Donors are individuals who voluntarily contribute financial resources to campaigns.

They may:

- Discover campaigns through public browsing.
- Access campaigns through shared URLs or QR codes.
- Make one-time contributions.
- Establish recurring contributions.
- Receive contribution confirmations and receipts.
- Create an optional account.
- Review contribution activity.
- Manage eligible recurring commitments.

Donors may interact with JoyFund occasionally or regularly. The platform must support both first-time and returning users without assuming that everyone wants an account.

### 4.2 Frontline Users

Frontline users are authorized personnel involved in operational activities related to social support and institutional workflows.

Depending on their assigned responsibilities, they may need to:

- Access relevant records.
- Review information about people receiving support.
- Record operational information.
- Update assigned records.
- Coordinate activities.
- Track relevant operational progress.

Their access must be limited to the information and actions necessary for their responsibilities.

Frontline users require authenticated access and an interface designed around practical operational tasks.

### 4.3 Institutional and Administrative Users

Institutional and administrative users are responsible for appropriate oversight and management activities within the platform.

The known application roles include:

- `HOSPITAL_ADMIN`
- `RECEPTIONIST`
- `SYSTEM_ADMIN`

These roles represent distinct operational responsibilities and must not be treated as interchangeable.

The exact capabilities associated with each role must be documented in the role and permission specifications.

Administrative users may require access to:

- Operational records.
- Relevant institutional workflows.
- Campaign and contribution information within their authorization scope.
- Administrative reporting.
- User and access management, where permitted.

### 4.4 Beneficiaries

Beneficiaries are individuals receiving or being considered for social support through relevant institutional and frontline processes.

They are central to the platform's social purpose but must not be treated as ordinary public users or automatically assumed to have an account.

Their information may include sensitive personal, social, institutional, or supporting documentation.

The platform must protect their dignity, privacy, and safety through appropriate access controls and responsible information presentation.

Any future beneficiary-facing capabilities require separate product definition and approval.

### 4.5 Campaign Organizers and Institutional Stakeholders

Campaign organizers and institutional stakeholders may participate in the preparation, coordination, validation, or communication of campaigns.

Their exact responsibilities and platform permissions must be defined according to the approved organizational and operational model.

Public campaign information should be presented consistently and responsibly, regardless of the internal parties involved in its preparation.

## 5. Core Operating Relationships

JoyFund connects public fundraising activity with authorized operational processes.

The following relationships describe the product context without prescribing every underlying business workflow.

### 5.1 Public Campaign and Donor Relationship

A campaign provides the public-facing information through which potential donors understand a need and decide whether to contribute.

The donor may access the campaign directly without authentication.

A donation should remain possible without creating an account.

Optional account creation may provide additional continuity and contribution management capabilities.

### 5.2 Donor and Payment Provider Relationship

JoyFund integrates with CamPay for payment processing.

The platform initiates and manages the application-side payment experience, while the provider participates in the financial transaction process.

The interface must reflect the actual payment status returned and verified through the appropriate backend integration.

A user action, browser redirect, or payment initiation request must not be treated as proof of successful payment.

### 5.3 Frontline and Institutional Relationship

Frontline users perform operational tasks within an institutional context.

Their access may depend on:

- Assigned responsibilities.
- Institutional affiliation.
- Relevant records or cases.
- Specific operational actions.
- The sensitivity of the information involved.

These constraints must be enforced by the backend and reflected in the interface.

### 5.4 Public and Private Information Relationship

JoyFund contains both public-facing campaign information and private operational information.

These categories must remain clearly separated.

Public information may be displayed to unauthenticated users when approved for publication.

Private information must only be accessible to authenticated and authorized users under the applicable access rules.

The interface must never expose private beneficiary records merely because a campaign is publicly accessible.

## 6. Donation and Payment Context

### 6.1 Donation Models

JoyFund supports two contribution models:

**One-time contributions**

A donor makes an individual contribution without establishing an ongoing payment commitment.

**Recurring contributions**

A donor establishes an ongoing contribution commitment with a defined amount and frequency.

The intended recurring frequency at launch is weekly.

The interface must make the distinction between these models explicit before confirmation.

### 6.2 Guest Donation Model

Account creation is optional.

The platform must support a complete guest donation experience, including access to a campaign, contribution selection, necessary donor information, payment, and confirmation.

Guest donors must not be forced through registration or account authentication as a condition of contributing.

Where recurring contribution management requires identity verification, an appropriate secure mechanism must be provided independently of mandatory account creation.

### 6.3 Payment Provider Context

CamPay is the intended payment provider.

The target payment methods are:

- MTN Mobile Money.
- Orange Money.
- Bank cards.

These are intended capabilities, not a guarantee that every method or transaction scenario is already available in the provider's current configuration.

The product must adapt to verified provider capabilities.

The following areas require technical and operational validation:

- Card payment availability.
- Automated weekly recurring payment support.
- Payment authorization and renewal behavior.
- Provider callbacks and transaction status verification.
- Failure and retry behavior.
- Refund capabilities and procedures.
- Transaction reconciliation.
- Guest recurring contribution management.

The user interface must not promise a payment method or automated behavior that has not been confirmed.

### 6.4 Financial Reliability

Donation and payment operations require a high level of correctness.

The system must account for:

- Duplicate submission attempts.
- Delayed provider responses.
- Uncertain transaction outcomes.
- Pending payments.
- Failed payments.
- Successful payments.
- Reconciliation between provider and platform records.
- Secure recurring commitment updates and cancellations.

Idempotency and backend verification are essential to preventing duplicate or incorrectly recorded financial operations.

A cancellation of future recurring contributions must remain distinct from a refund of a completed transaction.

## 7. Operational and Data Context

### 7.1 Data Categories

JoyFund handles different categories of information, including:

**Public campaign information**

Information intentionally made available to the public to explain a campaign and facilitate contributions.

**Donor information**

Information required for contribution processing, receipts, communication, account management, or other legitimate product functions.

**Financial transaction information**

Records describing payment attempts, transaction references, amounts, payment methods, statuses, and relevant processing events.

**Operational information**

Information used by authorized frontline and institutional personnel to coordinate and document relevant activities.

**Beneficiary information**

Personal and potentially sensitive information relating to individuals receiving or being considered for support.

**Administrative and security information**

Information used to manage accounts, permissions, system activity, security events, and operational accountability.

These categories have different access and retention requirements. They must not be treated as a single unrestricted information domain.

### 7.2 Data Sensitivity

Beneficiary information and supporting documents require particular protection.

The platform should apply:

- Least-privilege access.
- Role-based access control.
- Contextual access restrictions.
- Appropriate authentication.
- Secure data transmission and storage.
- Auditable access to sensitive operations.
- Privacy-conscious logging and notifications.

The design system must avoid encouraging the unnecessary display or collection of sensitive information.

### 7.3 Data Accuracy and Accountability

Information displayed to users must reflect the most reliable available system state.

This is particularly important for:

- Donation totals.
- Campaign progress.
- Transaction statuses.
- Recurring contribution status.
- Operational record updates.
- Institutional reporting.

The interface must distinguish verified information from pending, estimated, incomplete, or unavailable information.

## 8. Technical and Platform Context

### 8.1 Shared Backend

JoyFund uses a shared backend to support the web and native mobile clients.

The backend is responsible for central business logic, data management, authentication, authorization, payment integration, and other shared services.

Client applications must not independently redefine financial rules, permissions, or authoritative operational states.

### 8.2 Web Application

The web application provides a comprehensive interface for public users, donors, frontline-related workflows where applicable, and administrative users.

It must support responsive layouts across desktop, tablet, and mobile browsers.

The web experience is particularly appropriate for information-rich workflows and administrative activities.

### 8.3 Native Mobile Application

The mobile direction is native application development for iOS and Android.

The mobile application primarily serves donors and secondarily serves authenticated frontline users.

It must provide platform-appropriate interaction patterns and prioritize the tasks most relevant to each user group.

The mobile application should consume shared backend services rather than introducing a separate source of business logic.

### 8.4 Connectivity and Device Constraints

The product must account for inconsistent network conditions and differences in device capabilities.

Design and implementation should consider:

- Efficient data loading.
- Appropriate image optimization.
- Clear network and loading states.
- Safe handling of interrupted requests.
- Session expiration and recovery.
- Protection against duplicate submissions.
- Reasonable performance on mid-range and lower-capability devices.

Offline functionality must not be assumed for financial operations or sensitive workflows unless explicitly designed, validated, and approved.

## 9. Trust, Safety, and Responsibility Context

JoyFund's operating environment requires particular attention to trust because the platform combines public fundraising, financial transactions, and sensitive social information.

The following expectations apply across the product:

- Campaign information must be responsibly presented.
- Public claims must be supported by appropriate information.
- Donor commitments must be explicit.
- Payment outcomes must be accurately communicated.
- Sensitive information must remain protected.
- Access must be limited to authorized users.
- Significant actions must be appropriately traceable.
- Notifications must avoid disclosing private information.
- User interfaces must not exploit vulnerability or create misleading urgency.

Trust must be supported by product behavior, operational processes, technical controls, and consistent communication.

## 10. Contextual Constraints and Product Implications

The operating environment creates several important design and engineering constraints.

| Contextual factor                 | Product implication                                                       |
| --------------------------------- | ------------------------------------------------------------------------- |
| Public campaign access            | Campaign discovery must not require authentication                        |
| Guest donations                   | Registration must remain optional                                         |
| Mobile money usage                | Payment flows must support familiar local payment experiences             |
| Provider capability uncertainty   | Payment options and recurring behavior must reflect verified capabilities |
| Bilingual environment             | French and English must be supported from launch                          |
| Variable connectivity             | Loading, interruption, and recovery states must be designed explicitly    |
| Sensitive beneficiary information | Access must follow least-privilege and contextual authorization           |
| Multiple operational roles        | Interfaces must reflect authorized responsibilities                       |
| Financial transactions            | Payment state and transaction correctness must be protected               |
| Different device capabilities     | Interfaces must remain responsive and efficient                           |
| Institutional accountability      | Important operational actions must be traceable                           |

These implications should inform subsequent product and design specifications.

## 11. Known Product Boundaries

The following boundaries should guide product decisions.

### 11.1 Within the Current Product Direction

- Public campaign discovery.
- Guest and registered donor experiences.
- One-time contributions.
- Recurring contribution experiences, subject to provider capability validation.
- CamPay integration.
- Donor contribution history and account capabilities.
- Authenticated frontline workflows.
- Institutional and administrative workflows.
- French and English localization.
- Responsive web experience.
- Native iOS and Android application direction.

### 11.2 Requiring Further Definition or Validation

- Exact campaign creation and approval responsibilities.
- Detailed institutional workflows.
- Full role and permission matrix.
- Guest recurring contribution verification mechanism.
- Automated recurring payment capabilities.
- Card payment availability and behavior.
- Refund and dispute handling.
- Beneficiary-facing product capabilities.
- Campaign content translation and approval workflows.
- Operational reporting requirements.
- Data retention and deletion policies.
- Offline functionality for selected operational workflows.

### 11.3 Outside the Assumptions of This Document

This document does not establish:

- New institutional responsibilities.
- Legal or regulatory compliance conclusions.
- Payment provider guarantees.
- Unconfirmed campaign verification processes.
- Unapproved beneficiary-facing services.
- Specific technical implementation decisions beyond the established platform direction.

Such decisions require appropriate product, technical, institutional, and governance review.

## 12. Implications for Design and Product Development

The context described in this document should influence all subsequent design and implementation work.

In particular:

1. Public experiences must remain accessible without authentication.
2. Donation workflows must not impose unnecessary registration or information requirements.
3. Financial interactions must prioritize correctness and transparency.
4. Recurring contribution experiences must explain ongoing commitments and management options.
5. Frontline interfaces must support real operational responsibilities.
6. Administrative interfaces must provide appropriate oversight without unnecessary information exposure.
7. Beneficiary information must be protected through both backend authorization and privacy-conscious interface design.
8. French and English must be treated as first-class product languages.
9. Web and mobile experiences must share business foundations while respecting their distinct usage contexts.
10. Performance and recovery must account for realistic connectivity and device constraints.

## 13. Relationship with Other Documents

This document provides contextual foundations for:

- `product-vision.md` — product purpose and strategic direction.
- `ux-vision.md` — desired user experience and interaction direction.
- `user-personas.md` — user characteristics, goals, and needs.
- `user-roles-and-permissions.md` — roles, responsibilities, and access boundaries.
- `experience-principles.md` — experience-level decision principles.
- `platform-strategy.md` — web and mobile responsibilities.
- `localization-strategy.md` — bilingual product requirements.
- `../02-information-architecture/` — application structure and navigation.
- `../03-user-experience/` — journeys, flows, and interaction patterns.
- `../11-security-and-trust/` — privacy, authorization, and trust requirements.
- `../12-platform-implementation/` — platform-specific implementation guidance.

Where detailed specifications are required, the relevant specialized document should define the applicable requirements.

## 14. Maintenance and Evolution

This document should be reviewed when significant changes occur in JoyFund's operating environment, stakeholder ecosystem, payment capabilities, institutional workflows, platform architecture, or geographic scope.

Updates must follow the governance and versioning procedures defined in `00-governance/`.

Changes in contextual assumptions should be reflected in the relevant product, UX, architecture, and implementation documents.

---

**End of Document**
