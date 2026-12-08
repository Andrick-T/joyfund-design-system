# Navigation Interactions

**Document:** `03-user-experience/interaction-patterns/navigation-interactions.md`  
**Product:** JoyFund  
**Domain:** User Experience / Interaction Patterns  
**Status:** Proposed  
**Version:** 1.0.0  
**Last Updated:** December 2026

---

## 1. Purpose

This document defines the interaction rules governing navigation across JoyFund's web application and native mobile application.

It establishes how users move between application areas, access destinations, understand their current location, navigate backward, switch between relevant sections, and recover from navigation-related interruptions.

The objective is to provide a predictable navigation experience while respecting the distinct interaction conventions of web and native mobile platforms.

Navigation must support JoyFund's different user groups without compromising accessibility, role boundaries, security, or task continuity.

### 1.1 Scope

This document covers:

- Primary and secondary navigation.
- Navigation hierarchy.
- Web navigation interactions.
- Native mobile navigation interactions.
- Role-aware navigation.
- Public and authenticated navigation.
- Campaign and donation navigation.
- Deep links and protected destinations.
- Browser history and native back behavior.
- Active and selected navigation states.
- Navigation transitions.
- Context preservation.
- Navigation accessibility.
- Navigation error and recovery states.

This document defines interaction behavior rather than final visual styling or implementation-specific code.

### 1.2 Related Documents

| Document                  | Responsibility                                     |
| ------------------------- | -------------------------------------------------- |
| `navigation-model.md`     | Defines the overall navigation structure           |
| `sitemap.md`              | Defines the information hierarchy and destinations |
| `route-structure.md`      | Defines proposed web routes and mobile deep links  |
| `screen-inventory.md`     | Defines the screens that navigation connects       |
| `platform-strategy.md`    | Defines platform-specific experience direction     |
| `application-shells.md`   | Defines application shell patterns                 |
| `component-guidelines.md` | Defines platform-specific component behavior       |

---

## 2. Navigation Principles

### 2.1 Predictability

Navigation must behave consistently within the same platform and application context.

Users should understand where a navigation action will take them before activating it.

### 2.2 Clear Orientation

Users must be able to identify:

- Their current application area.
- Their current location within the information hierarchy.
- Available navigation options.
- Whether they are viewing a public or protected area.

### 2.3 Platform Appropriateness

Web and mobile navigation must follow their respective conventions.

Shared navigation terminology and information architecture do not require identical navigation components.

### 2.4 Context Preservation

Navigation should preserve relevant user context whenever safe and technically appropriate.

Examples include:

- Search queries.
- Applied filters.
- Campaign references.
- Selected tabs.
- Form progress.
- Scroll position when returning to a list.
- The current language.

Context preservation must never override security requirements or cause sensitive information to be exposed.

### 2.5 Role-Aware Navigation

The navigation structure must reflect the authenticated user's authorized capabilities.

A destination must not become accessible merely because it appears in a menu.

The backend remains authoritative for access control.

### 2.6 Minimal Navigation Friction

Users should reach frequent and important destinations without unnecessary navigation layers.

Navigation must prioritize meaningful destinations over decorative menu categories.

### 2.7 Accessibility

Navigation must be usable with keyboards, screen readers, touch input, and supported assistive technologies.

---

## 3. Navigation Architecture

JoyFund has two client applications with a shared product architecture:

- Content-rich, multipage web application.
- Action-oriented native mobile application.

The applications share navigation concepts but implement them through platform-appropriate patterns.

### 3.1 Shared Navigation Concepts

Both platforms should maintain consistent meaning for:

- Public campaign discovery.
- Campaign details.
- Donation entry points.
- Donor account access.
- Donation history.
- Recurring contribution management.
- Frontline operational areas.
- Authentication.
- Language selection.
- Account and security settings.

The availability of a destination depends on the user's current context and authorization.

### 3.2 Navigation Contexts

Navigation behavior must account for the following contexts:

| Context                      | Description                                                               |
| ---------------------------- | ------------------------------------------------------------------------- |
| Public                       | User is browsing publicly accessible content                              |
| Guest donation               | User is completing a donation without an account                          |
| Authenticated donor          | User has access to donor account features                                 |
| Frontline                    | Authenticated user accesses authorized operational features               |
| Institutional administration | Authorized institutional user manages permitted institutional information |
| Platform administration      | Authorized system administrator accesses platform-level functions         |

A user may move between public and authenticated contexts without losing access to public campaign information.

---

## 4. Web Navigation Interactions

The web application supports a content-rich, multipage experience.

Its navigation must provide clear orientation across public, donor, frontline, and administrative areas.

### 4.1 Primary Navigation

The primary navigation presents the main destinations relevant to the current application context.

For public visitors, this may include:

- Home.
- Campaigns.
- About or other validated informational sections.
- Sign in.
- Language selection.
- Donation entry points where appropriate.

For authenticated users, navigation adapts to their authorized workspace.

The primary navigation must not become an unrestricted directory of every application route.

### 4.2 Navigation Activation

When a user activates a primary navigation item:

1. The destination is identified.
2. The application verifies whether the destination is publicly accessible or requires authorization.
3. The application navigates to the destination.
4. The destination's active state is updated.
5. Relevant context is preserved where appropriate.

Navigation items must provide clear interactive feedback.

A menu item must not appear interactive if it has no valid destination or action.

### 4.3 Active Navigation State

The active navigation item must communicate the user's current location.

Active states should be:

- Visually distinguishable.
- Accessible to assistive technologies.
- Consistent across related pages.
- Based on the current destination rather than the last item clicked.

A navigation item should remain active when the user visits a child route within its section, where the navigation hierarchy supports this behavior.

### 4.4 Secondary Navigation

Secondary navigation may be used when an application area contains multiple related destinations.

Examples include:

- Donor account sections.
- Donation history and recurring contributions.
- Frontline operational sections.
- Institutional administration sections.

Secondary navigation must remain subordinate to the primary information hierarchy.

It should not introduce duplicate destinations without a clear usability reason.

### 4.5 Breadcrumb Navigation

Breadcrumbs may be used on web pages with meaningful hierarchical depth.

They should:

- Represent the actual information hierarchy.
- Provide navigation to accessible parent destinations.
- Identify the current page.
- Avoid unnecessary repetition of the page title.
- Remain understandable on narrower screens.

Breadcrumbs must not imply that a user can access a parent resource if the backend does not authorize it.

### 4.6 Dropdown and Expandable Navigation

Dropdowns and expandable menus may be used when they improve access to related destinations.

They must:

- Open through a clear interaction.
- Close through an appropriate dismissal action.
- Support keyboard navigation.
- Expose their expanded state to assistive technologies.
- Avoid accidental activation.
- Preserve the user's current page context until a destination is selected.

Hover-only navigation is not acceptable as the sole access mechanism.

### 4.7 Responsive Web Navigation

As viewport space decreases, navigation may adapt to a compact presentation.

Responsive adaptation must preserve:

- Access to important destinations.
- Clear menu activation.
- Current-location feedback.
- Keyboard and assistive technology support.
- Language selection.
- Authentication access where relevant.

Responsive web navigation must not automatically imitate the native mobile navigation structure.

---

## 5. Native Mobile Navigation Interactions

The native mobile application serves both Donors and Frontline users.

Its navigation should prioritize frequent tasks, clear destinations, and efficient movement between operational areas.

### 5.1 Primary Mobile Navigation

A bottom navigation pattern may be used for a small set of high-frequency top-level destinations, subject to final screen inventory and usability validation.

Potential donor destinations include:

- Home.
- Campaigns.
- Donations or contribution history.
- Account.

Potential frontline destinations must be determined by the user's authorized operational responsibilities.

The exact number and labels of navigation destinations remain subject to the final mobile information architecture.

### 5.2 Bottom Navigation Behavior

When a user selects a bottom navigation destination:

1. The selected destination becomes active.
2. The application displays the corresponding top-level area.
3. The current state of the destination is restored where appropriate.
4. The active navigation state is updated.
5. No unauthorized information is exposed.

Switching between top-level destinations should not unexpectedly discard an unfinished critical task.

If leaving a screen would cause the loss of important user input, the application should provide an appropriate safeguard.

### 5.3 Nested Navigation

A top-level mobile destination may contain deeper screens.

Examples include:

- Campaign list → Campaign details.
- Campaign details → Donation flow.
- Account → Profile settings.
- Frontline workspace → Assigned work → Authorized record details.

Nested screens should use native back behavior rather than adding unnecessary persistent navigation controls.

### 5.4 Mobile Back Navigation

Back navigation must follow the current navigation stack and platform conventions.

It should:

- Return to the previous meaningful screen.
- Preserve relevant state where appropriate.
- Avoid unexpectedly exiting the application.
- Avoid discarding important input without warning.
- Respect modal and nested navigation behavior.

If a screen was opened through a deep link, the back action must follow a safe and understandable fallback when no previous in-app destination exists.

### 5.5 Navigation Stack Management

The application must avoid unnecessary duplication of screens in the navigation stack.

Examples of undesirable behavior include:

- Repeatedly opening the same destination after multiple taps.
- Creating loops between equivalent screens.
- Returning to a stale authentication screen after a successful sign-in.
- Returning to a protected destination after its authorization has been revoked.

The navigation stack should reflect meaningful user actions rather than every internal application state transition.

---

## 6. Role-Aware Navigation

### 6.1 Navigation Resolution

After authentication, the application retrieves the user's authorized role and relevant institutional context.

It then resolves the appropriate navigation experience.

Conceptually:

```mermaid
flowchart TD
    A[Open Application] --> B{Authenticated?}
    B -->|No| C[Public Navigation]
    B -->|Yes| D[Retrieve Authorized User Context]
    D --> E[Resolve Permissions]
    E --> F{Authorized Experience}
    F -->|DONOR| G[Donor Navigation]
    F -->|SOCIAL_WORKER| H[Social Worker Navigation]
    F -->|RECEPTIONIST| I[Reception Navigation]
    F -->|HOSPITAL_ADMIN| J[Hospital Admin Navigation]
    F -->|SYSTEM_ADMIN| K[System Admin Navigation]
```

This is a conceptual navigation resolution model. Actual role assignment and authorization behavior must follow the backend.

### 6.2 Social Worker Navigation

The Social Worker navigation should prioritize:

- Assigned work.
- Authorized beneficiary-related records.
- Follow-up activities where supported.
- Relevant notifications.
- Account and security settings.

The interface must not provide unrestricted access to all beneficiary records.

### 6.3 Receptionist Navigation

The Receptionist navigation should prioritize validated reception and administrative tasks.

It must not automatically expose Social Worker case-management destinations.

### 6.4 Hospital Administrator Navigation

The Hospital Administrator navigation should provide access to authorized institutional oversight and reporting areas.

It must not imply platform-wide administrative authority.

### 6.5 Multiple Roles

If an account has multiple authorized roles, the application may provide an appropriate role or workspace selection mechanism.

Such a mechanism must:

- Present only roles assigned by the backend.
- Explain the current active workspace.
- Avoid changing permissions through frontend selection.
- Revalidate access after a context switch.
- Prevent sensitive information from one workspace leaking into another.

The final multi-role behavior remains an open product and backend decision.

### 6.6 Unauthorized Destinations

If a user attempts to access an unauthorized destination:

- The backend must reject the request.
- The application must avoid displaying protected data.
- The user should receive an appropriate access restriction message.
- Navigation should provide a safe return path.

Hiding a menu item is useful for interface clarity but is not a security control.

---

## 7. Public Navigation and Donation Entry

### 7.1 Public Access

Users must be able to access public JoyFund pages without authentication.

Public navigation should support:

- Homepage access.
- Campaign discovery.
- Direct campaign access.
- Informational content where available.
- Language selection.
- Donation entry.

### 7.2 Campaign Navigation

A user may access a campaign through:

- Homepage content.
- Campaign listings.
- Search results.
- External links.
- QR codes.
- Shared campaign links.

Campaign destinations must be directly accessible without requiring account creation.

### 7.3 Donation Entry

A user selects the donation action from a campaign page.

The application navigates to the donation flow without introducing an authentication requirement.

The campaign context must remain associated with the donation flow.

```mermaid
flowchart TD
    A[Public Campaign Page] --> B[Select Donate]
    B --> C[Initialize Donation Context]
    C --> D[Contribution Selection]
    D --> E[Donor Information]
    E --> F[Payment]
    F --> G[Confirmation]
```

The donation journey remains limited to four main steps.

### 7.4 Donation Flow Navigation

During donation:

- The user must understand their current step.
- Back navigation should preserve valid form information where safe.
- The selected campaign must remain clear.
- The selected contribution type and amount must not change unexpectedly.
- Leaving the flow must not be interpreted as a successful donation.
- An uncertain payment outcome must be resolved before allowing a potentially duplicate payment.

Authentication and account creation must not be inserted as mandatory donation steps.

### 7.5 Leaving an Active Donation Flow

If the user attempts to leave a donation flow with unsaved information, the application may provide a contextual warning.

The warning should explain the consequence of leaving.

It must not use manipulative language or imply that an incomplete donation has already been processed.

If a payment is processing or its outcome is unknown, the application should prioritize transaction-status recovery rather than ordinary navigation away from the operation.

---

## 8. Authentication and Navigation Transitions

### 8.1 Sign-In Entry

Public visitors may access sign-in through an appropriate public navigation entry.

After successful authentication:

- The application retrieves the authorized user context.
- The appropriate workspace is loaded.
- The user is redirected to the intended destination when safe.
- Otherwise, the default authorized landing destination is displayed.

### 8.2 Protected Destination Redirect

When an unauthenticated user attempts to open a protected destination:

1. The application identifies the authentication requirement.
2. The user is directed to sign-in.
3. The original destination may be retained as a safe internal redirect.
4. After successful authentication, authorization is checked.
5. The application opens the destination only if access is confirmed.

A safe fallback is required if the destination is unavailable or unauthorized.

### 8.3 Sign-Out

Sign-out must:

- End the authenticated session through the supported authentication mechanism.
- Clear protected client-side state as appropriate.
- Remove access to protected screens.
- Navigate to an appropriate public or signed-out destination.
- Avoid retaining sensitive information in navigation history.

Sign-out must not affect completed donations or recurring commitments.

---

## 9. Deep Links and External Navigation

### 9.1 Public Deep Links

Public campaign links should resolve directly to the corresponding campaign.

A user opening a campaign link should not be forced through the homepage or authentication.

The application should preserve the campaign reference when transitioning into the donation flow.

### 9.2 Protected Deep Links

Protected deep links must follow the authentication and authorization process.

If the user is signed out:

- The application may request authentication.
- The intended destination may be retained safely.
- Access must be checked again after authentication.

If the user is authenticated but unauthorized:

- The application must reject access.
- Protected information must remain hidden.
- A safe fallback must be provided.

### 9.3 Mobile App Not Installed

When a public campaign link is opened on a device without the JoyFund mobile application:

- The link should resolve to the public web campaign page where supported.
- The user must retain the ability to donate through the web experience.
- Installing the mobile application must not be mandatory.

### 9.4 External Links

External destinations must be distinguishable from internal navigation.

The application should avoid losing the user's current task context unnecessarily.

Sensitive application state must never be passed to external destinations through URLs or tracking parameters.

---

## 10. Browser History and Native Back Behavior

### 10.1 Web Browser History

Web navigation should integrate with standard browser behavior.

Requirements include:

- Back and forward navigation must behave predictably.
- Refreshing a public route should preserve access to its content.
- Direct navigation to a valid public URL should work.
- Protected routes must revalidate authentication and authorization.
- Invalid or expired routes must display appropriate fallback states.

The application should not interfere unnecessarily with standard browser controls.

### 10.2 Native Back Behavior

Native mobile back behavior must reflect the current screen hierarchy.

The system should distinguish between:

- Back from a nested screen.
- Back from a modal.
- Back from a form with unsaved changes.
- Back from an active donation operation.
- Back from a deep-linked destination.

The same back gesture or button must not produce unpredictable results depending on incidental UI state.

---

## 11. Navigation Context Preservation

Navigation should preserve useful context when returning to a previous destination.

### 11.1 Campaign Discovery

When a user opens a campaign and returns to the campaign listing, the application should preserve relevant context where practical:

- Search query.
- Selected filters.
- Sorting.
- Scroll position.
- Selected campaign category.

### 11.2 Donation Flow

The donation flow should preserve valid input during safe navigation between its steps.

Financial data must be revalidated by the backend where necessary.

### 11.3 Donor Workspace

When a donor opens a donation or recurring commitment and returns to the relevant list, the application should preserve the previous list context where appropriate.

### 11.4 Frontline Operations

When a frontline user opens an assigned task and returns to the task list, the application should preserve relevant list context without relying on stale authorization.

If the assignment or permission has changed, the application must refresh the data and update the available navigation destinations.

### 11.5 Context Expiration

Context must be discarded or revalidated when:

- The session expires.
- Authorization is revoked.
- The user's institutional context changes.
- A protected resource becomes unavailable.
- A financial operation requires authoritative status verification.

---

## 12. Navigation States

All navigation elements must support appropriate interaction states.

| State        | Expected Behavior                                   |
| ------------ | --------------------------------------------------- |
| Default      | Destination is available but not currently selected |
| Hover        | Web pointer feedback where applicable               |
| Focus        | Visible keyboard focus                              |
| Active       | Current destination is clearly identified           |
| Pressed      | Clear activation feedback                           |
| Expanded     | Expandable navigation content is visible            |
| Collapsed    | Expandable content is hidden                        |
| Disabled     | Destination is unavailable and clearly communicated |
| Loading      | Navigation transition is in progress where relevant |
| Unauthorized | Destination cannot be accessed                      |
| Unavailable  | Destination or resource cannot currently be loaded  |

Disabled navigation items should be used sparingly.

If an action is unavailable due to permissions, hiding the item may be preferable to displaying an unusable destination, provided the interface does not mislead users about their available capabilities.

---

## 13. Navigation Transitions and Motion

Navigation transitions should communicate movement without distracting from the destination.

### 13.1 Web

Web transitions should preserve a sense of continuity without delaying access to content.

Full-page navigation should remain compatible with standard browser behavior.

### 13.2 Native Mobile

Mobile transitions should follow familiar native interaction conventions.

Examples include:

- Hierarchical forward navigation.
- Back navigation.
- Modal presentation.
- Tab destination switching.

### 13.3 Motion Requirements

Navigation motion must:

- Be purposeful.
- Avoid unnecessary animation.
- Preserve perceived responsiveness.
- Respect reduced-motion preferences.
- Never communicate authorization or financial success through motion alone.

Motion specifications are defined further in `motion-and-animation.md`.

---

## 14. Localization and Navigation

Navigation must work consistently in French and English.

Requirements include:

- All navigation labels are localized.
- Long translated labels are handled without clipping.
- Language switching preserves the current destination where a translated equivalent exists.
- If a translated content destination does not exist, an explicit fallback is provided.
- Route identifiers remain stable regardless of interface language unless a formal localized URL strategy is adopted.
- Language selection must not change role permissions or transaction state.

The language selector should remain accessible in the relevant public and authenticated contexts.

---

## 15. Accessibility Requirements

Navigation must support:

### Web

- Semantic navigation landmarks.
- Descriptive link names.
- Logical tab order.
- Visible focus indicators.
- Keyboard access to dropdowns and expandable menus.
- Appropriate current-page semantics.
- Screen-reader-compatible expanded and collapsed states.
- Skip navigation links where appropriate.

### Native Mobile

- Accessible navigation labels.
- Screen-reader announcement of selected destinations.
- Predictable focus behavior after navigation.
- Appropriate touch targets.
- Clear back-navigation affordances.
- Support for device accessibility settings.

### Shared Requirements

- Active navigation must not rely on color alone.
- Icons must have appropriate accessible labels when necessary.
- Decorative icons must not create redundant screen-reader output.
- Navigation must remain understandable at supported text sizes.
- Language switching must be accessible.

---

## 16. Navigation Error and Recovery States

| Scenario                                      | Expected Behavior                                      |
| --------------------------------------------- | ------------------------------------------------------ |
| Destination not found                         | Display an appropriate not-found state                 |
| Protected destination opened while signed out | Request authentication                                 |
| Authenticated but unauthorized                | Display access restriction and safe navigation         |
| Session expired                               | Require reauthentication                               |
| Deep link invalid                             | Display a safe fallback                                |
| Campaign unavailable                          | Explain that the campaign cannot currently be accessed |
| Network unavailable                           | Display a connectivity state and retry option          |
| Navigation destination fails to load          | Preserve safe context and provide recovery             |
| Role context unavailable                      | Prevent access to protected role-specific destinations |
| Permission revoked                            | Refresh navigation and reject protected access         |
| Language equivalent unavailable               | Apply explicit content fallback                        |
| Navigation state becomes stale                | Revalidate destination and current permissions         |

---

## 17. Edge Cases

The following cases must be considered during design and implementation:

1. A user opens a public campaign link while signed out.
2. A user opens a protected destination while signed out.
3. A user authenticates but lacks permission for the requested destination.
4. A user switches roles while viewing a role-specific page.
5. A user's institutional membership changes during an active session.
6. A Social Worker loses access to an assigned record.
7. A user opens the same destination repeatedly.
8. A user refreshes a nested web route.
9. A user returns to a list after viewing a detail page.
10. A user changes language while navigating.
11. A translated campaign page does not exist.
12. A user opens a mobile deep link without the application installed.
13. A user opens a deep link with an expired session.
14. A user presses Back during an active payment operation.
15. A user leaves a donation form containing incomplete information.
16. A user switches mobile tabs while a form contains unsaved input.
17. A navigation request fails because of network interruption.
18. A destination is removed or becomes unavailable.
19. A user has multiple authorized roles.
20. A session expires while a modal is open.
21. A user attempts to access a previously authorized route after permission revocation.
22. A browser history entry references an outdated protected resource.
23. A mobile application is backgrounded during navigation.
24. A user opens multiple protected deep links in succession.
25. A navigation transition is interrupted by authentication or authorization failure.

---

## 18. Acceptance Criteria

The navigation experience is acceptable when:

### General

- Users can identify their current application area.
- Navigation destinations have predictable behavior.
- Web and mobile follow appropriate platform conventions.
- Public destinations remain accessible without authentication.
- Navigation does not grant permissions.

### Web

- Browser history works predictably.
- Direct public routes can be opened and refreshed.
- Protected routes validate authentication and authorization.
- Active navigation states reflect the current route.
- Keyboard navigation is supported.

### Native Mobile

- Top-level destinations have clear selection states.
- Nested screens support predictable back navigation.
- Navigation does not unnecessarily discard important user input.
- Deep links resolve to appropriate destinations.
- The navigation stack does not accumulate redundant screens.

### Role-Aware Navigation

- Donor and frontline navigation are appropriately differentiated.
- Each role sees only relevant authorized destinations.
- Unauthorized deep links are rejected.
- Institutional and platform administration remain distinct.

### Donation Continuity

- Campaign context is preserved when entering the donation flow.
- Authentication is never mandatory for guest donation.
- The donation flow remains limited to four main steps.
- Pending or uncertain payment operations are not treated as ordinary completed navigation.

### Localization and Accessibility

- Navigation is fully available in French and English.
- Language switching preserves context where possible.
- Navigation supports assistive technologies.
- Active and selected states do not rely exclusively on color.

---

## 19. Open Validation Register

| ID         | Validation Item              | Required Confirmation                                  |
| ---------- | ---------------------------- | ------------------------------------------------------ |
| JF-NAV-001 | Final web primary navigation | Approved public and authenticated destinations         |
| JF-NAV-002 | Web secondary navigation     | Required account and operational hierarchies           |
| JF-NAV-003 | Breadcrumb usage             | Pages and hierarchy where breadcrumbs are appropriate  |
| JF-NAV-004 | Responsive web navigation    | Breakpoints and compact navigation behavior            |
| JF-NAV-005 | Mobile bottom navigation     | Final number and identity of primary destinations      |
| JF-NAV-006 | Mobile nested navigation     | Native navigation library and stack behavior           |
| JF-NAV-007 | Role-aware navigation        | Actual role and permission resolution                  |
| JF-NAV-008 | Multiple roles               | Role selection and workspace switching                 |
| JF-NAV-009 | Institutional context        | Multi-institution navigation behavior                  |
| JF-NAV-010 | Protected redirects          | Authentication and safe redirect implementation        |
| JF-NAV-011 | Deep linking                 | Web-to-native and native-to-web behavior               |
| JF-NAV-012 | App-not-installed fallback   | Public campaign link fallback behavior                 |
| JF-NAV-013 | Donation flow exit           | Rules for leaving incomplete or pending operations     |
| JF-NAV-014 | Context preservation         | Search, filter, scroll, and form-state behavior        |
| JF-NAV-015 | Language switching           | Localized destination mapping and fallback             |
| JF-NAV-016 | Session expiration           | Navigation behavior after session expiry               |
| JF-NAV-017 | Permission revocation        | Navigation refresh and stale-route behavior            |
| JF-NAV-018 | Accessibility                | Final keyboard and native accessibility implementation |
| JF-NAV-019 | Navigation analytics         | Events that may be collected without sensitive data    |
| JF-NAV-020 | Navigation performance       | Acceptable transition and loading behavior             |

---

## 20. Dependencies

This document depends on:

- `00-governance/design-principles.md`
- `01-product-foundations/experience-principles.md`
- `01-product-foundations/user-roles-and-permissions.md`
- `01-product-foundations/platform-strategy.md`
- `01-product-foundations/localization-strategy.md`
- `02-information-architecture/application-architecture.md`
- `02-information-architecture/navigation-model.md`
- `02-information-architecture/sitemap.md`
- `02-information-architecture/screen-inventory.md`
- `02-information-architecture/route-structure.md`
- `03-user-experience/user-journeys/public-access.md`
- `03-user-experience/user-journeys/donor-journey.md`
- `03-user-experience/user-journeys/frontline-journeys.md`
- `03-user-experience/user-flows/guest-one-time-donation.md`
- `03-user-experience/user-flows/guest-recurring-donation.md`
- `03-user-experience/user-flows/frontline-operations.md`
- `03-user-experience/interaction-patterns/forms-and-validation.md`
- `03-user-experience/interaction-patterns/error-recovery.md`
- `06-components/navigation/headers.md`
- `06-components/navigation/side-navigation.md`
- `06-components/navigation/bottom-navigation.md`
- `10-accessibility/keyboard-navigation.md`
- `10-accessibility/screen-readers.md`
- `12-platform-implementation/web/responsive-behavior.md`
- `12-platform-implementation/mobile/platform-guidelines.md`

---

## 21. Maintenance

This document must be reviewed whenever changes affect:

- Application information architecture.
- Web or mobile navigation hierarchy.
- User roles and permissions.
- Authentication and session behavior.
- Public campaign access.
- Donation flow structure.
- Deep-link behavior.
- Localization.
- Accessibility.
- Platform-specific navigation implementation.

Any approved navigation change must be reflected in the navigation model, sitemap, route structure, screen inventory, component guidelines, and relevant user flows.

---

## 22. Final Principle

JoyFund navigation must help users understand where they are, what they can access, and how to reach their next destination without unnecessary effort.

The web and native mobile experiences should remain consistent in meaning while respecting their different interaction environments.

**Navigation should make the product easier to understand, not become another task users must learn.**
