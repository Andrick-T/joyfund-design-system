# Localization Strategy

**Project:** JoyFund  
**Document:** Product Foundations — Localization Strategy  
**Document ID:** JF-PF-008  
**Version:** 1.0.0  
**Status:** Proposed  
**Owner:** Product / Design System  
**Applies to:** Web Application, Native Mobile Application, Shared Product Experience  
**Supported Languages:** French (fr), English (en)  
**Last Updated:** December 2026

---

## 1. Purpose

This document defines the localization strategy for JoyFund and establishes the requirements for delivering a complete, consistent, and accessible bilingual experience across the web application and native mobile application.

Localization is a foundational product requirement. French and English must both be supported from the initial public release.

The strategy covers:

- Supported languages and language identification.
- Language selection and preference management.
- Translation architecture and content organization.
- Interface and system-message localization.
- Campaign content localization.
- Financial and payment-related communication.
- Date, time, number, and currency formatting.
- Error messages and operational feedback.
- Notifications and transactional communications.
- Web and native mobile localization behavior.
- Accessibility and language-specific presentation.
- Translation quality assurance.
- Fallback rules and incomplete translations.
- Governance and ongoing localization maintenance.

The objective is to ensure that language differences do not create unequal access to JoyFund's essential capabilities.

## 2. Localization Vision

JoyFund should provide an equivalent and understandable experience to users who choose French or English.

Language must not determine whether a user can access an essential feature, complete a donation, understand a financial commitment, or perform an authorized operational task.

Localization must go beyond translating visible labels. It must account for terminology, context, content meaning, formatting conventions, user expectations, and the operational environment in which the product is used.

### Localization Statement

**Every essential JoyFund experience must be understandable, functionally complete, and trustworthy in both French and English from launch.**

## 3. Supported Languages

### 3.1 Initial Language Scope

JoyFund will initially support two languages:

| Language | Language code | Initial status     |
| -------- | ------------- | ------------------ |
| French   | `fr`          | Required at launch |
| English  | `en`          | Required at launch |

The language codes should follow standard language identification conventions.

The initial implementation should use language-level codes unless regional distinctions become necessary.

Regional variants, such as `fr-CM` or `en-CM`, may be introduced when justified by specific formatting, terminology, or regulatory requirements.

### 3.2 Language Equivalence

French and English must provide equivalent access to essential product functionality.

The following must be available in both languages:

- Public navigation.
- Campaign discovery and campaign presentation interfaces.
- Donation workflows.
- Payment instructions and status messages controlled by JoyFund.
- Account registration and authentication.
- Donor account features.
- Recurring contribution management.
- Frontline operational workflows.
- Administrative interfaces within the supported scope.
- Form labels and validation messages.
- Notifications and confirmation messages.
- Privacy and consent explanations.
- Accessibility labels and assistive technology descriptions.
- Help content and essential user guidance.

A feature must not be considered bilingual merely because its navigation labels have been translated.

### 3.3 No Language-Based Feature Restriction

The selected language must never determine access to a product capability.

Both language versions must follow the same authorization rules, business logic, and eligibility requirements.

A feature available in French must not become unavailable simply because the user selects English, and vice versa.

## 4. Language Selection and Preference Management

### 4.1 Initial Language Selection

JoyFund should make language selection discoverable from the first interaction.

Users must not be forced through a language-selection process that prevents them from accessing public content.

The application may use the following mechanisms to determine an initial language:

1. An explicitly selected language.
2. A previously saved user preference, where available.
3. An appropriate browser or device language preference.
4. The configured default language when no reliable preference exists.

For the initial product experience, French may serve as the default language when no preference can be established.

However, English must remain immediately accessible.

Automatic language detection should never override an explicit user selection.

### 4.2 Language Selector

The language selector should:

- Clearly identify French and English.
- Be accessible without unnecessary navigation.
- Use understandable language names.
- Communicate the currently selected language.
- Preserve the user's current product context when switching languages.
- Avoid resetting forms or losing entered information unnecessarily.
- Work consistently across public and authenticated experiences.

Language selection must not be hidden exclusively inside an account settings page.

Public visitors and guest donors must be able to change the language without creating an account.

### 4.3 Guest Language Preferences

Guest users must be able to use JoyFund in either supported language.

The selected language should remain available throughout the active experience, including:

- Campaign discovery.
- Campaign detail pages.
- Donation forms.
- Payment instructions.
- Confirmation screens.

Where technically appropriate, the selected preference may be preserved through browser or application-level preferences.

Persistence mechanisms must respect privacy and applicable consent requirements.

### 4.4 Authenticated User Preferences

Authenticated users should be able to manage their preferred language through appropriate account settings.

The selected language should be applied consistently across relevant authenticated experiences.

Where a user accesses JoyFund from multiple platforms, preference synchronization may be supported through the account profile if implemented.

The product must define predictable behavior when a local device preference differs from the authenticated account preference.

An explicit language selection made during an active session should take precedence over automatic detection.

### 4.5 Language Switching Behavior

Changing the interface language should not:

- End the user's session unnecessarily.
- Change the user's role or permissions.
- Modify donation amounts or recurring commitments.
- Reset an active workflow without warning.
- Alter transaction records.
- Change the underlying language of campaign content without a valid translation.

Where an operation is in progress, the application should preserve its state whenever safe and technically possible.

## 5. Localization Architecture

### 5.1 Centralized Localization

All user-facing interface text must be managed through a structured localization system.

Components must not contain hardcoded user-facing strings.

This includes:

- Buttons.
- Labels.
- Navigation items.
- Form instructions.
- Validation messages.
- Empty states.
- Error messages.
- Dialogs.
- Confirmation messages.
- Status descriptions.
- Notifications.
- Accessibility labels.
- Tooltips and contextual help.
- System-generated user-facing content.

Text should be referenced through stable localization keys.

### 5.2 Localization Key Structure

Localization keys should be:

- Unique.
- Meaningful.
- Consistent.
- Independent of translated wording.
- Organized by product domain or feature.
- Reusable only when the meaning and context are genuinely equivalent.

Example:

```json
{
  "donation": {
    "amount": {
      "label": "Choose your contribution amount",
      "custom": "Enter another amount"
    },
    "frequency": {
      "oneTime": "One-time",
      "weekly": "Weekly"
    },
    "actions": {
      "continue": "Continue",
      "confirm": "Confirm donation"
    }
  }
}
```

Corresponding French translation:

```json
{
  "donation": {
    "amount": {
      "label": "Choisissez le montant de votre contribution",
      "custom": "Saisir un autre montant"
    },
    "frequency": {
      "oneTime": "Ponctuel",
      "weekly": "Hebdomadaire"
    },
    "actions": {
      "continue": "Continuer",
      "confirm": "Confirmer le don"
    }
  }
}
```

These examples illustrate the expected structure and are not a final approved terminology register.

### 5.3 Contextual Translation

Translations must preserve the intended meaning of the original content.

Identical English words may require different French translations depending on the feature, context, or user role.

For example, financial, institutional, and operational terminology should not be translated mechanically without considering its intended meaning.

Localization keys should therefore provide sufficient context to translators and reviewers.

### 5.4 Dynamic Content and Interpolation

Dynamic values must be inserted through the localization system rather than concatenated manually.

Examples include:

- Donor names.
- Campaign names.
- Contribution amounts.
- Dates.
- Transaction references.
- Remaining campaign targets.
- Counts and quantities.

The localization system must support language-appropriate word order, pluralization, and grammatical structures.

Avoid building sentences by joining independently translated fragments.

### 5.5 Reusable Components

Reusable interface components must receive localized labels or localization keys through their supported interfaces.

A component must not silently assume French or English.

Shared components should remain independent of the currently selected language while responding correctly to the active localization context.

## 6. Campaign Content Localization

Campaign content requires separate treatment from interface localization.

The language of the interface does not determine the language in which a campaign was authored.

### 6.1 Campaign Language Model

Campaign content should support language-specific versions where translations are available.

Relevant content may include:

- Campaign title.
- Short description.
- Full description.
- Objectives.
- Beneficiary context where appropriate.
- Funding purpose.
- Updates.
- Supporting explanations.
- Relevant calls to action.

The underlying campaign identity and operational record should remain consistent across language versions.

Translations must not create separate or conflicting campaign identities.

### 6.2 Translation Availability

The product should distinguish between:

- Original campaign language.
- Available translated languages.
- Missing translations.
- Translation publication status.

Users should not be led to believe that a translation exists when the content is actually displayed in another language.

### 6.3 Campaign Fallback Rules

When a campaign is unavailable in the selected language:

1. Preserve the user's selected interface language.
2. Display the campaign content in its available original language or an explicitly available alternative translation.
3. Clearly identify the language of the displayed content.
4. Do not silently present untranslated content as translated.
5. Avoid mixing translated and untranslated content in a way that changes the meaning.
6. Preserve the campaign's underlying identity and operational information.

The interface should provide a clear indication when campaign content is displayed in another language.

Example:

- Selected interface language: English.
- Available campaign content: French.
- Expected behavior: English interface with an explicit indication that the campaign description is available in French.

Campaign translation availability must not prevent access to the campaign or the donation process.

### 6.4 Translation Quality

Campaign translations must preserve:

- The original meaning.
- Financial amounts and relevant conditions.
- Campaign objectives.
- Beneficiary dignity.
- Institutional context.
- Any limitations or qualifications expressed in the source content.

Machine-generated translations must not be published as verified human translations without an appropriate review process.

The product must not modify campaign facts or create additional claims during translation.

## 7. Payment and Financial Localization

Payment communication is particularly sensitive because misunderstandings may result in financial errors or loss of trust.

### 7.1 Payment Interface Localization

The following must be localized:

- Payment method descriptions.
- Payment instructions.
- Amount labels.
- Contribution frequency.
- Confirmation messages.
- Pending transaction explanations.
- Successful payment messages.
- Failed payment messages.
- Cancellation messages.
- Retry instructions.
- Provider-related explanations controlled by JoyFund.
- Receipt and transaction communication.

### 7.2 Financial Accuracy

Localization must never alter the underlying financial meaning of a transaction.

Amounts, frequencies, fees, payment conditions, and transaction references must remain accurate regardless of the selected language.

The same underlying transaction must produce consistent financial information in both language versions.

### 7.3 Currency Formatting

Currency presentation should follow the product's supported currency configuration and the appropriate locale formatting rules.

The currency used for a transaction must be explicit.

Currency symbols alone should not be relied upon when they could create ambiguity.

Formatting must not change the actual numeric amount or introduce rounding errors.

The product must distinguish between:

- Internal financial values.
- Values sent to payment providers.
- Values displayed to users.

Formatting is a presentation concern and must not modify stored or transmitted financial amounts.

### 7.4 Payment Provider Communication

JoyFund should localize the payment experience it controls.

Where CamPay or another payment provider displays its own interface, language availability and behavior must be validated with the provider.

The application must not claim that an external payment interface supports a language until that capability has been confirmed.

The overall payment journey should remain understandable even when an external provider controls part of the interaction.

## 8. Date, Time, Number, and Regional Formatting

Localization must account for the presentation of structured information.

### 8.1 Dates

Dates should be formatted according to the selected language and appropriate locale conventions.

The application should avoid ambiguous numeric-only date representations where interpretation may differ.

Dates displayed in campaign information, receipts, transaction history, and operational records must remain consistent with the underlying data.

### 8.2 Time

Time presentation should follow appropriate locale conventions.

Where time zones matter, the application must communicate the relevant time context clearly.

Server timestamps and stored transaction times must not be modified simply to change their presentation.

### 8.3 Numbers

Numbers should follow locale-appropriate grouping and decimal formatting.

Formatting must remain separate from the underlying numeric values.

### 8.4 Currency

Currency formatting must be consistent across:

- Campaign targets.
- Donation amounts.
- Contribution history.
- Payment confirmation.
- Receipts.
- Administrative financial summaries.

The currency code or an unambiguous currency label should be available where necessary.

### 8.5 Pluralization

The localization system must support correct pluralization.

Examples include:

- Number of donations.
- Number of supporters.
- Remaining days.
- Number of beneficiaries represented in an authorized operational context.

Pluralization rules must be defined by the localization framework rather than implemented through manual string conditions.

## 9. Forms, Validation, and User Input

Forms must provide equivalent functionality and understandable feedback in both languages.

### 9.1 Field Labels

Labels should communicate the expected information clearly.

Placeholder text must not replace essential field labels.

### 9.2 Validation Messages

All validation messages must be localized.

They should explain:

- What is incorrect or missing.
- Why the information is required, where appropriate.
- How the user can correct the problem.

Messages should avoid unnecessary technical terminology.

### 9.3 Input Formatting

Input handling must distinguish between the language used by the interface and the actual format expected by the underlying data model.

Examples include:

- Phone numbers.
- Email addresses.
- Dates.
- Monetary amounts.
- Identification references where required.

A French interface must not impose a different authorization or validation rule from an English interface.

### 9.4 Preserving User Input

Switching languages or recovering from a validation error should preserve entered information wherever safe and technically possible.

Users should not be forced to re-enter valid information unnecessarily.

## 10. Error Messages and System Feedback

All user-facing system feedback must be available in both supported languages.

This includes:

- Loading states.
- Empty states.
- Success messages.
- Warning messages.
- Validation errors.
- Authentication errors.
- Authorization errors.
- Network errors.
- Payment errors.
- Session expiration messages.
- Recovery instructions.
- Confirmation dialogs.

### 10.1 Error Message Quality

Messages should describe the problem in language users understand.

They should avoid exposing:

- Internal stack traces.
- Database errors.
- API implementation details.
- Authentication tokens.
- Sensitive personal information.
- Internal system identifiers that have no user-facing purpose.

Where appropriate, messages should provide an actionable recovery step.

### 10.2 Consistent Status Meaning

Status meanings must remain consistent across both languages.

For example, the states:

- Pending.
- Successful.
- Failed.
- Cancelled.
- Processing.

must not become interchangeable through translation.

Financial transaction states must be presented accurately and must reflect authoritative application data.

## 11. Notifications and Transactional Communication

Localization applies beyond the immediate application interface.

### 11.1 Notification Channels

Where supported, the following communication channels must respect the user's applicable language preference:

- In-app notifications.
- Push notifications.
- Email notifications.
- Transactional messages.
- Donation confirmations.
- Receipt communication.
- Account-related messages.
- Operational notifications.

SMS and other external messaging channels should follow the same language policy where implemented.

### 11.2 Notification Language

For authenticated users, the preferred account language should generally determine notification language.

For guest transactions, the language selected during the donation journey should be retained for relevant transactional communication where technically and legally appropriate.

The application should avoid assuming that a device language automatically represents the user's preferred communication language.

### 11.3 Privacy and Content

Notifications must remain concise and must not expose sensitive beneficiary information.

Localization must not introduce additional personal information or change the sensitivity of a message.

### 11.4 Transactional Consistency

A transaction initiated in one language must retain consistent financial and operational meaning in subsequent communications.

For example, a donor who completes a donation in French should receive a French confirmation where the selected preference is retained and the relevant channel supports it.

The underlying transaction record remains language-independent.

## 12. Web and Native Mobile Localization

### 12.1 Web Application

The web application should:

- Support French and English language selection.
- Maintain the selected language across relevant navigation.
- Use locale-aware formatting.
- Support localized routes or equivalent language-aware URL behavior where appropriate.
- Preserve campaign deep links.
- Ensure that public pages are correctly localized and discoverable where applicable.
- Provide accessible language-switching controls.
- Avoid content layout failures caused by longer translated strings.

The final routing and localization implementation should be documented in the web platform implementation guidelines.

### 12.2 Native Mobile Application

The mobile application should:

- Support French and English.
- Respect the selected in-app language.
- Provide accessible language selection.
- Handle text expansion and platform-specific typography.
- Localize native dialogs and application-generated feedback.
- Support appropriate accessibility labels.
- Preserve user context when changing languages.
- Respect operating-system conventions without allowing automatic detection to override explicit user preference.

The application must define how its in-app language preference interacts with the operating-system language.

### 12.3 Shared Localization Foundations

Both applications should share:

- Language codes.
- Approved terminology.
- Translation meaning.
- Localization key conventions where practical.
- Content quality standards.
- Formatting rules.
- Localization acceptance criteria.

The actual implementation may use platform-specific localization technologies.

The strategy requires consistent outcomes, not necessarily identical technical implementations.

## 13. Localization and Accessibility

Localization and accessibility must be evaluated together.

Requirements include:

- Correct language metadata for interface content.
- Appropriate language identification for translated campaign content.
- Accessible language selectors.
- Screen reader support for localized labels and messages.
- Correct reading order.
- Sufficient space for translated content.
- Support for text resizing.
- Avoidance of text embedded in images where equivalent accessible text is required.
- Clear communication when content is available in another language.

Where campaign content switches language independently of the interface, the displayed content should expose the appropriate language information to assistive technologies.

## 14. Localization Quality Assurance

Localization quality must be validated throughout design, development, and release.

### 14.1 Translation Review

Translations should be reviewed for:

- Accuracy.
- Natural language.
- Contextual appropriateness.
- Consistent terminology.
- Financial correctness.
- Respectful and inclusive language.
- Clarity for the intended audience.

### 14.2 Interface Testing

Both languages must be tested on both platforms.

Testing should include:

- Navigation.
- Forms.
- Validation messages.
- Donation workflows.
- Payment instructions.
- Transaction confirmations.
- Recurring contribution management.
- Notifications.
- Empty and error states.
- Role-specific interfaces.
- Accessibility labels.
- Campaign translation fallbacks.

### 14.3 Layout Testing

Testing must account for:

- Longer translated strings.
- Text wrapping.
- Button dimensions.
- Navigation overflow.
- Form label alignment.
- Modal and dialog sizing.
- Mobile screen constraints.
- Responsive behavior.
- Text resizing.

No critical action should become inaccessible because a translation is longer than its source text.

### 14.4 Release Validation

A feature must not be considered ready for release if:

- Its essential interface is available in only one supported language.
- Critical payment communication is missing a translation.
- Important validation or error messages remain untranslated.
- A translated label changes the meaning of a financial commitment.
- Campaign fallback behavior is misleading.
- Localization causes essential interactions to break.
- Assistive technologies cannot correctly identify relevant language changes.

## 15. Translation Governance and Ownership

Localization must be managed as part of normal product governance.

### 15.1 Responsibilities

**Product Owner**

- Confirms product terminology and intended meaning.
- Approves important user-facing language decisions.
- Ensures localization requirements are included in product scope.

**Design System Owner**

- Maintains localization conventions.
- Ensures consistency with design and content standards.
- Reviews localization-related design decisions.

**UX / Content Contributors**

- Write clear source content.
- Provide translation context.
- Review user-facing wording and terminology.

**Engineering Team**

- Implements the localization architecture.
- Prevents hardcoded user-facing strings.
- Maintains translation key integrity.
- Implements locale-aware formatting.
- Ensures appropriate fallback behavior.

**Translation Reviewers**

- Review translation accuracy and naturalness.
- Validate terminology consistency.
- Identify cultural or contextual issues.
- Review high-impact financial and operational content.

**QA Contributors**

- Test both languages across supported platforms.
- Validate functional and visual behavior.
- Identify missing or inconsistent translations.

### 15.2 Translation Source of Truth

The project must maintain a controlled source of truth for approved translations.

The exact file structure and translation management tooling should be documented during implementation planning.

Translation changes should be version-controlled and traceable.

### 15.3 Translation Changes

Changes to user-facing terminology should be reviewed before implementation.

Important terminology changes should be reflected in:

- Translation resources.
- Content documentation.
- Terminology glossary.
- Relevant component or screen specifications.
- User-facing support material where applicable.

## 16. Localization Anti-Patterns

The following practices are not acceptable:

- Translating only navigation while leaving important workflows in one language.
- Hardcoding visible strings inside reusable components.
- Treating automatic browser language detection as a permanent user preference.
- Replacing missing translations silently.
- Presenting untranslated campaign content as translated.
- Concatenating independently translated sentence fragments.
- Using the same translation for different meanings without review.
- Formatting currency or dates through manual string manipulation.
- Allowing language switching to silently alter transaction information.
- Sending transactional messages in an unrelated language without a defined preference policy.
- Using images containing essential text without accessible localized alternatives.
- Treating machine translation as automatically approved content.
- Delaying English support until after the initial release.

## 17. Open Decisions and Validation Requirements

The following items require additional definition before implementation is finalized.

| ID      | Decision or validation item         | Required outcome                                                      |
| ------- | ----------------------------------- | --------------------------------------------------------------------- |
| LOC-001 | Initial default language            | Confirm the default when no user preference is available              |
| LOC-002 | Language preference persistence     | Define guest, device, browser, and account preference behavior        |
| LOC-003 | Translation management architecture | Select the technical source of truth and workflow                     |
| LOC-004 | Translation review process          | Define approval requirements and responsible reviewers                |
| LOC-005 | Campaign translation workflow       | Define how translations are created, reviewed, published, and updated |
| LOC-006 | Campaign fallback presentation      | Approve exact interface behavior for unavailable translations         |
| LOC-007 | Locale and regional formatting      | Confirm supported locale configuration                                |
| LOC-008 | Notification language precedence    | Define preference rules for each communication channel                |
| LOC-009 | Payment provider localization       | Validate CamPay language behavior and external interface limitations  |
| LOC-010 | Receipt language behavior           | Define language selection for generated receipts                      |
| LOC-011 | Language-aware web routing          | Define localized URL and routing conventions                          |
| LOC-012 | Mobile language preference          | Define interaction with operating-system language settings            |
| LOC-013 | Translation coverage monitoring     | Define how missing and outdated translations are detected             |
| LOC-014 | Future language support             | Establish the process for introducing additional languages            |

These decisions must be recorded through the established Design System governance process.

They must not be interpreted as permission to postpone the confirmed French and English launch requirement.

## 18. Relationship with Other Documents

| Document                                              | Relationship                                                               |
| ----------------------------------------------------- | -------------------------------------------------------------------------- |
| `00-governance/design-principles.md`                  | Establishes the values that inform accessible and inclusive communication. |
| `00-governance/contribution-guidelines.md`            | Defines how localization changes should be contributed and reviewed.       |
| `01-product-foundations/product-vision.md`            | Establishes bilingual accessibility as part of the product direction.      |
| `01-product-foundations/ux-vision.md`                 | Defines the desired multilingual user experience.                          |
| `01-product-foundations/product-context.md`           | Describes the linguistic and operating environment.                        |
| `01-product-foundations/experience-principles.md`     | Defines practical experience expectations for localization.                |
| `01-product-foundations/platform-strategy.md`         | Defines localization requirements across web and native mobile.            |
| `02-information-architecture/content-architecture.md` | Defines how localized content is organized and presented.                  |
| `04-visual-foundations/typography.md`                 | Defines typography behavior across supported languages.                    |
| `09-content-and-localization/terminology-glossary.md` | Maintains approved product terminology.                                    |
| `09-content-and-localization/localization-rules.md`   | Defines detailed content localization rules.                               |

## 19. Maintenance and Evolution

This document should be reviewed when:

- A new supported language is introduced.
- The localization architecture changes.
- Translation quality issues are identified.
- New communication channels are introduced.
- Payment or transactional workflows change.
- Platform behavior changes.
- Regulatory or accessibility requirements evolve.

All changes must follow the Design System governance and versioning processes.

## 20. Final Statement

JoyFund's bilingual experience must be complete by design, not assembled through isolated translations.

French and English users must be able to discover campaigns, understand financial commitments, complete donations, manage supported features, and access authorized functionality with equivalent clarity and confidence.

Localization must preserve meaning, respect context, protect users, and remain consistent across platforms.

**Language must never become a barrier to participating in JoyFund or accessing its essential capabilities.**
