# Bottom Navigation

## 1. Purpose

Bottom Navigation provides persistent access to the primary destinations of the native JoyFund mobile application.

It is designed for frequent, top-level navigation and supports one-handed interaction on mobile devices.

The navigation structure may differ according to the user's active workspace, particularly between Donor and Frontline experiences.

Bottom Navigation is a native mobile component. Web navigation is handled separately.

## 2. Anatomy

The component consists of:

1. **Navigation container:** Anchored to the bottom of the application interface.
2. **Navigation items:** Primary destinations represented by an icon and a concise label.
3. **Active indicator:** Visually identifies the currently selected destination.
4. **Optional badge:** Displays relevant unread counts or pending activity.
5. **Safe-area region:** Accommodates device-specific bottom insets.

Each item represents a top-level destination, not an individual action.

## 3. Navigation Structure

The navigation must expose only the most important destinations for the active workspace.

### Donor Experience

The Donor navigation should prioritize:

- Home or discovery.
- Campaign browsing.
- Donation activity.
- Personal account.

The exact destination structure must remain consistent with the approved mobile information architecture.

### Frontline Experience

The Frontline navigation should prioritize operational tasks, such as:

- Operational overview.
- Assigned beneficiaries or cases.
- Tasks and activities.
- Relevant account or workspace settings.

Only destinations authorized for the authenticated user may be presented.

The two experiences share the same application and component system. They do not require separate mobile applications.

## 4. Item Structure

Each navigation item contains:

- A recognizable icon.
- A short visible label.
- An active or inactive visual state.
- An optional contextual badge.

Icons must follow the established iconography guidelines.

Labels must remain visible rather than relying exclusively on icons to communicate destination meaning.

Avoid long labels that compete for space or become difficult to scan.

## 5. Visual Specification

- Use the appropriate semantic navigation surface token.
- Distribute navigation items evenly across the available width.
- Maintain consistent icon alignment and label positioning.
- Apply the semantic active-state tokens to the selected item.
- Keep inactive items visually distinguishable from the active destination.
- Avoid unnecessary borders, shadows, gradients, and decorative backgrounds.
- Preserve adequate contrast for icons and labels.

The active indicator must remain identifiable without relying on color alone.

## 6. Item States

| State    | Expected behavior                                  |
| -------- | -------------------------------------------------- |
| Default  | Destination is available but not selected          |
| Active   | Destination corresponds to the current screen      |
| Focused  | Provides visible focus feedback where applicable   |
| Pressed  | Provides native touch feedback                     |
| Disabled | Destination is unavailable and cannot be activated |
| Badge    | Displays relevant contextual information           |

Disabled destinations should be used sparingly. If a feature is unavailable, do not present it as an apparently functional destination.

## 7. Interaction and Behavior

- Selecting an item navigates to its associated top-level destination.
- The active state updates with the current navigation destination.
- Selecting the already active item must not create duplicate navigation entries.
- Preserve relevant navigation history when moving between top-level sections.
- Maintain predictable back-navigation behavior within each section.
- Avoid placing destructive or transactional actions directly in the navigation bar.
- Do not use navigation badges for decorative purposes.

Switching between destinations must not unnecessarily discard unfinished user input or operational progress.

## 8. Layout and Safe Areas

- Anchor the component to the bottom of the application interface.
- Respect device safe-area insets.
- Keep navigation items within the visible and interactive region.
- Maintain consistent spacing and alignment across supported screen sizes.
- Prevent the navigation bar from obscuring scrollable content or primary actions.
- Ensure the layout remains usable with larger system text settings.

The navigation container and its safe-area background must form a visually continuous region.

## 9. Responsive and Platform Behavior

Bottom Navigation is intended for the native mobile application on iOS and Android.

- Follow native platform conventions for touch feedback and navigation transitions.
- Respect system gestures and operating-system navigation behavior.
- Adapt to supported device sizes and orientations.
- Avoid fixed dimensions that conflict with safe areas or dynamic text.
- Do not reproduce the mobile bottom navigation as a persistent Web navigation component.

If a mobile screen requires a focused workflow, such as a multi-step donation or a full-screen form, the application may temporarily use a different navigation presentation when justified by the flow.

## 10. Accessibility

- Implement the component using the platform's semantic navigation or tab-bar conventions.
- Give every destination a meaningful accessible label.
- Expose the selected destination programmatically.
- Ensure badges do not replace the destination's accessible name.
- Support screen readers, including VoiceOver and TalkBack.
- Maintain adequate touch targets.
- Support dynamic text scaling and sufficient contrast.
- Do not communicate the active state through color alone.

## 11. Localization

All navigation labels, accessibility names, and badge descriptions must use JoyFund's localization system.

- Support French and English.
- Prefer concise destination labels.
- Allow for differences in translated label length.
- Prevent clipping or overlapping on narrow screens.
- Preserve understandable labels when system text scaling is enabled.

## 12. Conceptual API

| Property             | Purpose                                      |
| -------------------- | -------------------------------------------- |
| `items`              | Available top-level destinations             |
| `activeItem`         | Currently selected destination               |
| `onNavigate`         | Navigation callback                          |
| `workspace`          | Active application workspace                 |
| `safeArea`           | Safe-area handling configuration             |
| `accessibilityLabel` | Accessible name for the navigation component |

Each item may define:

- `id`
- `label`
- `icon`
- `href` or `destination`
- `badge`
- `disabled`
- `accessibilityLabel`

The application supplies the authorized navigation configuration. The backend remains responsible for enforcing access to protected destinations and data.

## 13. Boundaries

Bottom Navigation does not:

- Define the complete mobile route architecture.
- Replace contextual navigation within a workflow.
- Implement authentication or authorization.
- Determine user permissions.
- Own business operations or data persistence.
- Replace headers, action sheets, or screen-level actions.
- Serve as the primary navigation component for the Web application.
