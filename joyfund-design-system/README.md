# JoyFund Design System

**A unified design language and user experience framework for JoyFund's Web and Native Mobile applications.**

---

## 1. Overview

The JoyFund Design System is the central reference for the design, specification, implementation, and continuous evolution of JoyFund's digital experiences.

It establishes a consistent foundation for how JoyFund looks, feels, communicates, and behaves across its digital platforms.

The system brings together product experience principles, information architecture, visual foundations, design tokens, reusable components, interaction patterns, accessibility standards, localization guidelines, and platform-specific implementation rules.

Its purpose is to ensure that every interface and interaction contributes to a coherent, accessible, trustworthy, and user-centered product experience.

This repository serves as the **single source of truth for JoyFund's design decisions and interface specifications**.

## 2. Product Scope

The design system covers two primary client applications supported by a shared backend.

### 2.1 Web Application

The web experience is designed as a comprehensive, content-rich, multipage application.

Its experience prioritizes:

- Campaign discovery and detailed information.
- Transparency, impact reporting, and public information.
- Donor account and donation management.
- Administrative and operational workflows.
- Rich data presentation and management interfaces.
- Responsive behavior across desktop, tablet, and mobile browsers.

### 2.2 Native Mobile Application

The mobile experience is designed as a native application for iOS and Android.

It prioritizes accessibility, speed, clarity, and task completion.

Its primary audience is donors, with frontline personnel as a secondary audience.

The application provides role-aware experiences for authorized users, including:

- Public campaign discovery.
- One-time and recurring donations.
- Donation and impact tracking.
- Social worker workflows.
- Receptionist workflows.
- Hospital administration workflows.

The mobile application follows native platform conventions while maintaining JoyFund's shared visual identity and experience principles.

### 2.3 Shared Backend

Both client applications consume the same backend services and business rules.

The design system does not introduce a separate business logic layer or duplicate backend responsibilities.

Authentication, authorization, payment processing, beneficiary data access, and operational permissions remain governed by the shared backend.

## 3. Design System Objectives

The system is intended to achieve the following objectives:

1. **Consistency:** Establish a recognizable and coherent experience across all JoyFund interfaces.
2. **Usability:** Make important actions understandable, accessible, and straightforward.
3. **Trust:** Communicate financial transactions, campaign progress, and operational information transparently.
4. **Human-centered design:** Represent beneficiaries and communities with dignity, respect, and appropriate context.
5. **Reusability:** Reduce unnecessary design and development duplication through well-defined components and patterns.
6. **Accessibility:** Make the product usable by people with different abilities, devices, and interaction preferences.
7. **Localization:** Support French and English as first-class product languages from launch.
8. **Maintainability:** Establish documented standards that can evolve without compromising consistency.
9. **Platform suitability:** Preserve shared design foundations while respecting the distinct interaction models of web and native mobile.

## 4. Core Design Principles

All design decisions must align with the following principles.

| Principle                 | Meaning                                                                          |
| ------------------------- | -------------------------------------------------------------------------------- |
| Human-first               | Design around real people, needs, and circumstances.                             |
| Trust by design           | Make transactions, permissions, and information transparent.                     |
| Clarity over decoration   | Prioritize hierarchy, comprehension, and usefulness over visual effects.         |
| Action-oriented           | Make important user tasks easy to identify and complete.                         |
| Role-aware                | Adapt experiences to the responsibilities and permissions of each user.          |
| Privacy by default        | Minimize exposure of personal and sensitive information.                         |
| Accessible by design      | Integrate accessibility into foundations and components.                         |
| Consistent, not identical | Maintain shared foundations without forcing identical web and mobile interfaces. |

These principles are elaborated in `00-governance/design-principles.md`.

## 5. Primary User Groups

The design system accounts for the following user groups:

| User group              | Primary needs                                                                             |
| ----------------------- | ----------------------------------------------------------------------------------------- |
| Public visitors         | Discover campaigns and access public information without mandatory registration.          |
| Donors                  | Make donations, manage recurring contributions, and understand their impact.              |
| Social workers          | Register, manage, and verify beneficiary information within authorized workflows.         |
| Receptionists           | Search and process authorized operational transactions and requests.                      |
| Hospital administrators | Oversee institutional operations, personnel, and relevant requests.                       |
| System administrators   | Manage platform-level administration through authorized interfaces, primarily on the web. |

The system must distinguish between public access, authenticated access, and role-specific authorization.

The presence of an interface control or role selector must never be treated as proof of backend authorization.

## 6. Fundamental Product Experience Requirements

The following requirements are established constraints for the design of JoyFund.

### 6.1 Public Campaign Access

- Campaigns must be accessible without authentication.
- Direct campaign links and QR codes must open the relevant campaign directly.
- Visitors must not be forced through registration or login before viewing public campaign information.

### 6.2 Donations

- Both one-time and recurring donations are supported in the product experience.
- Donations must be possible without creating an account.
- Account creation remains optional and must never become a mandatory condition for donating.
- The donation journey must contain no more than four main steps:
  1. Contribution selection.
  2. Minimum donor information.
  3. Payment.
  4. Confirmation.

### 6.3 Recurring Contributions

- Weekly recurring contributions are part of the target experience.
- Donors must be able to modify or cancel their recurring commitments.
- Cancellation takes effect immediately for future scheduled renewals.
- Guest donors must have a secure way to manage their recurring commitments without mandatory account creation.

The actual availability of automated recurring payment capabilities must be validated against the payment provider's supported mechanisms before the interface promises them.

### 6.4 Payments

CamPay is the selected payment provider.

The intended payment methods include:

- MTN Mobile Money.
- Orange Money.
- Bank cards.

The interface must reflect actual provider availability and transaction states. Pending transactions must not be presented as failed transactions.

### 6.5 Authentication and Authorization

- Public browsing and guest donations do not require authentication.
- Frontline personnel must authenticate.
- Access to beneficiary information must follow least-privilege principles.
- Permissions must be enforced by the backend according to the user's role, institutional scope, assignment, action, and data sensitivity.

### 6.6 Localization

French and English are mandatory product languages from launch.

All interface content, validation messages, notifications, payment-related messaging, and relevant user communications must account for both languages.

Localization must be considered in layout, content length, dates, numbers, currency formatting, and dynamic campaign content.

## 7. Repository Structure

The repository is organized into the following domains:

| Directory                      | Responsibility                                                           |
| ------------------------------ | ------------------------------------------------------------------------ |
| `00-governance/`               | Design system governance, principles, decisions, and contribution rules. |
| `01-product-foundations/`      | Product vision, UX vision, personas, roles, and platform strategy.       |
| `02-information-architecture/` | Application structure, navigation, routes, and screen inventory.         |
| `03-user-experience/`          | User journeys, flows, and interaction patterns.                          |
| `04-visual-foundations/`       | Visual identity, typography, color, layout, and imagery.                 |
| `05-design-tokens/`            | Primitive, semantic, and platform-specific design tokens.                |
| `06-components/`               | Reusable interface component specifications.                             |
| `07-patterns-and-templates/`   | Reusable compositions and complete experience patterns.                  |
| `08-screen-specifications/`    | Detailed screen-level requirements and behavior.                         |
| `09-content-and-localization/` | Content design, terminology, and localization rules.                     |
| `10-accessibility/`            | Accessibility standards and validation requirements.                     |
| `11-security-and-trust/`       | Privacy, permissions, payment UX, and sensitive information handling.    |
| `12-platform-implementation/`  | Web and native mobile implementation conventions.                        |
| `13-quality-assurance/`        | Design reviews, usability tests, and acceptance criteria.                |
| `14-assets/`                   | Approved brand assets and visual references.                             |
| `15-delivery-and-roadmap/`     | Implementation priorities, backlog, status, and release notes.           |

Each directory has a specific responsibility. Documents should be maintained in their designated location to avoid duplicated or conflicting specifications.

## 8. Design System Architecture

The system follows a layered structure.

### Layer 1 — Product and Experience Foundations

Defines the product context, users, objectives, experience principles, information architecture, and user journeys.

### Layer 2 — Visual Foundations

Defines the visual language, including typography, color, spacing, layout, iconography, imagery, and motion.

### Layer 3 — Design Tokens

Translates visual foundations into structured, reusable values.

Tokens are organized into:

- Primitive tokens: foundational values.
- Semantic tokens: values expressing interface purpose and meaning.
- Platform tokens: platform-specific adaptations where necessary.

### Layer 4 — Components

Defines reusable interface elements, their anatomy, variants, states, accessibility requirements, and behavior.

### Layer 5 — Patterns and Screen Specifications

Defines how components are assembled to support complete tasks and user experiences.

### Layer 6 — Implementation and Quality Assurance

Defines platform implementation conventions, validation procedures, and quality standards.

## 9. Web and Mobile Design Strategy

JoyFund follows a shared-foundations, platform-specific-experiences approach.

The web and mobile applications must share:

- Brand identity.
- Design principles.
- Semantic design tokens.
- Typography and color foundations.
- Accessibility expectations.
- Content and localization rules.
- Core interaction semantics.

They do not have to share:

- Identical navigation structures.
- Identical component dimensions.
- Identical page layouts.
- Identical interaction patterns.
- Identical information density.
- Identical presentation of complex workflows.

Web interfaces may prioritize information density and comprehensive navigation, while mobile interfaces should prioritize focused tasks, native interaction conventions, and efficient navigation.

## 10. Documentation Standards

All design system documentation must follow these standards:

- Use clear, precise, implementation-oriented language.
- Prefer explicit requirements over ambiguous recommendations.
- Distinguish confirmed product decisions from proposals and unresolved questions.
- Reference related documents when a requirement is defined elsewhere.
- Document component behavior, variants, states, and accessibility requirements.
- Avoid duplicating specifications across multiple documents.
- Keep examples consistent with the actual product architecture.
- Record significant changes in the decision log.

Documents should be written in Markdown unless a different format is explicitly justified.

English is the repository's documentation language. Product-facing interface content must support both French and English.

## 11. Governance and Change Management

The design system is an evolving product specification.

Changes must be evaluated according to their impact on:

- User experience.
- Brand consistency.
- Existing components and design tokens.
- Web and mobile platform behavior.
- Accessibility.
- Localization.
- Security and privacy.
- Implementation and maintenance costs.

Significant changes must be documented in `00-governance/decision-log.md`.

No implementation should silently introduce a new visual convention or contradict an established design decision.

## 12. Implementation Philosophy

The design system must remain practical and maintainable.

The following implementation principles apply:

- Prefer simple, reusable solutions over unnecessary abstraction.
- Avoid introducing components without a recurring functional purpose.
- Avoid excessive visual decoration and generic interface patterns.
- Preserve native mobile interaction conventions.
- Keep design tokens centralized and consistent.
- Make component states and responsive behavior explicit.
- Ensure that design specifications can be translated into production code without interpretation gaps.

The design system is a product engineering reference, not merely a visual style guide.

## 13. Current Status

The repository is being established progressively.

A document or component must not be considered approved merely because its file exists.

Its status should be explicitly tracked as one of the following:

| Status      | Meaning                                  |
| ----------- | ---------------------------------------- |
| Proposed    | Initial direction awaiting review.       |
| In Review   | Under discussion or validation.          |
| Approved    | Accepted as the current reference.       |
| Implemented | Implemented in the relevant application. |
| Deprecated  | Replaced or no longer recommended.       |

The absence of a documented decision must not be interpreted as permission to invent one.

## 14. Guiding Objective

The ultimate objective is to build a coherent, trustworthy, accessible, and maintainable design language that supports JoyFund's mission across every user-facing digital experience.

Every screen, component, interaction, and design decision must contribute to that objective.

**One product vision. One design language. Two purpose-built platform experiences. One shared source of truth.**

---

**Repository:** `joyfund-design-system/`  
**Documentation format:** Markdown  
**Primary documentation language:** English  
**Supported product languages:** French and English  
**Platforms:** Web, iOS, and Android  
**Document status:** Final
