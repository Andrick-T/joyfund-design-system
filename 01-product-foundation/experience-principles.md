# Experience Principles

**Project:** JoyFund  
**Document:** Product Foundations — Experience Principles  
**Document ID:** JF-PF-006  
**Version:** 1.0.0  
**Status:** Proposed  
**Owner:** Product / Design System  
**Applies to:** Web Application, Native Mobile Application, Shared Product Experience  
**Last Updated:** December 2026

---

## 1. Purpose

This document defines the experience principles that guide how users interact with JoyFund across its digital products.

While the Design Principles document establishes the fundamental values and standards of the Design System, this document translates those values into practical expectations for product experiences.

It provides a common reference for:

- Designing user journeys and workflows.
- Structuring screens and navigation.
- Defining interaction behavior.
- Writing interface content and feedback messages.
- Evaluating usability and accessibility.
- Reviewing design proposals.
- Making experience-related product decisions.
- Maintaining consistency across web and mobile platforms.

These principles apply to the entire product experience, including public campaign discovery, donations, recurring contribution management, account-based features, frontline operations, and administrative workflows.

They should be used throughout discovery, design, implementation, testing, and continuous improvement.

## 2. Experience Philosophy

JoyFund should make meaningful social support easier to initiate, understand, complete, and manage.

Every interaction should help users accomplish a legitimate goal while preserving their autonomy, confidence, privacy, and dignity.

The experience must account for different levels of digital literacy, varying connectivity conditions, different device capabilities, and the distinct responsibilities of donors and institutional users.

JoyFund must not assume that users understand its internal processes, technical terminology, organizational structure, or payment mechanisms.

The product should make complexity manageable without hiding information that users need to make informed decisions.

### Experience Statement

**Every JoyFund experience should make the next meaningful action clear, safe, accessible, and understandable without creating unnecessary barriers or compromising user control.**

## 3. Core Experience Principles

### 3.1 Make the Next Action Obvious

Users should understand where they are, what they can do, and what will happen when they take an action.

The interface must establish a clear hierarchy between primary actions, secondary actions, supporting information, and contextual navigation.

Practical expectations:

- Every screen should have a recognizable purpose.
- Primary actions should be visually and semantically distinguishable.
- Action labels should describe the expected outcome.
- Navigation should communicate the user's current context.
- Important actions should not compete with unrelated interface elements.
- Users should not have to guess how to proceed.
- Complex workflows should communicate progress and remaining steps.

Avoid:

- Ambiguous labels such as "Continue" when a more descriptive action is possible.
- Multiple competing primary actions.
- Navigation structures that conceal important destinations.
- Interfaces that require users to understand internal product terminology.

**Evaluation question:** Can a first-time user understand the purpose of this screen and identify the next appropriate action?

### 3.2 Reduce Friction Without Removing Understanding

JoyFund should minimize unnecessary effort while preserving the information required for informed decisions.

Reducing friction does not mean hiding important details, skipping meaningful consent, or making consequential actions less understandable.

Practical expectations:

- Request only information necessary for the current task.
- Reuse information already available and legitimately accessible.
- Avoid unnecessary account creation and authentication barriers.
- Use sensible defaults only when they do not create misleading commitments.
- Organize complex information progressively.
- Keep forms focused and proportionate to their purpose.
- Explain requirements when users may not understand why information is needed.

For donation experiences:

- Public campaigns must remain accessible without authentication.
- Donors must be able to complete donations without creating an account.
- Account creation must remain optional.
- The main donation journey should remain within four principal steps.
- Required donor information should be limited to what is necessary for the transaction and applicable operational requirements.

**Evaluation question:** Does every required step provide enough value or protection to justify the effort it asks from the user?

### 3.3 Make Trust Visible Through Interaction

Trust should be established through clear information, predictable behavior, responsible feedback, and reliable operational states.

Users should be able to understand what JoyFund is asking them to do and what the system has actually accomplished.

Practical expectations:

- Present relevant campaign information before requesting a contribution.
- Communicate financial commitments explicitly.
- Distinguish one-time donations from recurring commitments.
- Display payment amounts, frequency, and relevant conditions clearly.
- Explain transaction states accurately.
- Confirm successful operations only after reliable confirmation.
- Provide accessible transaction records and receipts where supported.
- Make cancellation and account-management options discoverable.
- Never imply that a pending transaction has succeeded.

Trust must not depend exclusively on visual appearance, badges, testimonials, or promotional language.

**Evaluation question:** Does the experience give users enough reliable information to understand and trust the action they are about to perform?

### 3.4 Preserve User Control and Autonomy

Users should remain in control of their decisions, contributions, accounts, and interactions with JoyFund.

The interface must not manipulate users into actions through confusing controls, hidden conditions, or unnecessary pressure.

Practical expectations:

- Clearly distinguish optional actions from required actions.
- Make recurring commitments explicit before confirmation.
- Allow users to review relevant information before completing consequential actions.
- Provide clear ways to modify supported settings and commitments.
- Make cancellation accessible and understandable.
- Explain the consequences of cancellation before confirmation.
- Avoid preselected choices that create unexpected financial commitments.
- Do not make account creation a condition for receiving a donation receipt.

For recurring donations:

- The contribution amount and frequency must remain visible during confirmation.
- Users must understand that the contribution will repeat.
- Supported modifications must be discoverable.
- Cancellation must take effect immediately for future scheduled contributions, according to the confirmed product direction.
- Cancellation must not be confused with refunding a transaction that has already been executed.

**Evaluation question:** Can users understand, control, and reverse eligible decisions without unnecessary obstacles?

### 3.5 Design for Human Dignity

JoyFund exists within a social support context. Its experiences must respect the dignity of donors, frontline workers, beneficiaries, and institutional stakeholders.

The product must communicate human needs without reducing individuals to their circumstances.

Practical expectations:

- Use respectful and non-stigmatizing language.
- Represent beneficiaries as people rather than fundraising objects.
- Avoid emotionally manipulative messaging.
- Use authentic and contextually appropriate imagery.
- Avoid exposing sensitive personal circumstances unnecessarily.
- Present operational workflows in a way that supports respectful treatment.
- Avoid language that blames users when they encounter errors or limitations.

Public-facing campaign experiences should provide enough context to explain the purpose of a campaign without disclosing private beneficiary information.

**Evaluation question:** Does the experience respect the dignity and legitimate interests of every person represented or affected by it?

### 3.6 Make Privacy Part of the Experience

Privacy must influence what users can see, enter, share, receive, and access.

It is not sufficient to protect information at the backend while exposing it unnecessarily through the interface.

Practical expectations:

- Display only information relevant to the user's current task.
- Separate public campaign information from private beneficiary records.
- Avoid exposing sensitive beneficiary details in public interfaces.
- Avoid including sensitive information in push notifications, previews, or confirmation messages.
- Communicate why sensitive information is requested when appropriate.
- Use explicit consent where required.
- Avoid unnecessary collection or repetition of personal information.
- Ensure that role-specific interfaces do not reveal information beyond the user's authorized scope.

The interface must reflect permissions enforced by the backend. Hiding an element in the client must never be treated as a security control.

**Evaluation question:** Is every piece of personal or sensitive information visible here necessary, appropriate, and authorized?

### 3.7 Make Every Interaction Purposeful

Every interface element should contribute to understanding, navigation, decision-making, feedback, or task completion.

Visual complexity must not be mistaken for product quality.

Practical expectations:

- Introduce components only when they serve a clear purpose.
- Prefer established interaction patterns over unnecessary novelty.
- Use visual emphasis to communicate genuine hierarchy.
- Avoid decorative elements that compete with important information.
- Keep interaction behavior consistent within similar contexts.
- Use motion only when it communicates state, continuity, or meaningful feedback.
- Ensure that interactive elements behave as users reasonably expect.

A component should not be included merely because it is fashionable, visually appealing, or common in other products.

**Evaluation question:** If this element were removed, would the experience lose meaningful functionality, understanding, or clarity?

### 3.8 Adapt to User Roles and Responsibilities

JoyFund serves people with different objectives, responsibilities, and access privileges.

The experience should adapt to those differences without creating unnecessary fragmentation or confusing navigation.

Practical expectations:

- Present relevant actions according to the authenticated user's role and context.
- Prioritize the tasks users perform most frequently.
- Keep administrative and operational workflows distinct from donor experiences where appropriate.
- Avoid exposing irrelevant functionality.
- Provide sufficient context for sensitive or consequential operations.
- Ensure that role changes and access restrictions are communicated clearly.
- Preserve consistent visual and interaction foundations across role-specific experiences.

Role-aware presentation must always reflect backend-enforced authorization.

A user selecting a role, switching a workspace, or accessing a different interface must not gain permissions simply through client-side interaction.

**Evaluation question:** Does this experience support the user's legitimate responsibilities without exposing unrelated or unauthorized functionality?

### 3.9 Maintain Consistency Without Ignoring Platform Conventions

JoyFund should feel like one coherent product across web and mobile, while respecting the distinct strengths and expectations of each platform.

Consistency should exist at the level of meaning, behavior, identity, and design foundations, not through identical layouts everywhere.

Practical expectations:

- Reuse shared design tokens and semantic foundations.
- Maintain consistent terminology and action meanings.
- Preserve predictable component behavior where the context is equivalent.
- Adapt navigation and layouts to platform conventions.
- Respect native mobile interaction patterns.
- Use web-specific capabilities where they improve information access and productivity.
- Avoid directly reproducing desktop layouts on mobile screens.
- Ensure that responsive web behavior does not compromise usability.

The web application should support richer information structures and content-heavy workflows.

The native mobile application should prioritize focused tasks, direct actions, and efficient interactions.

**Evaluation question:** Does the experience remain recognizably JoyFund while behaving appropriately for the platform on which it is used?

### 3.10 Design for Accessibility and Different Abilities

Users should be able to understand and operate JoyFund regardless of differences in physical ability, sensory perception, cognitive processing, or interaction preferences.

Accessibility must be considered during initial design rather than added after implementation.

Practical expectations:

- Maintain sufficient text and interface contrast.
- Do not use color as the only means of communicating meaning.
- Provide clear labels for interactive controls.
- Support keyboard navigation on the web.
- Respect screen reader semantics and reading order.
- Provide sufficiently large and accessible mobile touch targets.
- Avoid unnecessarily complex language.
- Make error messages understandable and actionable.
- Support text resizing and appropriate content reflow.
- Respect operating-system accessibility settings where applicable.

Accessibility requirements must be validated against the applicable WCAG standards and relevant native platform accessibility guidance.

**Evaluation question:** Can users with different abilities perceive, understand, navigate, and operate this experience?

### 3.11 Treat Localization as a Core Experience Requirement

JoyFund must provide a coherent bilingual experience from its initial release.

French and English are product requirements, not future enhancements.

Practical expectations:

- Make the language selection accessible.
- Preserve the user's selected language across relevant sessions and product areas.
- Use consistent terminology across the application.
- Translate interface labels, validation messages, errors, notifications, and transactional communication.
- Avoid hardcoded user-facing strings in reusable components.
- Allow translated content to accommodate different text lengths.
- Respect appropriate language-specific formatting.
- Handle missing campaign translations transparently.
- Never present untranslated campaign content as though it were translated.

Localization must cover the complete experience, including payment-related messages and system feedback controlled by JoyFund.

**Evaluation question:** Can users complete the same essential tasks with equivalent clarity and functionality in both supported languages?

### 3.12 Communicate System State Honestly

Users should always have a reasonable understanding of whether an operation is in progress, completed, unsuccessful, or awaiting further action.

This is particularly important for financial transactions and operational workflows.

Practical expectations:

- Communicate loading states for operations that take noticeable time.
- Distinguish pending, successful, failed, and cancelled states.
- Avoid ambiguous confirmation messages.
- Explain what users should do when an operation cannot be completed.
- Prevent duplicate submissions where possible.
- Preserve entered information when a recoverable error occurs.
- Provide a clear next step when an operation requires user intervention.
- Ensure that displayed status information reflects reliable system data.

For payment experiences, the interface must not infer success from the user's submission alone. It must reflect the authoritative transaction state received and validated by the application.

**Evaluation question:** Does the interface accurately communicate what the system knows and what the user should expect next?

### 3.13 Design for Recovery, Not Just the Ideal Path

Real users encounter interruptions, mistakes, network failures, expired sessions, payment delays, and unexpected system behavior.

JoyFund must support recovery as a normal part of the experience.

Practical expectations:

- Provide useful feedback when an operation fails.
- Explain whether the user needs to retry, wait, or take another action.
- Preserve user input when safe and technically possible.
- Avoid forcing users to restart an entire workflow unnecessarily.
- Prevent accidental duplicate actions.
- Provide appropriate recovery options for interrupted transactions.
- Handle expired links and authentication sessions clearly.
- Make destructive or irreversible actions explicit before execution.

Error messages should explain the problem in understandable language and offer a practical next step whenever possible.

**Evaluation question:** When something goes wrong, can the user understand what happened and recover without unnecessary effort or risk?

### 3.14 Design for Real Operating Conditions

JoyFund must work in the conditions in which its users actually interact with it.

The experience should not assume uninterrupted connectivity, high-end devices, large screens, or advanced digital literacy.

Practical expectations:

- Keep essential workflows efficient.
- Avoid unnecessary network requests and heavy interface dependencies.
- Provide appropriate loading and retry behavior.
- Make network-dependent operations explicit.
- Avoid losing critical user input during interruptions.
- Consider limited screen space and mobile device constraints.
- Ensure that critical actions remain understandable under constrained conditions.
- Communicate when an operation cannot proceed without connectivity.

The product should distinguish between actions that can safely be performed offline and operations that require a reliable connection.

Payment confirmation, authorization, and other security-sensitive operations must never be represented as completed without authoritative confirmation.

**Evaluation question:** Does the experience remain understandable and recoverable under realistic device and connectivity constraints?

### 3.15 Prefer Simplicity That Supports Long-Term Quality

JoyFund should use interaction patterns and visual structures that remain understandable, maintainable, and consistent as the product evolves.

Simplicity does not mean removing necessary capabilities or reducing complex operational workflows to oversimplified interfaces.

Practical expectations:

- Reuse established components and patterns where appropriate.
- Avoid creating multiple components for equivalent purposes.
- Keep visual and interaction rules understandable.
- Document meaningful exceptions.
- Avoid unnecessary customization of native platform conventions.
- Design reusable patterns around actual product needs.
- Keep shared foundations distinct from platform-specific presentation.
- Introduce complexity only when justified by user or business requirements.

**Evaluation question:** Is this experience understandable to users and sustainable for the teams responsible for maintaining it?

## 4. Experience Principles Across Major Product Areas

The principles above must be interpreted in the context of each major JoyFund product area.

### 4.1 Public Campaign Discovery

Public campaign discovery should:

- Be accessible without authentication.
- Communicate campaign purpose and context clearly.
- Make relevant campaign information easy to find.
- Distinguish verified information from content that requires further validation.
- Protect beneficiary privacy.
- Provide a clear path toward contributing.
- Remain understandable when campaign content is available in only one language.

### 4.2 Donation Experience

The donation experience should:

- Allow users to donate without creating an account.
- Clearly distinguish one-time and recurring contributions.
- Make the amount and frequency explicit.
- Request only necessary donor information.
- Explain the payment process.
- Provide accurate transaction feedback.
- Avoid unnecessary interruptions.
- Offer optional account creation without obstructing completion.

The main donation journey should remain within four principal steps:

1. Contribution selection.
2. Donor information.
3. Payment.
4. Confirmation.

### 4.3 Recurring Donation Management

Recurring contribution management should:

- Make active commitments understandable.
- Display contribution amount and frequency.
- Provide a clear modification process.
- Make cancellation discoverable.
- Explain when cancellation takes effect.
- Distinguish future scheduled contributions from already executed transactions.
- Support secure management for donors who do not have an account, subject to validated verification mechanisms.

The experience must not promise automatic weekly renewals or specific payment methods until the corresponding CamPay capabilities have been confirmed.

### 4.4 Donor Account Experience

Account-based experiences should provide value without making account ownership a prerequisite for public access or donations.

They should help donors:

- Review available contribution history.
- Access relevant receipts and records.
- Manage supported recurring commitments.
- Update account information.
- Manage communication preferences where supported.

The experience should clearly distinguish account-based management from secure guest access.

### 4.5 Frontline Experience

The frontline mobile experience should prioritize operational clarity, efficiency, and protection of beneficiary information.

It should:

- Require authentication.
- Reflect the user's authorized role and assignments.
- Prioritize frequent operational tasks.
- Minimize unnecessary data entry.
- Communicate validation and operational states clearly.
- Protect sensitive information from unnecessary exposure.
- Support recovery from interruptions.
- Avoid presenting unsupported permissions or workflows.

### 4.6 Administrative Experience

Administrative experiences should support responsible oversight and efficient operations.

They should:

- Present information according to the administrator's authorized scope.
- Make important statuses and exceptions visible.
- Support accurate review and decision-making.
- Clearly distinguish routine operations from sensitive actions.
- Provide confirmation for consequential operations.
- Preserve relevant accountability and audit context.
- Avoid unnecessary dashboard complexity.

## 5. Experience Evaluation Framework

Every meaningful screen, journey, interaction, or feature should be reviewed against the following dimensions.

| Dimension       | Evaluation focus                                               |
| --------------- | -------------------------------------------------------------- |
| Clarity         | Is the purpose and next action understandable?                 |
| Usability       | Can the task be completed without unnecessary effort?          |
| Trust           | Are relevant information and outcomes communicated accurately? |
| User control    | Can users understand and manage their decisions?               |
| Dignity         | Are people represented and treated respectfully?               |
| Privacy         | Is information visibility appropriate and authorized?          |
| Accessibility   | Can users with different abilities operate the experience?     |
| Localization    | Is the experience complete in French and English?              |
| Resilience      | Can users understand and recover from failures?                |
| Platform fit    | Does the experience respect its target platform?               |
| Maintainability | Is the interaction pattern sustainable and consistent?         |

### 5.1 Review Questions

Before approving an experience, reviewers should consider:

1. What user need or task does this experience address?
2. Is the primary purpose immediately understandable?
3. Are the required actions and their consequences clear?
4. Is every requested piece of information necessary?
5. Are privacy and authorization requirements respected?
6. Can users complete the task without unnecessary barriers?
7. Are important system states communicated honestly?
8. Are errors recoverable?
9. Does the experience work in both supported languages?
10. Does it follow the conventions of its target platform?
11. Does it respect accessibility requirements?
12. Can the experience be maintained without unnecessary complexity?

### 5.2 Critical Experience Failures

An experience must not be approved merely because it looks polished or functions along the ideal path.

The following conditions require correction before release:

- A donation requires an account when the product requirement allows guest donations.
- A recurring commitment is not clearly distinguished from a one-time contribution.
- A payment is presented as successful without reliable confirmation.
- Sensitive beneficiary information is exposed to unauthorized users.
- An action appears available without the corresponding backend authorization.
- Users cannot understand how to manage or cancel an eligible recurring commitment.
- A critical workflow is unavailable or materially incomplete in either supported language.
- Essential interactions cannot be operated accessibly.
- A failure can cause duplicate or misleading financial operations.
- A consequential action is performed without adequate user understanding or confirmation.

## 6. Relationship with Other Documents

This document complements the following product and design references:

| Document                                               | Relationship                                                        |
| ------------------------------------------------------ | ------------------------------------------------------------------- |
| `00-governance/design-principles.md`                   | Defines the fundamental values that inform experience decisions.    |
| `01-product-foundations/product-vision.md`             | Establishes the product's purpose and intended value.               |
| `01-product-foundations/ux-vision.md`                  | Defines the desired overall user experience.                        |
| `01-product-foundations/product-context.md`            | Explains the operational and technical environment.                 |
| `01-product-foundations/user-personas.md`              | Describes the user perspectives that inform experience design.      |
| `01-product-foundations/user-roles-and-permissions.md` | Defines the role and authorization context.                         |
| `01-product-foundations/platform-strategy.md`          | Defines the relationship between web and native mobile experiences. |
| `01-product-foundations/localization-strategy.md`      | Establishes the product's multilingual requirements.                |

Detailed implementation requirements should be defined in the relevant UX, component, accessibility, security, and platform documentation.

## 7. Maintenance and Evolution

Experience principles should remain stable enough to provide consistent direction while allowing the product to evolve.

This document should be reviewed when:

- Major product capabilities are introduced.
- User research reveals important changes in user needs.
- Platform strategy changes.
- Accessibility or privacy requirements evolve.
- Significant usability problems are identified.
- Existing principles become ambiguous or difficult to apply.

Changes must follow the Design System governance and versioning processes.

Any proposed exception should include its justification, affected experience areas, potential user impact, and approval record.

## 8. Final Statement

JoyFund's experience quality must be measured by more than visual consistency or successful implementation.

A good experience helps people understand, decide, act, and recover with confidence. It protects the dignity and privacy of those represented by the platform, respects the responsibilities of those operating it, and makes meaningful participation accessible without unnecessary barriers.

**Every JoyFund interaction should serve a clear human purpose, communicate honestly, and help users move forward with confidence.**
