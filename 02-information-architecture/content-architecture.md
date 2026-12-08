# Content Architecture

**Document ID:** JF-IA-006  
**Repository Path:** `02-information-architecture/content-architecture.md`  
**Status:** Proposed  
**Version:** 1.0.0  
**Last Updated:** December 2026  
**Scope:** Web Application, Native Mobile Application, Shared Content Model

---

## 1. Purpose

This document defines how information and content are structured, organized, classified, localized, and presented throughout JoyFund.

It establishes a shared content architecture for the public website, donation experience, authenticated donor workspace, frontline application, and administrative environments.

The purpose is to ensure that information is:

- Organized according to clear product and user needs.
- Consistent across web and native mobile applications.
- Understandable and accessible.
- Accurate and appropriately contextualized.
- Available in French and English where required.
- Protected according to its sensitivity and intended audience.
- Maintainable as the product evolves.

This document provides the content structure required to guide information architecture, content design, UI specifications, and frontend implementation.

It does not define database schemas, backend serializers, API contracts, or a complete content management system.

Those implementation details must be established separately and aligned with the actual JoyFund backend.

## 2. Content Architecture Principles

### 2.1 Content Must Serve a Clear Purpose

Every piece of information presented in JoyFund must support a user need, a product operation, a decision, or an understanding of the platform.

Content without a clear purpose should not be introduced merely to fill visual space.

### 2.2 Accuracy Before Presentation

Financial amounts, campaign progress, donation records, beneficiary information, and operational statuses must reflect authoritative information.

The interface must not make incomplete or unverified information appear definitive.

### 2.3 Clear Separation of Content Types

Editorial content, campaign content, transactional data, user-generated information, and operational records must be treated as distinct content categories.

They have different ownership, validation, privacy, and presentation requirements.

### 2.4 Content Must Be Contextual

The same information may require different presentation depending on:

- The user's role.
- The user's current task.
- The platform.
- The available screen space.
- The sensitivity of the information.
- The language selected.
- The operational context.

### 2.5 Localization Is a Content Requirement

French and English are mandatory product languages from launch.

Localization must apply to interface content, public information, relevant transactional communications, and campaign content according to its translation status.

### 2.6 Privacy Must Influence Content Structure

Content must be classified before being exposed to users.

Sensitive information must not become publicly accessible simply because it is technically available to the frontend.

### 2.7 Content Must Be Reusable Without Becoming Generic

Shared content structures should support consistency across the product.

However, content must remain appropriate to its audience and context rather than being repeated indiscriminately across every screen.

### 2.8 Content Must Be Maintainable

Content structures should support future changes without requiring unnecessary duplication or extensive frontend modifications.

## 3. Content Architecture Overview

JoyFund content is organized into six major categories.

| Category              | Description                                               | Examples                                          |
| --------------------- | --------------------------------------------------------- | ------------------------------------------------- |
| Editorial content     | Information explaining the platform and its purpose       | About, help, public information                   |
| Campaign content      | Information describing fundraising campaigns              | Campaign title, story, objective, images          |
| Transactional content | Information related to financial operations               | Donation amount, frequency, payment status        |
| Account content       | Information associated with a donor or authenticated user | Profile, preferences, donation history            |
| Operational content   | Information used in institutional and frontline workflows | Assigned records, beneficiary-related information |
| System content        | Content generated or controlled by application behavior   | Validation messages, notifications, errors        |

These categories may share presentation components but must retain distinct ownership, access, and lifecycle rules.

## 4. Content Classification and Visibility

Every content type must have an explicit visibility classification.

### 4.1 Public Content

Public content is intended to be accessible without authentication.

Examples:

- Public campaign information.
- Approved platform descriptions.
- Public help content.
- Public contact information.
- Published terms and privacy information.
- Public campaign progress, where verified and approved.

Public content must not contain private donor information, confidential operational records, or sensitive beneficiary details.

### 4.2 Guest Transaction Content

Guest transaction content is associated with an individual donation or recurring contribution initiated without an account.

Examples:

- Donor-provided transaction information.
- Donation confirmation.
- Payment references.
- Receipt information.
- Recurring contribution details.

Guest transaction content must be accessible only through the appropriate transaction context and approved verification mechanism.

A public campaign URL must never grant access to private donation information.

### 4.3 Personal Account Content

Personal account content belongs to an authenticated user.

Examples:

- Donor profile information.
- Donation history.
- Recurring contribution records.
- Notification preferences.
- Language preferences.
- Account security information.

Access must be limited to the account owner and explicitly authorized processes.

### 4.4 Confidential Operational Content

Confidential operational content is restricted to authorized frontline and institutional users.

Examples may include:

- Assigned operational records.
- Institutional records.
- Internal notes.
- Workflow information.
- Authorized beneficiary-related information.

The exact content available to each role must follow validated backend permissions and operational requirements.

### 4.5 Sensitive Beneficiary Content

Sensitive beneficiary content requires additional protection.

Examples may include:

- Personal identification information.
- Contact details.
- Medical or social circumstances.
- Supporting documents.
- Sensitive case information.

The content architecture must support field-level and record-level restrictions where necessary.

Sensitive content must not appear in public campaign pages, ordinary public search results, notification previews, or unauthorized dashboards.

### 4.6 Administrative Content

Administrative content is restricted according to the authority of the relevant administrative role.

Examples include:

- Institutional configuration.
- Platform configuration.
- Administrative records.
- Audit information.
- Authorized oversight information.

Administrative access must not automatically imply unrestricted access to all beneficiary or institutional data.

## 5. Content Ownership and Sources of Truth

Every content type must have a defined source of truth.

The frontend must not independently invent, modify, or infer authoritative business information.

| Content type                 | Expected source of truth                                 | Responsibility                             |
| ---------------------------- | -------------------------------------------------------- | ------------------------------------------ |
| Public platform content      | Approved editorial content source                        | Authorized content owner                   |
| Campaign information         | Authoritative campaign records                           | Authorized campaign management process     |
| Campaign progress            | Verified fundraising records                             | Backend                                    |
| Donation records             | Transaction records                                      | Backend                                    |
| Payment status               | Authoritative payment processing state                   | Backend and validated provider integration |
| Recurring contribution terms | Authoritative recurring contribution records             | Backend                                    |
| Donor account information    | Authenticated account records                            | Backend                                    |
| Beneficiary information      | Authorized operational records                           | Backend                                    |
| User permissions             | Authorization system                                     | Backend                                    |
| Interface translations       | Approved localization resources                          | Design/product localization process        |
| System feedback              | Application localization resources and operation results | Product and engineering                    |

The exact ownership and content management workflow must be validated against the existing JoyFund architecture.

### 5.1 Frontend Responsibilities

The frontend may:

- Format and present information.
- Group related information.
- Apply approved labels and visual hierarchy.
- Display localized content.
- Communicate the state returned by the backend.
- Present approved empty and error states.

The frontend must not:

- Invent campaign progress.
- Calculate financial totals from incomplete or unauthorized records.
- Infer successful payments from browser redirects.
- Modify authoritative transaction status.
- Assume access to beneficiary information.
- Present untranslated content as translated.
- Convert unavailable information into fabricated defaults.

## 6. Campaign Content Architecture

Campaigns are a central public content entity in JoyFund.

Campaign content must help potential donors understand the purpose of a campaign, its context, the intended contribution, and the available donation action.

### 6.1 Campaign Content Structure

The following structure defines the proposed content model for campaign presentation.

| Content field         | Purpose                                                           | Visibility        | Validation                |
| --------------------- | ----------------------------------------------------------------- | ----------------- | ------------------------- |
| Campaign title        | Identify the campaign                                             | Public            | Required                  |
| Short description     | Explain the campaign briefly                                      | Public            | Proposed                  |
| Main story            | Provide detailed campaign context                                 | Public            | Proposed                  |
| Campaign objective    | Explain what the campaign intends to achieve                      | Public            | Required where applicable |
| Fundraising target    | Present the approved financial target                             | Public            | Conditional               |
| Amount raised         | Present verified fundraising progress                             | Public            | Conditional               |
| Campaign image        | Provide visual context                                            | Public            | Conditional               |
| Supporting images     | Provide additional campaign context                               | Public            | Conditional               |
| Campaign category     | Support discovery and classification                              | Public            | Requires validation       |
| Campaign status       | Determine whether the campaign is publicly available              | Context-dependent | Required                  |
| Campaign dates        | Communicate relevant campaign timing                              | Public            | Conditional               |
| Organizer information | Identify an approved campaign organizer                           | Public            | Conditional               |
| Beneficiary context   | Explain the purpose of the campaign without exposing private data | Public            | Conditional               |
| Last updated          | Indicate the freshness of relevant information                    | Public            | Conditional               |
| Language availability | Identify available campaign translations                          | Public            | Required                  |

This table describes content requirements, not confirmed database fields.

The actual campaign model must be inspected before implementation.

### 6.2 Campaign Content Hierarchy

Campaign details should follow a clear information hierarchy.

Recommended structure:

1. Campaign identity.
2. Main visual and contextual introduction.
3. Campaign objective.
4. Essential campaign information.
5. Fundraising progress, where available.
6. Detailed campaign story.
7. Relevant supporting information.
8. Clear donation action.

The exact arrangement may differ between web and mobile.

The web experience may provide more detailed content and supporting context.

The mobile experience should prioritize immediate understanding and a clear path to contribution without removing essential information.

### 6.3 Campaign Progress

Fundraising progress must be presented accurately.

Where available, the interface may display:

- Verified amount raised.
- Fundraising target.
- Remaining amount.
- Progress percentage.
- Relevant campaign status.

The interface must not display misleading progress indicators when the target, raised amount, or calculation basis is unavailable.

If progress data is incomplete, the design should communicate what is known rather than inventing a value.

### 6.4 Campaign Status

Campaign status must have an explicit user-facing meaning.

Potential presentation categories include:

| Internal or business state | Possible presentation              | Validation                               |
| -------------------------- | ---------------------------------- | ---------------------------------------- |
| Published and active       | Available for contributions        | Requires backend mapping                 |
| Completed                  | Campaign completed                 | Requires backend mapping                 |
| Closed                     | Contributions no longer accepted   | Requires backend mapping                 |
| Unpublished                | Not publicly available             | Must not be exposed as a public campaign |
| Suspended                  | Temporarily unavailable            | Requires policy validation               |
| Archived                   | Historical or unavailable campaign | Requires backend mapping                 |

The final status vocabulary must match the actual backend state model.

A campaign must not be presented as accepting donations unless the backend confirms that contributions are permitted.

### 6.5 Campaign Images and Media

Campaign images must:

- Be relevant to the campaign.
- Respect beneficiary dignity.
- Have appropriate authorization and usage rights.
- Avoid exposing unnecessary personal information.
- Be optimized for their intended platform.
- Include meaningful alternative text where appropriate.

Images must not be used to imply facts or circumstances that have not been verified.

## 7. Donation and Transaction Content Architecture

Donation content must prioritize financial accuracy, transparency, and user confidence.

### 7.1 Donation Information

A donation record may require the following information for presentation.

| Content field                    | Purpose                                          | Visibility                 |
| -------------------------------- | ------------------------------------------------ | -------------------------- |
| Donation reference               | Identify the transaction                         | Restricted                 |
| Campaign reference               | Associate the donation with its campaign         | Context-dependent          |
| Donation amount                  | Present the contribution amount                  | Donor / authorized systems |
| Currency                         | Identify the transaction currency                | Context-dependent          |
| Donation type                    | Distinguish one-time and recurring contributions | Donor / authorized systems |
| Donation date                    | Communicate when the donation was recorded       | Donor / authorized systems |
| Payment method                   | Identify the payment method used                 | Restricted                 |
| Payment status                   | Communicate the authoritative transaction state  | Context-dependent          |
| Receipt reference                | Identify a generated receipt                     | Restricted                 |
| Recurring contribution reference | Link a recurring commitment where applicable     | Restricted                 |

The final structure must be aligned with the actual backend transaction model.

### 7.2 Payment Status Vocabulary

Payment states must have clear and distinct meanings.

| Business meaning | User-facing meaning              |
| ---------------- | -------------------------------- |
| Initiated        | Payment initiated                |
| Processing       | Payment processing               |
| Pending          | Awaiting confirmation            |
| Successful       | Payment completed                |
| Failed           | Payment unsuccessful             |
| Cancelled        | Payment cancelled                |
| Unknown          | Payment status not yet confirmed |

These are conceptual categories, not a declaration of the exact status values used by the backend or CamPay.

The final status mapping must be validated with the payment integration.

### 7.3 Recurring Contribution Content

Recurring contribution information must communicate the full financial commitment.

Relevant content includes:

- Contribution amount.
- Currency.
- Frequency.
- Current status.
- Next scheduled contribution, where available.
- Payment method, where relevant.
- Creation date.
- Modification information, where supported.
- Cancellation status and effective date.

Weekly frequency is the intended recurring contribution model.

The interface must not promise automated weekly charging until the payment provider's recurring capabilities and implementation have been verified.

### 7.4 Financial Transparency

Before a donor confirms a recurring contribution, the interface must clearly explain:

- The amount to be contributed.
- The frequency.
- The intended payment method.
- The expected renewal behavior, where supported.
- How future contributions can be modified or cancelled.

The interface must not obscure recurring commitments in secondary text or ambiguous labels.

### 7.5 Receipts

Receipt content may include:

- Donation reference.
- Donation amount.
- Currency.
- Transaction date.
- Campaign reference.
- Payment status.
- Issuing organization details, where approved.

Receipt generation, delivery, legal content, and retrieval mechanisms must be validated before finalizing the receipt design.

Receipt access must not depend on account creation if the product supports guest donations.

## 8. Donor Account Content

Donor account content must be limited to information relevant to the authenticated donor.

### 8.1 Donor Profile

Potential profile information includes:

- Display name.
- Email address, where applicable.
- Phone number, where applicable.
- Preferred language.
- Account information.

The final profile fields must reflect actual backend support and data minimization requirements.

### 8.2 Donation History

Donation history should prioritize useful financial and campaign information.

Potential display fields:

- Campaign.
- Donation amount.
- Currency.
- Date.
- Contribution type.
- Payment status.
- Access to relevant donation details.

The interface must distinguish completed donations from pending, failed, or otherwise unresolved transactions.

### 8.3 Recurring Contribution History

Recurring contribution records must distinguish between:

- The recurring commitment itself.
- Individual payment attempts or executed contributions.
- Upcoming scheduled contributions, where available.
- Failed or pending payment events.
- Cancellation events.

The presentation must not imply that a recurring commitment and an individual payment transaction are the same record.

## 9. Frontline and Institutional Content Architecture

Frontline and institutional interfaces use operational content rather than public editorial content.

Their content structures must be based on actual operational workflows.

### 9.1 Social Worker Content

Potential content categories include:

- Assigned work.
- Operational record details.
- Beneficiary-related information.
- Relevant status and progress.
- Authorized historical information.
- Relevant operational notes.

Only information required for the authorized task should be presented.

The final field-level content model must be validated against actual backend records and permissions.

### 9.2 Receptionist Content

Receptionist content must be defined according to the actual responsibilities of the role.

Potential categories may include:

- Authorized operational records.
- Relevant registration or reception information.
- Operational status.
- Information needed to complete assigned tasks.

These are content design possibilities, not confirmed permissions.

Receptionists must not automatically inherit the full information access of Social Workers or Hospital Administrators.

### 9.3 Hospital Administrator Content

Institutional administration may require:

- Institutional overview information.
- Authorized operational summaries.
- Institutional records.
- Relevant activity information.
- Administrative account information.

Institutional content must remain scoped to the administrator's authorized institution.

### 9.4 System Administrator Content

Platform administration may require:

- Platform-level summaries.
- Authorized administrative records.
- Approved configuration information.
- Audit and oversight information.
- System management information.

The final content scope must be determined by actual system administration requirements.

### 9.5 Beneficiary Data Protection

Beneficiary information must receive the highest applicable privacy protection.

Content presentation must follow:

- Least-privilege access.
- Role-based authorization.
- Attribute-based authorization where required.
- Institutional boundaries.
- Assignment and workflow context.
- Field-level restrictions where necessary.
- Secure document access.

Sensitive content must not be duplicated unnecessarily across dashboards, notifications, search results, exports, or cached previews.

## 10. System and Interface Content

System content includes all text and messages generated or controlled by JoyFund's interface and application behavior.

Examples include:

- Navigation labels.
- Buttons.
- Field labels.
- Help text.
- Validation messages.
- Error messages.
- Success confirmations.
- Loading messages.
- Empty states.
- Access-denied messages.
- Payment guidance.
- Notification messages.
- Accessibility labels.

### 10.1 Content Consistency

The same concept must use consistent terminology throughout the product.

For example:

- A recurring contribution must not be inconsistently labelled as a subscription, membership, or pledge unless those terms represent distinct approved business concepts.
- Payment pending must not be presented as payment successful.
- Campaign target and amount raised must remain distinct.
- Account creation must remain optional after guest donation.

### 10.2 Action-Oriented Language

Interface text should make actions and consequences clear.

Preferred content characteristics:

- Specific.
- Concise.
- Respectful.
- Contextual.
- Understandable.
- Consistent.
- Accessible.

Financial and security-related messages must provide sufficient detail for informed decisions.

## 11. Content Localization Architecture

French and English must be supported from the initial product release.

Localization applies to interface content and all JoyFund-controlled communications.

### 11.1 Localization Domains

| Content domain                    | Localization requirement             |
| --------------------------------- | ------------------------------------ |
| Navigation                        | French and English                   |
| Interface labels                  | French and English                   |
| Forms                             | French and English                   |
| Validation                        | French and English                   |
| Errors                            | French and English                   |
| Success and confirmation messages | French and English                   |
| Donation instructions             | French and English                   |
| Payment guidance                  | French and English                   |
| Transactional communications      | French and English                   |
| Public editorial content          | Approved French and English versions |
| Campaign content                  | Translation status must be explicit  |
| Operational labels                | French and English                   |
| Administrative interfaces         | French and English                   |
| Accessibility labels              | French and English                   |

### 11.2 Campaign Content Localization

Campaign content may originate in one language and be translated into another.

The system must distinguish between:

- Original content language.
- Available translations.
- Translation completeness.
- Fallback language.
- Last translation update, where available.

An untranslated campaign must not be presented as though its content were fully translated.

Where fallback is necessary, the interface should clearly identify the language of the displayed content.

### 11.3 Translation Completeness

Translation completeness must be assessed at the content level.

A translated title does not imply that the campaign description, supporting information, and other content have also been translated.

The interface must avoid misleading language indicators.

### 11.4 Localization Resource Management

Interface strings must be managed through centralized localization resources.

Components must not contain hardcoded user-facing strings.

Localization resources should support:

- Stable translation keys.
- Contextual descriptions.
- Interpolation.
- Pluralization.
- Number formatting.
- Date and time formatting.
- Error message consistency.
- Translation review.

### 11.5 Financial Localization

Financial information must be formatted according to approved locale and currency conventions.

Formatting must not alter the underlying financial value.

The application must distinguish:

- Amount.
- Currency.
- Display formatting.
- Transaction precision.

The actual transaction currency must come from authoritative financial data.

### 11.6 Language Switching

Changing the interface language must not:

- Reset a donation.
- Change a contribution amount.
- Modify recurring contribution terms.
- Interrupt a valid payment operation.
- Change the identity of a campaign or transaction.
- Cause loss of meaningful user input.

## 12. Content Structure Across Platforms

Web and native mobile applications share content meaning and business definitions but may present information differently.

### 12.1 Web Content Presentation

The web application may support:

- Detailed campaign narratives.
- Expanded information sections.
- Richer administrative data tables.
- Multi-column information layouts.
- Detailed operational records.
- Contextual explanatory content.

The web interface should prioritize readability and structured information hierarchy.

### 12.2 Native Mobile Content Presentation

The mobile application should prioritize:

- Essential information.
- Immediate task context.
- Readable summaries.
- Focused actions.
- Progressive disclosure.
- Native interaction conventions.
- Safe handling of sensitive information.

Mobile must not simply reproduce desktop information density at a smaller size.

### 12.3 Shared Content, Different Presentation

A shared content concept may have different representations.

For example, campaign information may be presented as:

- A detailed campaign page on web.
- A concise campaign detail screen on mobile.
- A compact campaign summary in a donation context.

The information must remain accurate and consistent across all representations.

## 13. Content Metadata and Classification

Content records and content specifications should include appropriate metadata.

Recommended metadata fields include:

| Field              | Purpose                                                             |
| ------------------ | ------------------------------------------------------------------- |
| Content ID         | Stable content reference                                            |
| Content type       | Campaign, editorial, transactional, operational, or system          |
| Title              | Primary content label                                               |
| Description        | Supporting explanation                                              |
| Language           | Content language                                                    |
| Translation status | Translation availability and completeness                           |
| Visibility         | Public, private, confidential, or sensitive                         |
| Owner              | Responsible content owner                                           |
| Source of truth    | Authoritative data source                                           |
| Status             | Draft, published, unavailable, archived, or relevant business state |
| Created date       | Creation timestamp, where applicable                                |
| Updated date       | Last update timestamp, where applicable                             |
| Publication date   | Public availability date, where applicable                          |
| Review status      | Editorial or operational validation status                          |

Not every content type requires every field.

Metadata requirements must be determined according to the content domain and the actual backend model.

## 14. Content Lifecycle and Governance

Content must follow an appropriate lifecycle.

### 14.1 Editorial Content Lifecycle

A proposed lifecycle is:

1. Draft.
2. Review.
3. Approval.
4. Publication.
5. Update.
6. Retirement or archival.

The final workflow must be validated against the actual content ownership and publishing capabilities.

### 14.2 Campaign Content Lifecycle

Campaign content must follow the campaign's authoritative business lifecycle.

The interface must not assume that editorial publication and fundraising availability are identical states.

A campaign may have separate:

- Content publication status.
- Fundraising status.
- Payment availability.
- Translation status.

These states must be represented independently where the backend supports them.

### 14.3 Transactional Content Lifecycle

Transactional content must be generated from authoritative transaction events and records.

Financial records must not be silently rewritten to match interface presentation.

Corrections must follow the appropriate backend and audit procedures.

### 14.4 Operational Content Lifecycle

Operational content must follow the relevant institutional workflows and permissions.

The interface must not create alternative status meanings that conflict with the underlying operational system.

## 15. Search, Filtering, and Content Discovery

Search and filtering must be introduced only where they provide meaningful value.

### 15.1 Public Campaign Discovery

Public campaign discovery may support:

- Text search.
- Approved categories.
- Relevant campaign status filters.
- Sorting based on meaningful and available information.

The final discovery capabilities must reflect the actual campaign data model.

### 15.2 Authenticated Content Discovery

Donor and operational search must respect user permissions.

Search results must not reveal protected records through titles, snippets, metadata, counts, or autocomplete suggestions.

### 15.3 Search Result Content

Every search result should communicate enough information for the user to identify the destination without exposing unnecessary data.

Public and authenticated search experiences must follow different visibility rules where required.

## 16. Content Accessibility

Content must remain understandable and accessible across supported devices and assistive technologies.

Requirements include:

- Meaningful headings.
- Logical reading order.
- Descriptive links.
- Clear action labels.
- Text alternatives for meaningful images.
- Properly associated form labels.
- Accessible validation messages.
- Appropriate language metadata.
- Understandable error messages.
- Sufficient contrast.
- Non-color-dependent status communication.
- Screen-reader-friendly financial and progress information.

Content structure must support semantic HTML on web and accessible native components on mobile.

## 17. Content Quality Requirements

Before content is approved for use, it must be reviewed for:

### Accuracy

Does the content reflect an authoritative and verified source?

### Relevance

Does it support the user's current task or understanding?

### Clarity

Can the intended audience understand it without unnecessary interpretation?

### Completeness

Is the information sufficient for the decision or action required?

### Consistency

Does it follow approved terminology and content conventions?

### Localization

Are French and English versions accurate and contextually equivalent?

### Privacy

Is the information appropriate for the intended audience?

### Accessibility

Can users understand and interact with it across supported access needs?

### Maintainability

Can the content be updated without introducing unnecessary duplication or inconsistency?

## 18. Open Validation Register

The following items must be resolved before the content architecture is considered fully validated.

| ID      | Validation item                  | Required outcome                                                  |
| ------- | -------------------------------- | ----------------------------------------------------------------- |
| CNT-001 | Campaign backend model           | Confirm available campaign fields                                 |
| CNT-002 | Campaign publication lifecycle   | Confirm actual publication and availability states                |
| CNT-003 | Campaign translation support     | Confirm how multilingual campaign content is stored and retrieved |
| CNT-004 | Campaign media                   | Confirm image and supporting media capabilities                   |
| CNT-005 | Fundraising progress             | Confirm authoritative calculation and display rules               |
| CNT-006 | Currency and financial precision | Confirm supported currencies and formatting rules                 |
| CNT-007 | Donation transaction model       | Confirm actual transaction fields and status vocabulary           |
| CNT-008 | Payment status mapping           | Validate backend and CamPay status mapping                        |
| CNT-009 | Recurring contribution model     | Confirm weekly recurrence and payment lifecycle support           |
| CNT-010 | Receipt generation               | Confirm receipt content, generation, and retrieval                |
| CNT-011 | Guest transaction access         | Validate secure access to guest transaction information           |
| CNT-012 | Donor profile model              | Confirm supported profile fields                                  |
| CNT-013 | Frontline operational model      | Validate Social Worker content and record structures              |
| CNT-014 | Receptionist content scope       | Validate authorized receptionist information                      |
| CNT-015 | Hospital administration model    | Confirm institutional data structures                             |
| CNT-016 | System administration content    | Confirm platform administration information                       |
| CNT-017 | Beneficiary data classification  | Validate sensitive information categories and access rules        |
| CNT-018 | Notification content             | Confirm supported notification channels and content               |
| CNT-019 | Editorial content ownership      | Confirm who can create, approve, and publish public content       |
| CNT-020 | Search capabilities              | Confirm searchable fields, filters, and permission boundaries     |

Open items must be addressed through product validation, backend inspection, and the established design governance process.

## 19. Relationship With Other Documents

This document belongs to the Information Architecture domain.

It must be read alongside:

- `application-architecture.md`
- `navigation-model.md`
- `sitemap.md`
- `screen-inventory.md`
- `route-structure.md`

It also depends on:

- `product-vision.md`
- `product-context.md`
- `user-personas.md`
- `user-roles-and-permissions.md`
- `localization-strategy.md`
- `privacy-by-design.md`
- `beneficiary-data-protection.md`
- `payment-experience.md`
- `consent-and-transparency.md`

The content architecture provides the information model that supports screen specifications, component design, and platform implementation.

## 20. Maintenance

This document must be updated whenever:

- A new content domain is introduced.
- A content type changes its structure or ownership.
- Campaign information requirements change.
- Financial or transactional information changes.
- New operational workflows are introduced.
- Data classification or access requirements change.
- Localization requirements evolve.
- A backend change materially affects the available content.
- Accessibility or usability reviews identify content-related issues.

All significant changes must follow the design system's governance and versioning procedures.

---

## Final Statement

The JoyFund content architecture establishes a consistent and responsible approach to structuring information across public, financial, donor, frontline, and administrative experiences.

It ensures that information remains accurate, understandable, localized, maintainable, and appropriately protected.

By defining content ownership, visibility, source of truth, and presentation requirements before detailed interface design begins, JoyFund can provide coherent experiences across web and native mobile platforms without compromising financial integrity, beneficiary dignity, or user trust.
