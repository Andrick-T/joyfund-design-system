# Breadcrumbs

## 1. Purpose

Breadcrumbs provide a secondary navigation aid that shows the user's current location within a hierarchical Web application structure.

They help users understand how the current page relates to its parent sections and navigate back to higher-level destinations.

Breadcrumbs are particularly useful in content-rich workspaces and administrative interfaces with multiple levels of navigation.

They are not a replacement for primary navigation or the page title.

## 2. Anatomy

A Breadcrumbs component consists of:

1. **Breadcrumb container:** Holds the hierarchical navigation path.
2. **Breadcrumb items:** Represent successive levels of the current location.
3. **Separators:** Visually distinguish adjacent levels.
4. **Current item:** Identifies the page currently displayed.

Each item represents a meaningful location in the application's information architecture.

## 3. Visual Specification

- Display breadcrumbs as a compact horizontal sequence.
- Use semantic text and muted foreground tokens for ancestor items.
- Make navigable items visually identifiable as links.
- Give the current item stronger visual emphasis than its ancestors.
- Use a consistent separator between items.
- Keep spacing between items sufficient for readability.
- Avoid decorative backgrounds, cards, and unnecessary borders.
- Align the component with the page content grid.

Separators are structural indicators, not interactive controls.

The current item must be distinguishable without relying exclusively on color.

## 4. Interaction and Behavior

- Selecting an ancestor item navigates to its corresponding destination.
- The current item is not interactive by default.
- Breadcrumb destinations must reflect the actual application hierarchy.
- Navigation must preserve predictable browser history behavior.
- Avoid linking to destinations the user cannot access.
- Do not generate breadcrumb paths solely from URL segments when those segments do not represent meaningful user-facing hierarchy.

Breadcrumbs must remain consistent with the current page and active workspace.

## 5. Hierarchy and Content Rules

- Begin with the nearest meaningful parent or workspace entry point.
- Include only the hierarchy levels useful for understanding the current location.
- Avoid excessively long paths.
- Do not repeat the current page title elsewhere in the breadcrumb sequence.
- Use concise, human-readable labels rather than technical route names.
- Keep labels consistent with the application's navigation terminology.

For deeply nested pages, intermediate levels may be omitted when necessary, provided the remaining hierarchy remains understandable.

## 6. Responsive Behavior

### Web

- Display breadcrumbs horizontally by default.
- Allow labels to truncate when space is limited.
- Preserve the current page context.
- Avoid horizontal page overflow.
- Keep the component close to the page heading or content introduction.

### Mobile

Breadcrumbs are not a primary navigation pattern in the native JoyFund application.

Use native back navigation and contextual screen headers instead.

Do not force a Web-style breadcrumb trail into narrow mobile layouts.

## 7. Accessibility

- Use a semantic navigation landmark with an accessible name.
- Implement navigable items as links.
- Mark the current page programmatically.
- Hide purely decorative separators from assistive technology.
- Maintain logical reading order.
- Ensure links have visible focus indicators.
- Provide accessible labels when visible labels are abbreviated.
- Support keyboard navigation and screen readers.

The current item should not behave like an ordinary link unless the application has a specific reason to make it navigable.

## 8. Localization

All breadcrumb labels and accessible names must use JoyFund's localization system.

- Support French and English.
- Use the localized names of application destinations.
- Allow for differences in translated label length.
- Avoid hardcoded route-derived labels.
- Preserve hierarchy and meaning across both locales.

## 9. Conceptual API

| Property          | Purpose                                     |
| ----------------- | ------------------------------------------- |
| `items`           | Ordered breadcrumb hierarchy                |
| `currentItem`     | Current page or location                    |
| `separator`       | Optional visual separator                   |
| `maxItems`        | Optional limit for long hierarchies         |
| `accessibleLabel` | Accessible name for the navigation landmark |

Each item may define:

- `id`
- `label`
- `href`
- `current`
- `accessibleLabel`

The application supplies the actual hierarchy and destinations.

## 10. Boundaries

Breadcrumbs do not:

- Replace Side Navigation or Bottom Navigation.
- Replace page headings.
- Define route architecture.
- Determine user permissions.
- Reconstruct application hierarchy from arbitrary URL segments.
- Provide workflow history or activity history.
- Serve as the primary back-navigation mechanism in the native mobile application.
