# Mobile Component Guidelines

## 1. Purpose

This document defines the principles for designing and implementing reusable components in the JoyFund native mobile applications for iOS and Android.

The mobile application is primarily designed for donors, with a secondary operational experience for frontline users.

Its components must support focused, task-oriented interactions while preserving JoyFund's shared visual identity, design foundations, and business consistency.

## 2. Native-First Approach

Mobile components must follow native platform conventions rather than reproduce Web components inside a mobile layout.

- Use platform-appropriate interaction patterns.
- Respect iOS and Android navigation, input, gesture, and system behaviors.
- Prefer native controls when they provide a more familiar and accessible experience.
- Adapt presentation where platform conventions differ, without changing underlying product behavior.
- Avoid embedding Web-style navigation or desktop interaction patterns into the mobile application.

The mobile application remains a distinct product experience, not a compressed version of the Web application.

## 3. Shared Foundations

Mobile components must use the shared JoyFund design foundations wherever applicable.

These include:

- Brand identity and visual principles.
- Color semantics and design tokens.
- Typography roles and hierarchy.
- Spacing and layout foundations.
- Borders, surfaces, and elevation.
- Iconography.
- Interaction states.
- Accessibility and localization standards.

Platform-specific adaptations may change how a component is presented or interacted with, but must not introduce inconsistent visual semantics or duplicate design decisions unnecessarily.

## 4. Component Responsibilities

Each component must have a clearly defined responsibility.

- Foundational components provide reusable visual and interaction primitives.
- Composite components combine primitives into more meaningful controls or interface structures.
- Domain components present JoyFund concepts such as campaigns, donations, beneficiaries, and transactions.

Components should not independently own unrelated business logic, data retrieval, authorization, or workflow orchestration.

Keep state ownership explicit. Components may manage local interaction state, while application-level and server-backed state remain outside presentation components.

## 5. Native Interaction

Mobile interactions must be designed around touch as the primary input method.

- Make interactive targets comfortably touchable.
- Provide clear pressed, selected, disabled, loading, and error states where applicable.
- Avoid relying on hover interactions.
- Keep gestures discoverable and consistent with platform expectations.
- Do not use gestures as the only way to access important actions.
- Prevent accidental activation of destructive or consequential actions.
- Preserve input and interaction context when users navigate between related screens.

Respect system safe areas, keyboard behavior, status bars, and device navigation conventions.

## 6. Component Layout and Density

Mobile components must prioritize readability, focus, and efficient task completion.

- Prefer clear vertical hierarchy over unnecessary multi-column layouts.
- Keep primary actions visible and easy to reach.
- Avoid excessive nested containers and decorative surfaces.
- Use spacing to communicate grouping and hierarchy.
- Allow text and content to grow naturally.
- Avoid fixed heights that truncate content or conflict with accessibility settings.
- Account for different screen sizes and display scaling.

Do not turn every component into a rounded card. Use containers, borders, and surfaces only when they clarify structure or interaction.

## 7. Navigation and Screen Context

Mobile components must respect the application's native navigation model.

- Use the shared mobile navigation principles for primary destinations.
- Use native back navigation for hierarchical movement.
- Use appropriate native presentation for menus, sheets, and temporary interactions.
- Keep navigation state separate from component-local presentation state.
- Preserve relevant task context when opening and dismissing secondary interfaces.

Donor and frontline users share the same application, but their navigation destinations and available actions must reflect their authorized workspace.

## 8. Forms and Input

Mobile forms must reduce typing effort while maintaining clarity and accuracy.

- Use appropriate native keyboards for text, numbers, telephone numbers, and monetary values.
- Provide clear labels and concise supporting information.
- Keep validation messages close to the relevant input.
- Preserve entered values when correcting errors or navigating between steps.
- Avoid unnecessary fields and repeated information.
- Ensure controls remain accessible when the software keyboard is visible.
- Respect native autofill and input assistance where appropriate.

For financial inputs, preserve the currency and formatting rules defined by the shared design system. Never rely on visual formatting alone to establish the underlying monetary value.

## 9. Component States and Feedback

Components must communicate their state clearly and consistently.

Relevant states include:

- Default.
- Focused, where applicable.
- Pressed.
- Selected.
- Disabled.
- Loading.
- Success.
- Warning.
- Error.

Use the appropriate feedback pattern according to the importance and duration of the information.

Important payment outcomes, beneficiary operations, and other consequential actions must not rely solely on temporary visual feedback.

A pending operation must remain distinguishable from a confirmed success.

## 10. Platform Adaptation

A shared component concept does not require identical implementations on iOS and Android.

Adapt where necessary to respect:

- Native control conventions.
- Navigation and back behavior.
- System dialogs and permission prompts.
- Date and time pickers.
- Selection menus and action sheets.
- Keyboard and text-input behavior.
- Accessibility services and system settings.

Use shared interfaces and visual foundations where practical, but do not introduce artificial abstraction merely to force identical platform behavior.

## 11. Accessibility

Accessibility must be part of component design, not a final implementation step.

- Provide accessible names and appropriate semantic roles.
- Support VoiceOver and TalkBack.
- Preserve sufficient contrast.
- Respect system text scaling and dynamic type.
- Avoid communicating meaning through color alone.
- Provide adequate touch targets.
- Support reduced motion preferences.
- Ensure focus and screen-reader navigation follow a meaningful order.
- Avoid controls whose behavior depends exclusively on gestures.

Test components with assistive technologies and realistic accessibility settings.

## 12. Localization

All mobile components must support French and English from launch.

- Use the shared localization system.
- Never hardcode user-facing strings.
- Allow translated text to wrap naturally.
- Avoid fixed-width controls that truncate labels.
- Use locale-aware date, time, number, and currency formatting.
- Ensure validation, accessibility labels, and system-independent feedback are localized.
- Preserve meaning and consistency across both languages.

## 13. Privacy and Security

Mobile components must present sensitive information only in appropriate authorized contexts.

- Do not expose beneficiary details in public-facing components.
- Avoid displaying sensitive information in notification previews.
- Do not place confidential information in navigation parameters or visible URLs.
- Avoid retaining sensitive data in local presentation state longer than necessary.
- Clear or refresh sensitive views when the authorized workspace changes.
- Treat client-side visibility as presentation, never as authorization.

The backend remains responsible for authentication, authorization, and access to protected data.

## 14. Performance and Reliability

Components should remain responsive on a range of supported devices and network conditions.

- Avoid unnecessary rendering and expensive visual effects.
- Use appropriate image sizing and loading behavior.
- Keep animations purposeful and lightweight.
- Provide meaningful loading and failure states.
- Preserve user input during recoverable failures.
- Avoid duplicate submissions for financial or consequential operations.
- Ensure interrupted network operations can be represented accurately.

Performance optimizations must not compromise correctness, accessibility, or data protection.

## 15. Implementation Principles

Mobile components should be:

- Reusable without becoming overly generic.
- Small enough to maintain independently.
- Explicit in their responsibilities and interfaces.
- Consistent with shared design tokens.
- Testable across iOS and Android.
- Independent of unrelated business and authorization logic.

Prefer straightforward native implementations over unnecessary abstraction, dependency, or platform-specific complexity.

## 16. Boundaries

This document establishes general mobile component design and implementation principles.

It does not define:

- Individual component specifications.
- Detailed screen layouts.
- Native navigation architecture.
- Business rules or authorization logic.
- Backend integration or persistence.
- Specific token values.
- Detailed interaction flows for individual features.

Shared component behavior remains documented in the relevant component files. Mobile-specific compositions and interaction flows belong in the native patterns documentation.
