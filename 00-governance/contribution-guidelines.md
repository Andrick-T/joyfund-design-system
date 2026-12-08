# Contribution Guidelines

**Project:** JoyFund Design System  
**Document:** Contribution Guidelines  
**Version:** 1.0.0  
**Status:** Proposed  
**Owner:** Design System Owner  
**Last Updated:** December 2026

---

## 1. Purpose

These guidelines define how contributors participate in the evolution, documentation, design, and implementation of the JoyFund Design System.

They establish a consistent contribution process for designers, developers, product stakeholders, quality assurance contributors, and other authorized collaborators.

The objective is to ensure that every contribution:

- Supports JoyFund's product vision and user needs.
- Respects established design principles and product decisions.
- Maintains consistency across web and native mobile experiences.
- Improves usability, accessibility, and trust.
- Is properly documented and traceable.
- Avoids unnecessary complexity and duplication.
- Can be maintained by the team over time.

These guidelines apply to all contributions, regardless of whether they affect product foundations, UX documentation, visual foundations, design tokens, components, patterns, screen specifications, or implementation conventions.

---

## 2. Scope of Contributions

Contributions may affect any part of the design-system repository.

### 2.1 Product and UX Foundations

Examples include:

- Refining product and experience requirements.
- Documenting user roles and responsibilities.
- Improving user journeys.
- Defining navigation and information architecture.
- Clarifying interaction patterns.
- Identifying usability problems.

### 2.2 Visual Foundations

Examples include:

- Proposing color or typography changes.
- Defining layout and spacing rules.
- Documenting iconography.
- Establishing imagery and photography guidelines.
- Specifying motion and animation behavior.

### 2.3 Design Tokens

Examples include:

- Adding primitive tokens.
- Defining semantic tokens.
- Introducing platform-specific token mappings.
- Updating token naming conventions.
- Removing redundant or obsolete tokens.

### 2.4 Components

Examples include:

- Proposing a new component.
- Improving an existing component specification.
- Documenting component states and variants.
- Defining responsive or native behavior.
- Establishing accessibility requirements.

### 2.5 Patterns and Templates

Examples include:

- Improving donation workflows.
- Documenting recurring contribution management.
- Defining application shells.
- Establishing dashboard patterns.
- Improving operational workflows.

### 2.6 Platform Implementation

Examples include:

- Documenting web implementation conventions.
- Documenting native mobile conventions.
- Improving responsive behavior specifications.
- Aligning implementation with approved design tokens.
- Identifying platform-specific constraints.

---

## 3. Contribution Principles

All contributions must follow the principles below.

### 3.1 User-Centered Contributions

A contribution must address a real user need, usability problem, product requirement, or maintainability concern.

New components, patterns, and interactions must have a clear purpose.

### 3.2 Consistency with Existing Decisions

Contributors must review the relevant documentation and Decision Log before proposing changes.

An existing decision must not be contradicted silently.

When a contribution requires changing an established direction, the contributor must explain why and follow the decision-revision process.

### 3.3 Simplicity and Maintainability

Contributors should prefer the simplest solution that satisfies the requirement.

Avoid:

- Unnecessary components.
- Duplicate design tokens.
- Redundant interaction patterns.
- Excessive component variants.
- Platform-specific exceptions without justification.
- Overly abstract systems that are difficult to implement or maintain.

### 3.4 Accessibility by Default

Accessibility must be considered from the beginning of a contribution.

It must not be treated as a separate improvement to be added after implementation.

### 3.5 Platform Awareness

Contributors must distinguish between shared foundations and platform-specific experiences.

A web pattern must not automatically be copied into the native mobile application.

### 3.6 Documentation Before Adoption

A new or modified design-system standard must be documented before it is treated as an approved reference for implementation.

### 3.7 Evidence and Rationale

Significant contributions must explain the problem they address and the reasoning behind the proposed solution.

Visual preference alone is insufficient justification for a major change.

---

## 4. Before Making a Contribution

Before proposing a change, contributors should:

1. Identify the problem or requirement.
2. Review the relevant documentation.
3. Check the existing Decision Log.
4. Identify affected platforms and user roles.
5. Check whether an existing component, token, or pattern already solves the problem.
6. Consider accessibility, localization, security, and maintainability implications.
7. Determine whether the contribution requires a governance decision.

This preliminary review helps prevent duplication and conflicting specifications.

---

## 5. Standard Contribution Process

All standard contributions should follow a consistent process.

### Step 1 — Identify the Need

Clearly describe the issue, opportunity, or requirement.

A contribution should not begin with the assumption that a new component or visual treatment is necessary.

Start by understanding the actual problem.

### Step 2 — Define the Proposed Change

Explain:

- What should change.
- Why the change is necessary.
- Which users are affected.
- Which platforms are affected.
- Which existing standards may be impacted.

### Step 3 — Evaluate the Impact

Consider the consequences for:

- Product requirements.
- User journeys.
- Navigation and information architecture.
- Visual foundations.
- Design tokens.
- Existing components.
- Accessibility.
- Localization.
- Privacy and security.
- Web and mobile implementation.

### Step 4 — Prepare the Contribution

Update the appropriate documentation and provide supporting design or implementation references where necessary.

The contribution must be understandable without relying on undocumented conversations.

### Step 5 — Review

The contribution must be reviewed by the appropriate stakeholders according to its scope and decision level.

Cross-platform, security-sensitive, payment-related, or foundational changes require broader review.

### Step 6 — Approve

Approval must follow the authority and decision-making rules defined in:

`00-governance/design-governance.md`

Contributors must not independently treat an unapproved proposal as an established standard.

### Step 7 — Integrate and Update References

Once approved:

- Update the relevant documentation.
- Update the Decision Log when necessary.
- Update affected component or token inventories.
- Identify implementation implications.
- Record the change where appropriate.

### Step 8 — Validate

Confirm that the resulting documentation or implementation is consistent with the approved direction.

Validation may include design review, accessibility review, implementation review, or usability testing.

---

## 6. Contribution Requirements by Area

### 6.1 Product and UX Documentation

Contributions to product foundations, information architecture, user journeys, and interaction patterns must:

- Identify the relevant user group.
- Describe the context and user objective.
- Define the expected behavior.
- Include relevant constraints and edge cases.
- Identify dependencies on other workflows.
- Respect established product requirements.

A user journey must describe the experience from the user's perspective, not merely list application screens.

A user flow must describe the sequence of actions, decisions, system responses, and possible outcomes.

### 6.2 Visual Foundations

Contributions to visual foundations must:

- Follow the approved brand direction.
- Explain the intended visual or functional purpose.
- Maintain sufficient readability and contrast.
- Consider web and native mobile differences.
- Avoid decorative elements without a meaningful role.
- Remain consistent with the wider visual language.

Brand assets and official identity references must be checked before changing established visual specifications.

### 6.3 Design Tokens

Every new token must have a clear semantic or technical purpose.

Contributors must:

- Follow the existing token architecture.
- Use consistent naming conventions.
- Avoid duplicating existing values.
- Distinguish primitive values from semantic roles.
- Document platform-specific mappings where necessary.
- Identify affected components and interfaces.
- Consider the impact of changing an existing token.

A token must not be introduced solely to accommodate one isolated screen when an existing semantic token already serves the same purpose.

### 6.4 Components

Before proposing a new component, contributors must determine whether an existing component can be extended without introducing unnecessary complexity.

A component contribution should document:

- Purpose.
- Appropriate use cases.
- Anatomy and structure.
- Variants.
- States.
- Interaction behavior.
- Responsive behavior.
- Web-specific behavior, where applicable.
- Native mobile behavior, where applicable.
- Accessibility requirements.
- Localization considerations.
- Content requirements.
- Relevant edge cases.

Components should be designed around reusable behavior and clear responsibilities rather than visual similarity alone.

### 6.5 Patterns and Templates

A pattern must solve a repeatable interaction or workflow problem.

Contributors must explain:

- The user objective.
- The context in which the pattern is used.
- The expected sequence of interactions.
- Relevant system responses.
- Error and recovery scenarios.
- Platform-specific adaptations.
- Related components.

Patterns must not duplicate component-level documentation unnecessarily.

### 6.6 Screen Specifications

Every screen specification should describe:

- Screen purpose.
- Target user and role.
- Entry points.
- Main content hierarchy.
- Primary and secondary actions.
- Relevant components.
- Interaction behavior.
- Loading, empty, success, and error states.
- Responsive or native adaptations.
- Accessibility requirements.
- Localization considerations.
- Security and privacy constraints, where applicable.

A screen specification must remain consistent with its corresponding user journey and flow.

---

## 7. Special Contribution Requirements for JoyFund

Certain areas of JoyFund require additional care because of their impact on trust, money, privacy, and operational responsibilities.

### 7.1 Donation Experience

Contributions affecting donation flows must preserve the following requirements:

- Campaigns remain publicly accessible without authentication.
- Donations do not require account creation.
- Account creation remains optional.
- The standard donation journey contains no more than four main steps.
- One-time and recurring donations are supported as product requirements.
- Weekly recurring contributions are the initial recurring frequency.
- Donors must receive a clear transaction outcome.
- Payment states must be communicated accurately.

Any proposed change that introduces mandatory registration or additional donation steps must be reviewed as a product-level change.

### 7.2 Payment Experience

Payment-related contributions must consider:

- Available payment methods.
- Provider authorization and payment requirements.
- Pending, successful, and failed transactions.
- Retry and recovery behavior.
- Duplicate submission prevention.
- Transaction confirmation.
- Recurring contribution management.
- Cancellation and refund distinctions.

A design specification must not promise payment capabilities that have not been technically verified.

### 7.3 Recurring Contributions

Contributions affecting recurring donations must preserve donor control.

The experience must clearly communicate:

- Contribution amount.
- Recurrence frequency.
- Next scheduled contribution, when known.
- Current commitment status.
- Modification options.
- Cancellation behavior.

Guest donors must have a secure way to manage their recurring commitments without being forced to create an account.

### 7.4 Beneficiary Information

Contributions involving beneficiary data must:

- Respect privacy and dignity.
- Distinguish public campaign information from private operational information.
- Avoid unnecessary exposure of personal information.
- Use realistic and appropriate content in design examples.
- Respect backend-enforced access restrictions.

No contribution may assume that hiding an element in the interface is sufficient to protect sensitive information.

### 7.5 Frontline Workflows

Frontline contributions must consider:

- Mandatory authentication.
- Role-specific responsibilities.
- Institution and assignment context.
- Appropriate access to beneficiary records.
- Operational clarity.
- Error prevention.
- Clear feedback after sensitive actions.

The mobile application must adapt to the user's authorized role without assuming that the selected client-side role grants access.

### 7.6 Localization

All user-facing interface contributions must support French and English.

Contributors must:

- Avoid hardcoded interface strings.
- Consider differences in text length.
- Provide meaningful labels and descriptions.
- Avoid ambiguous abbreviations.
- Consider locale-specific date, number, currency, and phone-number formats.
- Identify translation dependencies.

Untranslated content must have an explicit fallback behavior.

---

## 8. Design Review Requirements

A contribution must be reviewed at a level appropriate to its impact.

### 8.1 Standard Review

Standard review applies to changes such as:

- Clarifying existing documentation.
- Improving an existing component specification.
- Correcting minor inconsistencies.
- Updating examples.
- Refining an existing pattern without changing its behavior.

### 8.2 Cross-Functional Review

Cross-functional review is required for changes affecting:

- Shared design foundations.
- Multiple user roles.
- Web and mobile behavior.
- Core user journeys.
- Accessibility standards.
- Authentication and authorization experiences.
- Payment workflows.
- Sensitive information display.

### 8.3 Formal Governance Review

Formal governance review is required for changes that:

- Modify established product requirements.
- Introduce new design-system foundations.
- Change major platform direction.
- Introduce significant exceptions.
- Affect security or privacy assumptions.
- Contradict an existing confirmed or accepted decision.

The applicable approval authority is defined in the Design Governance document.

---

## 9. Documentation Standards

All contributions must follow the repository's documentation conventions.

### 9.1 Language

The design-system documentation is maintained in English for consistency.

The product itself must support French and English.

### 9.2 File Naming

Use descriptive, lowercase kebab-case names.

Examples:

- `donation-experience.md`
- `color-system.md`
- `native-patterns.md`
- `guest-access.md`

### 9.3 Structure

Documents should have:

- A clear title.
- A defined purpose.
- Relevant scope.
- Logical sections.
- Explicit requirements and constraints.
- References to related documentation.

### 9.4 Writing Style

Documentation should be:

- Clear.
- Precise.
- Professional.
- Consistent.
- Implementation-aware.
- Free of unnecessary repetition.

Avoid vague instructions such as "make it modern" or "use a clean design" without defining the expected behavior or visual outcome.

### 9.5 Cross-References

When a contribution changes a requirement, decision, or specification, all affected documents must be identified.

Do not leave contradictory descriptions across the repository.

---

## 10. Contribution Quality Checklist

Before submitting a contribution, verify the following.

### Product and UX

- [ ] The problem or requirement is clearly defined.
- [ ] The relevant user group is identified.
- [ ] The proposed change supports an actual user need.
- [ ] Existing product decisions are respected.
- [ ] Relevant user journeys and flows are consistent.

### Design and Components

- [ ] Existing components and patterns were reviewed.
- [ ] The proposed solution has a clear purpose.
- [ ] Reuse and maintainability were considered.
- [ ] Visual hierarchy and interaction behavior are documented.
- [ ] Platform-specific differences are addressed where necessary.

### Accessibility and Localization

- [ ] Accessibility implications have been considered.
- [ ] Keyboard and assistive-technology behavior is documented where relevant.
- [ ] French and English are supported.
- [ ] Text expansion and localized formatting have been considered.

### Security and Trust

- [ ] Privacy implications have been considered.
- [ ] Sensitive information is appropriately protected.
- [ ] Authentication and authorization boundaries remain clear.
- [ ] Payment states and outcomes are accurately represented.

### Documentation and Governance

- [ ] The correct repository location is used.
- [ ] Naming conventions are followed.
- [ ] Related documents are updated or identified.
- [ ] The Decision Log is updated when required.
- [ ] Required reviews and approvals have been obtained.

---

## 11. Contribution Ownership

Contributors are responsible for the quality and completeness of the changes they propose.

The following responsibilities apply:

| Role                              | Contribution Responsibility                                                                       |
| --------------------------------- | ------------------------------------------------------------------------------------------------- |
| Product Owner                     | Validates product requirements and business priorities.                                           |
| Design System Owner               | Maintains consistency, documentation quality, and design-system direction.                        |
| UX/UI Contributors                | Develop user journeys, interaction specifications, visual foundations, and component definitions. |
| Engineering Lead                  | Reviews technical feasibility and implementation implications.                                    |
| Platform Engineers                | Validate web and native implementation conventions.                                               |
| QA and Accessibility Contributors | Review usability, accessibility, and quality requirements.                                        |
| Product Stakeholders              | Provide relevant operational and domain expertise.                                                |

One contributor may hold multiple responsibilities, depending on the team's size and organization.

---

## 12. Contribution Exceptions

Exceptions may be necessary when an established standard cannot reasonably satisfy a specific product or platform requirement.

An exception must:

- Identify the standard being bypassed.
- Explain why the standard is unsuitable.
- Define the affected scope.
- Describe the proposed alternative.
- Evaluate accessibility, security, and maintainability implications.
- Identify whether the exception is temporary or permanent.
- Receive the appropriate approval.

Exceptions must be documented and must not silently become new general standards.

Refer to:

`00-governance/design-governance.md`

---

## 13. Continuous Improvement

The contribution process itself should remain practical and proportionate.

The Design System Owner should periodically evaluate:

- Whether documentation is sufficiently clear.
- Whether contributors can locate the correct specifications.
- Whether duplicated patterns are emerging.
- Whether approval processes introduce unnecessary delays.
- Whether implementation consistently follows approved standards.
- Whether user feedback reveals gaps in the design system.

These guidelines may be revised when the team's structure, product scope, or contribution practices evolve.

---

## 14. Final Statement

The JoyFund Design System is a shared product foundation.

Its quality depends not only on the quality of individual design decisions, but also on the discipline with which those decisions are proposed, reviewed, documented, and maintained.

Every contribution should make JoyFund clearer, more trustworthy, more accessible, or easier to maintain.

**Contribute with purpose. Document with precision. Preserve consistency.**
