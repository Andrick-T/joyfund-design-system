# JoyFund Frontend Engineering Instructions

## 1. Project Objective

Implement the JoyFund frontend using the official JoyFund Design System as the primary product, UX, visual, and interaction specification.

The objective is production-quality implementation, not visual approximation.

## 2. Specification Authority

The `joyfund-design-system/` repository is the authoritative reference for:

- Product requirements.
- User roles and permissions.
- Information architecture.
- Navigation and route structure.
- User journeys and interaction flows.
- Visual identity.
- Design tokens.
- Component specifications.
- Application patterns.
- Screen specifications.
- Localization.
- Accessibility.
- Security and trust requirements.

Never invent product behavior or silently override documented decisions.

## 3. Specification Reading Rules

Before implementing a feature or screen:

1. Read its corresponding screen specification.
2. Read the associated user journey or user flow.
3. Read the relevant application architecture and navigation documentation.
4. Identify the components and patterns it depends on.
5. Read the relevant design token definitions.
6. Read applicable accessibility, localization, and security requirements.

Follow cross-references where necessary.

Do not assume that a document is approved simply because it exists.

If a required specification is missing, empty, contradictory, or unresolved, report the issue before implementation.

## 4. Existing Application Architecture

Inspect the existing application before proposing architectural changes.

Preserve existing:

- Framework and runtime.
- Routing conventions.
- API integration.
- Authentication mechanisms.
- State management.
- Existing working functionality.
- Project-specific conventions.

Do not introduce a new framework, state-management library, component library, or architectural pattern without a justified requirement.

Prefer JavaScript and JSX for new client implementation unless
the existing application imposes a specific constraint.

## 5. Design System Compliance

- Consume centralized design tokens.
- Prefer semantic tokens over primitive values.
- Respect platform-specific visual rules.
- Implement reusable components according to their specifications.
- Avoid arbitrary colors, spacing, typography, borders, and shadows.
- Avoid generic AI-generated UI conventions.
- Do not introduce decorative components without functional purpose.
- Preserve the human-centered visual identity of JoyFund.

Never use excessive rounded cards, unnecessary shadows, decorative gradients, or repetitive container layouts.

## 6. Product Requirements

The implementation must preserve these requirements:

- French and English are supported from launch.
- Public campaigns are accessible without authentication.
- Donations do not require account creation.
- Account creation remains optional.
- One-time and recurring donation journeys are supported.
- Recurring contribution management respects documented rules.
- CamPay integration reflects actual payment capabilities.
- Frontline personnel authenticate.
- Sensitive beneficiary information follows least-privilege access.

Never implement frontend-only authorization as a security mechanism.

Never invent successful payment responses or transaction states.

## 7. Implementation Workflow

Work in small, independently verifiable milestones.

For each milestone:

1. Inspect the existing implementation.
2. Read the relevant specifications.
3. Define the implementation scope.
4. Identify dependencies.
5. Implement the required functionality.
6. Test affected functionality.
7. Review responsive behavior.
8. Review accessibility.
9. Verify French and English.
10. Report completed work and outstanding issues.

Do not implement unrelated features in the same milestone.

## 8. Quality Requirements

- No unnecessary code duplication.
- No dead components or unused abstractions.
- No hardcoded content where localization is required.
- No arbitrary styling outside the token system.
- No broken navigation.
- No inaccessible interactive controls.
- No unexplained API assumptions.
- No silent modification of existing business logic.

Run relevant linting, build, type checks where applicable, and automated tests.

## 9. Git and Change Management

- Do not write to GitHub.
- Do not push or merge branches.
- Do not commit automatically.
- Do not modify the design-system repository.
- Keep changes limited to the approved implementation scope.
- Report modified files and any necessary migration steps.

## 10. Completion Reporting

At the end of each milestone, report:

- Implemented functionality.
- Files created or modified.
- Specifications implemented.
- Components introduced or reused.
- Tests executed and their results.
- Responsive and accessibility verification.
- Outstanding issues.
- Deviations from specifications, if any.

A milestone is not complete merely because the code has been generated.
