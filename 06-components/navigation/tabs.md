# Tabs

## 1. Purpose

Tabs allow users to switch between closely related views within the same context, without navigating to an entirely different application section.

They provide a compact way to organize related content while preserving the surrounding screen structure.

Tabs must represent genuine sibling views with a clear shared context. They must not be used as a substitute for primary application navigation or as decorative section labels.

## 2. Anatomy

A Tabs component consists of:

1. **Tab list:** The container holding the available tabs.
2. **Tab item:** An individual selectable view, identified by a concise label.
3. **Active indicator:** Visually identifies the selected tab.
4. **Tab panel:** Displays the content associated with the active tab.

Icons may accompany labels when they improve recognition, but labels remain the primary means of identifying destinations.

Badges may be used when they communicate relevant counts or status information.

## 3. Variants

| Variant    | Purpose                                                               |
| ---------- | --------------------------------------------------------------------- |
| Standard   | Default horizontal tab navigation                                     |
| Underline  | Uses an indicator beneath the active label                            |
| Contained  | Groups tabs within a visually defined control surface                 |
| Scrollable | Allows access to additional tabs when available width is insufficient |
| Full Width | Distributes a small number of tabs evenly across the available width  |

Use the simplest variant that provides sufficient hierarchy and clarity.

Contained tabs should not be confused with segmented controls. Tabs switch between content views; segmented controls generally select a value or display mode within a control.

## 4. Visual Specification

- Use semantic surface, text, border, and action tokens.
- Maintain consistent spacing between tab items.
- Keep labels visually readable and concise.
- Use a clear active indicator that does not depend on color alone.
- Avoid excessive backgrounds, borders, shadows, and decorative containers.
- Ensure inactive tabs remain distinguishable from disabled tabs.
- Keep the tab list visually connected to its associated content panel.

The active indicator must remain aligned with the selected tab and adapt to changes in label length.

## 5. States

| State    | Expected presentation                                 |
| -------- | ----------------------------------------------------- |
| Default  | Available but inactive tab                            |
| Active   | Currently selected tab                                |
| Hover    | Subtle pointer feedback on Web                        |
| Focused  | Visible keyboard or platform focus                    |
| Pressed  | Native interaction feedback on mobile                 |
| Disabled | Unavailable tab that cannot be selected               |
| Loading  | Optional indication when the selected view is loading |

Loading a tab's content must not make the entire tab list appear disabled unless interaction is genuinely unavailable.

## 6. Interaction and Behavior

- Selecting a tab displays its associated panel.
- Only one tab within a single tab group is active at a time.
- The active state must remain synchronized with the displayed content.
- Preserve relevant panel state when switching tabs where practical.
- Avoid unnecessary data reloads when existing content remains valid.
- Support direct linking to a tab when the application requires it.
- If a tab changes the URL, browser history behavior must remain predictable.
- Disabled tabs must not respond to selection.

Tabs should not contain actions such as deleting, submitting, or confirming operations. Such actions belong within the relevant content or action controls.

## 7. Layout and Responsive Behavior

### Web

- Display tabs horizontally by default.
- Use the available content width without stretching labels unnecessarily.
- Allow horizontal scrolling when the tab count exceeds available space.
- Keep the selected tab visible after navigation.
- Preserve clear separation between the tab list and its content panel.

### Mobile

- Prefer compact horizontal tab layouts for a small number of related views.
- Support horizontal scrolling when necessary.
- Keep touch targets accessible.
- Avoid wrapping tab labels into multiple lines when it makes the navigation difficult to scan.
- Do not allow the tab list to obscure the content or compete with primary mobile navigation.

Tabs must not replace the native Bottom Navigation component.

## 8. Accessibility

- Implement Web tabs using appropriate tablist, tab, and tabpanel semantics when using tab-style interaction.
- Expose the selected state programmatically.
- Associate each tab with its corresponding content panel.
- Support keyboard navigation and visible focus.
- Follow expected keyboard behavior for tab interfaces.
- Ensure inactive panels are not exposed as active content.
- Provide accessible labels for icon-assisted tabs.
- Support screen readers, including VoiceOver and TalkBack.
- Maintain sufficient contrast and touch target sizes.

If the component behaves as ordinary navigation between separate pages rather than switching local panels, use semantic links instead of imposing tab interaction semantics.

## 9. Localization

All tab labels, accessibility names, and optional badge descriptions must use JoyFund's localization system.

- Support French and English.
- Prefer concise labels that retain clear meaning.
- Allow for translation length differences.
- Avoid fixed widths based on one language.
- Ensure horizontally scrollable tabs remain usable in both locales.

## 10. Conceptual API

| Property          | Purpose                                    |
| ----------------- | ------------------------------------------ |
| `items`           | Available tabs and their associated panels |
| `activeTab`       | Currently selected tab                     |
| `variant`         | Visual tab configuration                   |
| `scrollable`      | Enables horizontal overflow handling       |
| `onChange`        | Selection callback                         |
| `defaultTab`      | Initial tab when uncontrolled              |
| `accessibleLabel` | Accessible name for the tab group          |

Each tab item may define:

- `id`
- `label`
- `icon`
- `badge`
- `disabled`
- `content` or `panel`
- `href` when the tab represents a navigable destination
- `accessibilityLabel`

Implementations must preserve the distinction between local panel selection and route navigation.

## 11. Boundaries

Tabs do not:

- Replace primary application navigation.
- Replace Bottom Navigation or Side Navigation.
- Define page or route architecture.
- Own data fetching or business logic.
- Determine user permissions.
- Implement form submission or destructive actions.
- Replace segmented controls when the user is selecting a value rather than navigating between content views.
