# Component Principles

**Status:** Approved  
**Scope:** Shared design system components for JoyFund Web and Native Mobile  
**Parent:** `joyfund/05-design-tokens/`

## 1. Purpose

This document establishes the implementation and design principles governing reusable UI components across JoyFund.

It defines component responsibilities, composition boundaries, platform adaptation, and consistency requirements.

It does not define visual tokens, interaction patterns, or screen-level layouts. Those are maintained in their respective design system documents.

## 2. Component Responsibilities

Every component must have a clear and limited responsibility.

A component should:

- Represent a recognizable interface element or reusable UI behavior.
- Own only the state and interactions necessary for its responsibility.
- Accept explicit inputs rather than depend on unrelated application state.
- Expose predictable properties and events.
- Support composition without requiring knowledge of its parent screen.
- Remain independent of specific campaign, donor, beneficiary, or payment records unless it is explicitly a domain component.

Components must not become containers for unrelated business logic, data fetching, permission decisions, or application workflows.

## 3. Component Classification

JoyFund components are organized into three categories.

### 3.1 Foundational Components

Low-level, reusable interface elements with minimal domain knowledge.

Examples:

- Button
- Icon button
- Text field
- Checkbox
- Radio button
- Select
- Badge
- Avatar
- Divider
- Spinner

These components provide the building blocks used by higher-level components.

### 3.2 Composite Components

Components combining foundational elements to represent a more complete interface unit.

Examples:

- Search field
- Form field
- Modal dialog
- Dropdown menu
- Tabs
- Pagination
- Empty state
- Confirmation dialog
- Toast notification

Composite components may coordinate local UI state but must not own application-level workflows.

### 3.3 Domain Components

Reusable components representing JoyFund-specific information or actions.

Examples:

- Campaign card
- Campaign progress indicator
- Donation amount selector
- Donation summary
- Payment method selector
- Recurring donation summary
- Beneficiary summary
- Assigned task item

Domain components may understand domain-specific presentation requirements, but business rules and authorization remain outside the presentation layer.

## 4. Platform Adaptation

The Web and Native Mobile applications share the same component concepts and semantic design language, but they do not have to share identical implementations.

Each component must be classified as one of the following:

- **Shared concept:** same responsibility and expected behavior across platforms.
- **Platform-adapted:** same conceptual component with platform-specific layout or interaction.
- **Platform-specific:** exists only where a platform requires it.

Web components must respect browser interaction conventions.

Native components must respect iOS and Android interaction conventions.

A web component must not be reproduced on mobile solely to preserve visual similarity when a native pattern is more appropriate.

## 5. Component API Standards

Component APIs must remain explicit and predictable.

Each component specification must identify, where relevant:

- Component purpose.
- Required and optional properties.
- Supported variants and sizes.
- Interaction states.
- Events and callbacks.
- Content and composition rules.
- Platform differences.
- Accessibility requirements.

Avoid unnecessary configuration properties, implicit behavior, and excessive variant combinations.

Use composition when it makes the component easier to understand and maintain. Do not introduce abstraction solely to reduce the number of components.

## 6. State Ownership

Component state must remain local whenever it concerns only the component's presentation or immediate interaction.

Application state, server state, authentication, permissions, and business workflows must remain owned by the appropriate application layer.

Components must receive the state they need through explicit properties and communicate user actions through defined events or callbacks.

A component must never assume that displaying an action means the current user is authorized to perform it.

## 7. Content and Localization

Components must not contain hardcoded user-facing strings.

All visible text must be supplied through the application's localization system or explicit content properties.

Components must accommodate:

- French and English content.
- Variable text length.
- Localized numbers, dates, and currencies.
- Loading, empty, error, and success content where applicable.

Do not assume that translated text will have the same length as its source language.

## 8. Accessibility Requirements

Every interactive component must expose the semantics and interaction support appropriate to its platform.

Component implementations must account for:

- Accessible names and roles.
- Keyboard interaction on Web.
- VoiceOver and TalkBack support on Native Mobile.
- Visible focus and interaction states.
- Screen-reader announcements for meaningful dynamic updates.
- Appropriate touch targets.
- Reduced-motion preferences.

Accessibility must be considered at component design time, not added as a final styling pass.

## 9. Visual Consistency

Components must consume the established semantic and platform tokens.

Do not introduce arbitrary colors, typography, spacing, radii, borders, or elevation values when an appropriate token exists.

Visual variants must represent meaningful functional differences rather than decorative alternatives.

Component appearance must remain consistent across screens unless a documented platform or contextual requirement justifies adaptation.

## 10. Component Quality and Evolution

A component is ready for reuse when:

- Its responsibility and API are clear.
- Its supported states are defined.
- Its platform behavior is understood.
- It consumes the appropriate tokens.
- Its content can be localized.
- Its accessibility requirements are addressed.
- Its behavior has been tested in representative contexts.

Changes to shared components must consider all screens and platforms that consume them.

Breaking API or behavior changes must follow the design system's established versioning and change-management process.

## 11. Implementation Boundary

This document governs component-level design and implementation decisions.

It does not prescribe a frontend framework, file structure, state-management library, or component testing tool. Those decisions belong to the platform implementation and quality assurance documentation.
