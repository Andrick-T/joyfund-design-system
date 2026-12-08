# Decision Log

**Project:** JoyFund Design System  
**Document:** Decision Log  
**Version:** 1.0.0  
**Status:** Proposed  
**Owner:** Design System Owner  
**Last Updated:** December 2026

---

## 1. Purpose

This document maintains a structured and traceable record of decisions that influence the JoyFund product experience, design system, platform architecture, interaction patterns, visual foundations, and implementation standards.

Its purpose is to ensure that:

- Important decisions are documented rather than retained only in discussions.
- Previously confirmed decisions are not repeatedly reopened without a valid reason.
- Design and engineering teams work from the same understanding of product requirements.
- The reasoning behind significant decisions remains accessible.
- Changes to existing decisions are evaluated for their impact on the wider product ecosystem.
- Unresolved assumptions and external dependencies remain visible.

The Decision Log is the authoritative reference for recorded design-system decisions.

It complements the Design Governance document. Governance defines how decisions are made; this document records what has been decided and why.

---

## 2. Decision Management Principles

All decisions recorded in this document must follow these principles.

### 2.1 Traceability

Every significant decision must have a unique identifier, a clear description, a rationale, and an identifiable status.

### 2.2 Explicit Status

A decision must not be presented as approved merely because it has been discussed or documented.

Product requirements confirmed by project stakeholders must be distinguished from proposals awaiting formal governance approval.

### 2.3 Consistency

New decisions must be checked against existing decisions, product requirements, design principles, and platform constraints.

### 2.4 Impact Awareness

Decisions affecting multiple platforms, user roles, payment workflows, accessibility, security, or shared design foundations must include an impact assessment.

### 2.5 Controlled Revisions

Existing decisions must not be silently overwritten. When a decision changes, the original record must remain traceable and its status must be updated.

### 2.6 Evidence-Based Decisions

Where a decision depends on technical capabilities, external providers, legal requirements, or operational constraints, the supporting evidence must be documented.

---

## 3. Decision Statuses

The following statuses are used throughout this log.

| Status       | Meaning                                                                                        |
| ------------ | ---------------------------------------------------------------------------------------------- |
| Proposed     | A recommendation has been documented but has not received formal approval.                     |
| Confirmed    | A product requirement or direction has been explicitly established by the project stakeholder. |
| Accepted     | A decision has been reviewed and formally accepted through the applicable governance process.  |
| Under Review | The decision is being reassessed because of new information, constraints, or feedback.         |
| Blocked      | The decision cannot be finalized until a dependency or external validation is resolved.        |
| Superseded   | A newer decision has replaced this one.                                                        |
| Rejected     | The proposal was reviewed and explicitly declined.                                             |

**Important distinction:** `Confirmed` records an established product direction. It does not automatically mean that the decision has completed the formal design-governance approval process.

---

## 4. Decision Categories

Each decision must be assigned to one primary category.

| Category         | Scope                                                                      |
| ---------------- | -------------------------------------------------------------------------- |
| Product          | Product vision, capabilities, functional requirements, and business rules. |
| UX               | User journeys, flows, interactions, and usability.                         |
| UI               | Visual presentation, interface composition, and component behavior.        |
| Design System    | Tokens, components, patterns, and shared foundations.                      |
| Platform         | Web, native mobile, and platform-specific behavior.                        |
| Architecture     | Client-side architecture and design-system implementation conventions.     |
| Accessibility    | Accessibility requirements and inclusive interaction standards.            |
| Localization     | Language support, translation, and localized content behavior.             |
| Security & Trust | Authentication, privacy, permissions, and sensitive information.           |
| Payments         | Donation, payment, recurring contribution, and transaction experiences.    |
| Governance       | Decision-making, documentation, and change-management procedures.          |

---

## 5. Decision Record Format

Every new decision must use the following structure.

### Decision ID

A unique identifier following this format:

`JFD-XXX`

Where `XXX` is a sequential number.

### Title

A concise description of the decision.

### Category

The primary decision category.

### Status

One of the statuses defined in this document.

### Date

The date on which the decision was established or formally reviewed.

### Context

The problem, requirement, or situation that makes the decision necessary.

### Decision

The selected direction, stated clearly and without ambiguity.

### Rationale

The reasoning behind the decision, including relevant product, UX, technical, operational, or business considerations.

### Impact

The areas of the product affected by the decision, including:

- Web application.
- Native mobile application.
- Shared design foundations.
- User journeys.
- Components and patterns.
- Accessibility.
- Localization.
- Security and privacy.
- Implementation and maintenance.

### Dependencies and Constraints

Any external validation, technical dependency, operational limitation, or assumption that could affect implementation.

### Related Documents

References to the documentation affected by or supporting the decision.

### Supersedes / Superseded By

References to previous or subsequent decisions where applicable.

---

## 6. Initial Decision Register

The following records establish the initial baseline for the JoyFund design-system project.

They distinguish confirmed product directions from proposed design-system policies and unresolved technical dependencies.

---

### JFD-001 — Bilingual Product at Launch

**Category:** Localization  
**Status:** Confirmed  
**Date:** December 2026

**Context**

JoyFund serves users who may prefer either French or English. Language support cannot be treated as a future enhancement because it affects navigation, content architecture, forms, notifications, and the overall product experience.

**Decision**

JoyFund must support French and English from its initial public launch.

Both languages must be available across the supported web and mobile experiences.

**Rationale**

Bilingual support is a fundamental product requirement. Retrofitting localization after interface implementation would introduce avoidable complexity and inconsistent experiences.

**Impact**

- All user-facing interfaces.
- Navigation and application shells.
- Forms, validation, and error messages.
- Notifications and transactional messages.
- Campaign content and related metadata.
- Design-system documentation and implementation conventions.

**Dependencies and Constraints**

Campaign content must support translation and an explicit fallback strategy. The interface must never imply that untranslated campaign content is available in the selected language.

**Related Documents**

- `01-product-foundations/localization-strategy.md`
- `09-content-and-localization/localization-rules.md`
- `09-content-and-localization/writing-guidelines.md`

---

### JFD-002 — Public Campaign Access Without Authentication

**Category:** Product  
**Status:** Confirmed  
**Date:** December 2026

**Context**

Potential donors may discover campaigns through direct links, QR codes, social media, or other external channels.

Requiring an account before viewing a campaign would introduce unnecessary friction.

**Decision**

Public campaigns must be accessible without requiring authentication or account creation.

Users must be able to open and explore a campaign directly through its public URL or QR code.

**Rationale**

Campaign discovery should be immediate and accessible. Authentication must not become a barrier between a potential donor and the information needed to make a contribution.

**Impact**

- Public navigation.
- Campaign landing pages.
- QR-code entry points.
- Campaign sharing.
- Web and mobile deep-link behavior.
- Authentication boundaries.

**Dependencies and Constraints**

Public access does not imply public access to private beneficiary records, internal operational information, or restricted documents.

Campaign visibility must be governed by its publication status and applicable access rules.

**Related Documents**

- `03-user-experience/user-journeys/public-access.md`
- `03-user-experience/user-flows/campaign-discovery.md`
- `11-security-and-trust/guest-access.md`

---

### JFD-003 — Guest Donations Without Mandatory Accounts

**Category:** Product  
**Status:** Confirmed  
**Date:** December 2026

**Context**

Potential donors should be able to contribute without completing an account-registration process.

Mandatory registration would create unnecessary friction and could discourage contributions.

**Decision**

Donations must be possible without creating a JoyFund account.

Account creation remains optional and may be offered as an additional benefit after or independently of the donation process.

**Rationale**

The donation process should prioritize the contribution itself. Account ownership must not be a prerequisite for supporting a campaign.

**Impact**

- Donation journeys.
- Donor information forms.
- Payment flows.
- Confirmation screens.
- Donation receipts.
- Recurring contribution management.
- Account creation and onboarding.

**Dependencies and Constraints**

Guest donors must still provide the minimum information required for payment processing, transaction confirmation, and applicable receipt requirements.

Guest donation records must be associated with a secure reference that allows the donor to retrieve relevant information without creating an account.

**Related Documents**

- `03-user-experience/user-journeys/guest-donation.md`
- `03-user-experience/user-flows/guest-one-time-donation.md`
- `11-security-and-trust/guest-access.md`
- `07-patterns-and-templates/donation-experience.md`

---

### JFD-004 — Donation Journey Limited to Four Main Steps

**Category:** UX  
**Status:** Confirmed  
**Date:** December 2026

**Context**

The donation process must remain straightforward, understandable, and accessible to first-time users.

Unnecessary intermediate screens and forced registration steps could negatively affect completion rates.

**Decision**

The standard donation journey must contain no more than four main steps:

1. Contribution selection: donation type, frequency, and amount.
2. Donor information: minimum required personal information.
3. Payment: selection and execution of an available payment method.
4. Confirmation: transaction result and relevant next actions.

Account creation must not become a mandatory additional step.

**Rationale**

A short and predictable donation journey reduces cognitive load and avoids unnecessary interaction barriers.

**Impact**

- Donation forms.
- Progress indicators.
- Form validation.
- Payment interfaces.
- Confirmation and receipt screens.
- Web and mobile donation experiences.

**Dependencies and Constraints**

The four-step limit applies to the main user journey. Necessary provider authentication, OTP verification, or payment authorization may occur within the relevant step.

Such requirements must not be used to introduce unnecessary account-registration screens.

**Related Documents**

- `03-user-experience/user-flows/guest-one-time-donation.md`
- `03-user-experience/user-flows/guest-recurring-donation.md`
- `07-patterns-and-templates/donation-experience.md`

---

### JFD-005 — Support for One-Time and Recurring Donations

**Category:** Product  
**Status:** Confirmed  
**Date:** December 2026

**Context**

JoyFund must support both immediate contributions and ongoing donor commitments.

Recurring contributions are an important part of the intended donation experience.

**Decision**

The product must support:

- One-time donations.
- Recurring donations.
- Weekly recurring contributions as the initial recurring frequency.

The donor must be able to identify the contribution type and frequency before confirming the payment.

**Rationale**

Recurring contributions allow donors to support campaigns continuously while maintaining a clear understanding of their financial commitment.

**Impact**

- Donation selection.
- Payment experience.
- Donor dashboards.
- Recurring contribution management.
- Transaction history.
- Notifications and confirmations.

**Dependencies and Constraints**

The actual ability to execute automatic weekly renewals depends on CamPay capabilities and the agreed payment integration.

The interface must not promise automated recurring collection until the payment architecture and provider capabilities have been validated.

**Related Documents**

- `03-user-experience/user-journeys/recurring-donation.md`
- `03-user-experience/user-flows/guest-recurring-donation.md`
- `03-user-experience/user-flows/recurring-management.md`
- `07-patterns-and-templates/recurring-donation-management.md`

---

### JFD-006 — Shared Design Foundations, Platform-Specific Experiences

**Category:** Platform  
**Status:** Confirmed  
**Date:** December 2026

**Context**

JoyFund will provide a web application and native mobile applications.

Although both products serve the same ecosystem, their interaction models, navigation conventions, screen constraints, and usage contexts differ.

**Decision**

The web and native mobile applications must share a common design foundation while maintaining platform-specific interface structures and interaction patterns.

Shared foundations include:

- Brand identity.
- Color foundations and semantic color roles.
- Typography principles.
- Spacing foundations.
- Accessibility standards.
- Localization rules.
- Core design principles.
- Shared component semantics where appropriate.

Platform-specific elements include:

- Navigation structures.
- Layout composition.
- Component dimensions.
- Interaction behavior.
- Information density.
- Native conventions.
- Screen and device adaptations.

**Rationale**

Consistency should establish a recognizable product identity without forcing different platforms into identical layouts.

**Impact**

- Design tokens.
- Component architecture.
- Navigation systems.
- Responsive behavior.
- Web and mobile implementation conventions.
- Quality assurance.

**Related Documents**

- `01-product-foundations/platform-strategy.md`
- `04-visual-foundations/spacing-and-layout.md`
- `05-design-tokens/token-architecture.md`
- `12-platform-implementation/implementation-strategy.md`

---

### JFD-007 — Native Mobile Application Strategy

**Category:** Platform  
**Status:** Confirmed  
**Date:** December 2026

**Context**

JoyFund requires a mobile experience designed for the needs of donors and frontline operational users.

The mobile product must not be treated as a simple responsive version of the web application.

**Decision**

The mobile direction is native iOS and Android applications.

The primary mobile audience is donors. Frontline users form the secondary audience.

Both audiences use the same mobile application, with role-aware access to relevant experiences.

**Rationale**

A native approach supports platform-appropriate interactions and provides a better foundation for mobile-specific capabilities.

A shared application avoids unnecessary product fragmentation while preserving role-specific workflows.

**Impact**

- Mobile information architecture.
- Navigation.
- Authentication.
- Role-aware screens.
- Native component conventions.
- Mobile-specific interaction patterns.

**Dependencies and Constraints**

The final implementation technology and technical architecture must be documented and validated separately.

The native mobile application must use the shared backend and established authorization rules.

**Related Documents**

- `01-product-foundations/platform-strategy.md`
- `02-information-architecture/application-architecture.md`
- `12-platform-implementation/mobile/architecture.md`

---

### JFD-008 — Optional Account Creation After Donation

**Category:** UX  
**Status:** Confirmed  
**Date:** December 2026

**Context**

Guest donors should not be forced to register, but registered accounts can provide additional value.

**Decision**

Account creation may be offered as an optional action after a successful donation.

The offer must not interrupt or delay the confirmation of the donation.

A registered donor account may provide access to:

- Donation history.
- Contribution tracking.
- Recurring donation management.
- Relevant notifications.
- Profile management.

**Rationale**

This approach preserves the simplicity of guest donations while allowing users to benefit from an ongoing relationship with JoyFund.

**Impact**

- Donation confirmation.
- Account onboarding.
- Donor dashboard.
- Recurring contribution management.
- Authentication interfaces.

**Dependencies and Constraints**

A guest donor must retain access to the relevant transaction confirmation and receipt even if they decline account creation.

**Related Documents**

- `03-user-experience/user-journeys/account-management.md`
- `07-patterns-and-templates/authentication-patterns.md`
- `11-security-and-trust/guest-access.md`

---

### JFD-009 — Secure Management of Guest Recurring Donations

**Category:** Security & Trust  
**Status:** Confirmed  
**Date:** December 2026

**Context**

Donors may establish recurring contributions without creating a JoyFund account.

They must nevertheless retain a secure way to review or modify their commitments.

**Decision**

Guest recurring donations must be manageable through a secure, account-independent verification mechanism.

Acceptable design directions include:

- One-time password verification.
- Secure, time-limited management links.
- Another appropriately secured verification mechanism.

The final mechanism must be validated before implementation.

**Rationale**

Donors must retain control over their recurring commitments without being forced to create an account.

**Impact**

- Recurring donation management.
- Identity verification.
- Secure links and OTP interfaces.
- Cancellation and modification flows.
- Privacy and account-independent access.

**Dependencies and Constraints**

The mechanism must prevent unauthorized access, replay, and indefinite reuse.

Sensitive information must not be exposed through URLs, notifications, or unprotected screens.

**Related Documents**

- `03-user-experience/user-flows/recurring-management.md`
- `11-security-and-trust/guest-access.md`
- `11-security-and-trust/privacy-by-design.md`

---

### JFD-010 — Immediate Cancellation of Future Recurring Contributions

**Category:** Payments  
**Status:** Confirmed  
**Date:** December 2026

**Context**

Donors must retain control over their recurring commitments.

Cancellation must be understandable and must not be deliberately hidden behind unnecessary steps.

**Decision**

Donors must be able to cancel recurring contributions immediately.

Cancellation stops future scheduled contributions according to the effective cancellation state.

**Rationale**

Donor autonomy and transparency are essential to a trustworthy donation platform.

**Impact**

- Recurring contribution management.
- Cancellation confirmation.
- Payment status.
- Donor notifications.
- Contribution history.

**Dependencies and Constraints**

Cancellation of a recurring commitment does not automatically reverse a transaction that has already been successfully executed.

The interface must distinguish between:

- Cancellation of future contributions.
- A payment already processing.
- A successfully completed payment.
- A refund request, where applicable.

**Related Documents**

- `03-user-experience/user-flows/recurring-management.md`
- `07-patterns-and-templates/recurring-donation-management.md`
- `11-security-and-trust/payment-experience.md`

---

### JFD-011 — CamPay as the Intended Payment Provider

**Category:** Payments  
**Status:** Confirmed  
**Date:** December 2026

**Context**

JoyFund requires payment capabilities suitable for its target market and intended donation workflows.

**Decision**

CamPay is the intended payment provider for the initial payment integration.

The targeted payment methods are:

- MTN Mobile Money.
- Orange Money.
- Bank cards.

**Rationale**

The selected payment direction is intended to support the payment methods relevant to JoyFund's operating environment.

**Impact**

- Payment-method selection.
- Payment forms.
- Payment processing states.
- Transaction confirmation.
- Failure and recovery experiences.
- Recurring contribution workflows.

**Dependencies and Constraints**

The following capabilities must be verified with CamPay before they are represented as available product features:

1. Current availability of each targeted payment method.
2. Bank-card support for the intended integration.
3. Support for recurring or tokenized payments.
4. Automated weekly renewal capabilities.
5. Payment status callbacks and reconciliation behavior.
6. Cancellation behavior for scheduled payments.
7. Refund capabilities and applicable constraints.

The interface must display only payment methods and operations actually supported by the active integration.

**Related Documents**

- `03-user-experience/user-flows/payment-processing.md`
- `03-user-experience/user-flows/payment-failure.md`
- `11-security-and-trust/payment-experience.md`

---

### JFD-012 — Frontline Authentication Is Mandatory

**Category:** Security & Trust  
**Status:** Confirmed  
**Date:** December 2026

**Context**

Frontline users operate within the internal JoyFund ecosystem and may access operational information or sensitive beneficiary data.

Their workflows differ fundamentally from public donor journeys.

**Decision**

Frontline users must authenticate before accessing protected operational features.

Public campaign access and guest donations do not change this requirement.

**Rationale**

Authentication establishes the identity required for protected operational workflows and provides a foundation for accountability and access control.

**Impact**

- Mobile authentication.
- Role-aware navigation.
- Frontline application shell.
- Session management.
- Protected screens.
- Access-denied and session-expiration states.

**Dependencies and Constraints**

Authentication alone does not authorize access to every operational resource.

All protected actions must also be subject to backend authorization.

**Related Documents**

- `01-product-foundations/user-roles-and-permissions.md`
- `11-security-and-trust/authentication-and-authorization.md`
- `12-platform-implementation/mobile/architecture.md`

---

### JFD-013 — Backend-Enforced Role and Resource Authorization

**Category:** Security & Trust  
**Status:** Confirmed  
**Date:** December 2026

**Context**

Different JoyFund users require different levels of access to operational features and beneficiary information.

A role-based interface alone is insufficient to protect sensitive data.

**Decision**

Beneficiary access and protected operational workflows must follow least-privilege authorization principles, combining role-based access control (RBAC) with resource- and context-based restrictions where necessary.

Authorization must be enforced by the backend for every protected operation.

The client interface may adapt to the user's role, but client-side role selection must never be treated as proof of authorization.

**Rationale**

Sensitive beneficiary information must only be accessible to authorized users acting within their permitted responsibilities and operational context.

**Impact**

- Role-aware interfaces.
- Beneficiary information displays.
- Operational workflows.
- Navigation visibility.
- Error and access-denied states.
- Sensitive document handling.

**Dependencies and Constraints**

Access decisions may depend on:

- User role.
- Assigned organization or institution.
- Assigned responsibilities.
- Resource ownership or assignment.
- Requested action.
- Data sensitivity.
- Applicable operational context.

The backend remains the authoritative source of authorization.

**Related Documents**

- `01-product-foundations/user-roles-and-permissions.md`
- `11-security-and-trust/beneficiary-data-protection.md`
- `11-security-and-trust/authentication-and-authorization.md`
- `11-security-and-trust/sensitive-information-display.md`

---

### JFD-014 — No Sensitive Beneficiary Information in Public Experiences

**Category:** Security & Trust  
**Status:** Confirmed  
**Date:** December 2026

**Context**

JoyFund campaigns may communicate beneficiary needs and progress to the public.

However, public storytelling must not expose private information or sensitive records.

**Decision**

Public campaign interfaces must display only information approved for public communication.

Private beneficiary records, protected documents, and sensitive personal details must remain restricted.

Push notifications and other external notifications must not expose sensitive beneficiary information.

**Rationale**

Trust, dignity, and privacy must be preserved throughout the fundraising and operational experience.

**Impact**

- Campaign content.
- Public beneficiary references.
- Campaign imagery.
- Notifications.
- Operational dashboards.
- Document previews and sharing.

**Dependencies and Constraints**

The distinction between public campaign information and private operational records must be maintained in both backend authorization and frontend presentation.

**Related Documents**

- `11-security-and-trust/privacy-by-design.md`
- `11-security-and-trust/beneficiary-data-protection.md`
- `11-security-and-trust/sensitive-information-display.md`

---

### JFD-015 — Public Launch Must Not Depend on Unverified Payment Capabilities

**Category:** Payments  
**Status:** Proposed  
**Date:** December 2026

**Context**

Some intended payment capabilities, particularly bank-card support and automated recurring collection, may depend on provider-specific features and contractual arrangements.

**Decision**

The product design and release documentation must distinguish confirmed payment capabilities from planned or unverified capabilities.

No payment method or recurring-payment behavior may be presented as available until the relevant integration has been validated.

**Rationale**

The interface must accurately represent the operations users can actually perform. Misrepresenting payment capabilities can create failed expectations and undermine trust.

**Impact**

- Payment-method selection.
- Recurring contribution setup.
- Payment confirmation.
- Error states.
- Release readiness.
- Product communication.

**Dependencies and Constraints**

Requires technical and operational validation with CamPay.

**Related Documents**

- `11-security-and-trust/payment-experience.md`
- `13-quality-assurance/release-readiness.md`

---

## 7. Open Decisions and Validation Register

The following items require further investigation or formal definition.

They must not be treated as approved product capabilities until the relevant evidence and decisions are recorded.

| ID       | Topic                                    | Current Status | Required Action                                                                                 |
| -------- | ---------------------------------------- | -------------- | ----------------------------------------------------------------------------------------------- |
| OPEN-001 | CamPay bank-card support                 | Blocked        | Confirm availability, integration requirements, and transaction behavior.                       |
| OPEN-002 | Automated weekly recurring payments      | Blocked        | Validate tokenization, recurring collection, scheduling, and provider restrictions.             |
| OPEN-003 | Guest recurring verification             | Proposed       | Select and validate the secure verification mechanism.                                          |
| OPEN-004 | Final mobile implementation architecture | Proposed       | Document and approve the native implementation approach.                                        |
| OPEN-005 | Campaign translation fallback            | Proposed       | Define language fallback and content-availability behavior.                                     |
| OPEN-006 | Receipt requirements                     | Proposed       | Confirm receipt content, delivery channels, and applicable operational or legal requirements.   |
| OPEN-007 | Refund experience                        | Proposed       | Define supported refund scenarios and the relationship with completed transactions.             |
| OPEN-008 | Brand identity foundations               | Proposed       | Inventory official brand assets before approving colors, typography, and visual specifications. |

Open decisions must be reviewed as their dependencies are resolved.

---

## 8. Recording New Decisions

When a new product or design-system decision is made:

1. Determine whether it requires a permanent decision record.
2. Check existing decisions for conflicts or dependencies.
3. Assign the next available `JFD-XXX` identifier.
4. Complete the decision record template.
5. Identify affected documentation and implementation areas.
6. Assign the appropriate status.
7. Obtain approval according to the Design Governance process where required.
8. Update the register and relevant documents.

Minor implementation details that do not establish a lasting product or design-system direction do not necessarily require a dedicated decision record.

---

## 9. Revising Existing Decisions

A decision may be revisited when:

- New technical information invalidates an earlier assumption.
- A product requirement changes.
- User research identifies a significant usability problem.
- Accessibility or security requirements require a different approach.
- A platform limitation makes the original decision impractical.
- A formally approved exception is necessary.

A revision must include:

- The original decision identifier.
- The reason for reconsideration.
- New evidence or constraints.
- The proposed replacement decision.
- The impact on related documents and implementation.
- The approval status.

When a decision is replaced, its status must become `Superseded`, and the replacement decision must reference it.

Historical records must remain available for traceability.

---

## 10. Decision Review and Maintenance

The Decision Log must be reviewed:

- When major product requirements change.
- Before approving significant cross-platform changes.
- When external technical dependencies are validated.
- During major design-system releases.
- When a decision is superseded or formally rejected.

The Design System Owner is responsible for maintaining the document and ensuring that recorded decisions remain consistent with the rest of the repository.

Decisions affecting product scope, business rules, security, or payment operations must involve the appropriate product and engineering stakeholders.

---

## 11. Relationship with Other Documents

The Decision Log must remain consistent with:

- `00-governance/design-system-charter.md`
- `00-governance/design-principles.md`
- `00-governance/design-governance.md`
- `00-governance/contribution-guidelines.md`
- `01-product-foundations/`
- `03-user-experience/`
- `05-design-tokens/`
- `11-security-and-trust/`
- `12-platform-implementation/`

When a decision changes, all affected documents must be reviewed and updated.

The Decision Log records the decision; the relevant domain document explains how that decision is applied.

---

## 12. Initial Governance Note

This initial register captures product directions and constraints established during the JoyFund redesign planning process.

The `Confirmed` records represent explicitly established product requirements. They should be preserved as the working product baseline unless formally reconsidered.

The `Proposed` records represent recommendations awaiting the applicable governance approval.

The `Blocked` records identify dependencies that must be resolved before the related capabilities can be finalized or promised.

The document itself remains `Proposed` until formally adopted under the project's governance process.

---

## 13. Final Statement

The Decision Log is a living governance record, not a historical meeting transcript.

Its value lies in preserving the reasoning behind JoyFund's product and design direction, maintaining consistency across web and native mobile experiences, and ensuring that future changes are deliberate, traceable, and aligned with the platform's principles.

**No significant design-system decision should exist only in conversation when it has lasting consequences for the product.**
