# Side Navigation

## 1. Purpose

Side Navigation provides persistent access to the main sections of a Web application workspace.

It helps users understand the structure of their current workspace, move between functional areas, and identify their current location.

It is primarily intended for authenticated Donor, Frontline, and Administrative interfaces where multiple sections must remain accessible.

It is a Web navigation component. Native mobile navigation is handled separately.

## 2. Anatomy

A side navigation may contain:

1. **Brand region:** JoyFund identity or workspace identity.
2. **Navigation groups:** Related destinations organized into meaningful sections.
3. **Navigation items:** Links to individual application destinations.
4. **Optional item indicators:** Counts or status indicators when operationally relevant.
5. **Footer region:** Secondary destinations, account access, or workspace-related actions.

Not every configuration requires all regions.

Navigation groups must reflect the actual information architecture rather than arbitrary visual categorization.

## 3. Variants

| Variant           | Purpose                                                       |
| ----------------- | ------------------------------------------------------------- |
| Expanded          | Displays navigation labels and optional supporting indicators |
| Collapsed         | Displays compact navigation icons with accessible labels      |
| Responsive Drawer | Provides temporary navigation on narrower Web layouts         |
| Workspace         | Presents navigation specific to the active user workspace     |

The expanded variant is the default for desktop workspaces where sufficient horizontal space is available.

The collapsed variant is optional and must not be the only way to discover a destination.

## 4. Visual Specification

- Use semantic surface tokens for the navigation background.
- Maintain clear contrast between navigation labels, icons, and the surrounding interface.
- Use consistent alignment between icons and labels.
- Group related destinations with appropriate spacing and optional section labels.
- Keep navigation visually subordinate to the main content.
- Avoid excessive borders, shadows, decorative separators, and nested containers.
- Use semantic interaction and state tokens.

### Navigation Item States

| State    | Expected presentation                           |
| -------- | ----------------------------------------------- |
| Default  | Standard navigation appearance                  |
| Hover    | Subtle interactive feedback                     |
| Focused  | Clearly visible keyboard focus                  |
| Active   | Distinct appearance for the current destination |
| Disabled | Visually unavailable and non-interactive        |

The active item must be identifiable without relying on color alone.

## 5. Navigation Hierarchy

- Organize destinations according to the workspace information architecture.
- Use clear, concise labels.
- Keep frequently used destinations easy to locate.
- Avoid unnecessary nesting.
- Limit the number of visible navigation groups.
- Use nested items only when they represent a genuine parent-child relationship.
- Preserve the current destination when navigating between related sections.

A navigation item should represent a destination, not an action that modifies application data.

Actions such as signing out, deleting records, or changing settings must not be disguised as ordinary navigation links.

## 6. Role-Aware Navigation

Side Navigation may adapt to the active workspace:

- **Donor:** Account overview, donation history, recurring donations, and account settings.
- **Frontline:** Operational areas such as assigned beneficiaries, tasks, and case activities, according to the user's authorized access.
- **Administrative roles:** Management and operational sections appropriate to the user's permissions.

The navigation configuration must not be treated as an authorization mechanism.

Hiding a destination from the interface does not prevent direct access. Backend authorization remains authoritative for every protected resource and operation.

Do not expose restricted beneficiary information, administrative functions, or sensitive operational metadata through navigation labels or indicators.

## 7. Interaction and Behavior

- Selecting an item navigates to its associated destination.
- The active state updates to reflect the current route.
- Expanding or collapsing the navigation must not change the current destination.
- Nested groups must communicate their expanded or collapsed state.
- Collapsed items must provide accessible names and useful tooltips where appropriate.
- The navigation must preserve predictable keyboard and pointer interaction.
- Selecting an item in a temporary drawer should close the drawer after navigation.
- Avoid unnecessary full-page reloads when the application supports client-side navigation.

Navigation indicators must reflect meaningful information and must not become decorative badges.

## 8. Responsive Behavior

### Desktop

- Prefer a persistent expanded sidebar.
- Support an optional collapsed configuration when more content space is needed.
- Keep the main content aligned with the remaining available viewport.
- Prevent navigation labels from being clipped.

### Tablet and Narrow Web Layouts

- Use a responsive drawer or compact configuration according to available space.
- Keep navigation accessible without permanently reducing the content area.
- Ensure the drawer has an understandable dismissal mechanism.

### Mobile

Side Navigation is not the primary navigation pattern for the native mobile application.

Use the native navigation structures defined in `bottom-navigation.md` and other platform-specific components instead.

## 9. Accessibility

- Implement the navigation as a semantic navigation landmark.
- Provide an accessible name that identifies the navigation region.
- Use semantic links for destinations.
- Expose the current destination programmatically.
- Support keyboard navigation and visible focus.
- Expose expanded and collapsed states for nested groups.
- Ensure icon-only items have accessible names.
- Maintain adequate contrast and interaction target sizes.
- Do not communicate active or disabled states through color alone.

## 10. Localization

All visible labels, group titles, tooltips, and accessible names must use JoyFund's localization system.

- Support French and English.
- Allow labels to expand without clipping.
- Avoid hardcoded navigation text.
- Preserve the information hierarchy across both languages.
- Use concise labels that remain understandable in the available space.

## 11. Conceptual API

| Property          | Purpose                                     |
| ----------------- | ------------------------------------------- |
| `items`           | Navigation destinations and their hierarchy |
| `activeItem`      | Current active destination                  |
| `variant`         | Expanded, collapsed, or responsive drawer   |
| `groups`          | Optional navigation grouping                |
| `collapsed`       | Current compact state                       |
| `onNavigate`      | Navigation callback                         |
| `onToggle`        | Expand or collapse callback                 |
| `accessibleLabel` | Accessible name for the navigation region   |

Each navigation item may define:

- `id`
- `label`
- `href`
- `icon`
- `children`
- `disabled`
- `badge`
- `accessibleLabel`

Actual route access and permissions must be resolved by the application, not inferred from component configuration.

## 12. Boundaries

Side Navigation does not:

- Define the application's route architecture.
- Grant or enforce permissions.
- Own authentication or role assignment.
- Replace mobile tab navigation.
- Implement page-level workflows.
- Perform destructive or transactional actions.
- Determine which operational data a user may access.
