# Headers

## 1. Purpose

Headers provide the primary contextual and navigational frame at the top of an application screen.

They establish where users are, expose relevant navigation controls, and provide access to contextual actions when required.

JoyFund uses platform-adapted headers rather than forcing one identical layout across Web and mobile.

## 2. Header Types

### Web Application Header

The Web header provides application-level context and access to global actions.

Depending on the application area, it may include:

- JoyFund brand or application identity.
- Primary navigation links or navigation controls.
- Page or section context.
- Language selection.
- User account access.
- Relevant global actions.

The header must not duplicate navigation already provided by the sidebar.

Public pages, donor account pages, frontline workspaces, and administrative interfaces may use different header configurations.

### Mobile Application Header

The native mobile header provides immediate screen context and access to essential navigation actions.

Its common elements include:

- A leading navigation control, such as Back or Close.
- A screen title.
- Optional contextual actions.
- An optional trailing action or overflow menu.

The header must respect native platform conventions, safe areas, and system status bar regions.

## 3. Anatomy

A header may contain the following elements:

1. **Leading region:** Brand, navigation control, or contextual icon.
2. **Title region:** Application identity, page title, or current screen title.
3. **Trailing region:** Relevant actions, account access, or overflow controls.
4. **Optional supporting region:** Secondary context when required by the screen.

Not every header needs all four regions.

The title must remain visually dominant over secondary controls without compromising their accessibility.

## 4. Variants

| Variant         | Purpose                                     |
| --------------- | ------------------------------------------- |
| Public          | Public-facing pages and campaign discovery  |
| Authenticated   | Signed-in application areas                 |
| Workspace       | Role-specific Web workspaces                |
| Screen          | Native mobile screen context                |
| Back Navigation | Screens requiring an explicit return action |
| Modal           | Dialogs and full-screen modal workflows     |

Variants represent structural configurations, not unrelated visual styles.

## 5. Visual and Layout Rules

- Use semantic surface and text tokens.
- Maintain clear separation between the header and page content.
- Avoid decorative borders or shadows unless required by the surrounding layout.
- Align header elements consistently with the page's content grid.
- Preserve sufficient space for localized titles and longer labels.
- Prevent action controls from overlapping the title.
- Keep the header visually restrained and subordinate to the primary page content.

Web headers may use wider horizontal layouts. Mobile headers must accommodate narrow screens, safe areas, and touch interaction.

## 6. Interaction and Behavior

- Navigation controls must have a clear and predictable destination.
- Back actions must follow the platform's navigation history and workflow context.
- Header actions must remain limited to actions relevant to the current screen.
- Overflow menus must expose secondary actions without overcrowding the header.
- Avoid duplicate actions already available in the page content.
- Do not make the entire header clickable when only individual controls are interactive.
- Preserve user input when navigating through recoverable workflows.

A header must not independently determine user permissions or expose actions that the backend does not authorize.

## 7. Responsive Behavior

### Web

- Adapt the header to the active breakpoint.
- Preserve essential navigation and account access.
- Collapse secondary navigation when horizontal space becomes insufficient.
- Avoid hiding critical actions without providing an accessible alternative.
- Coordinate header behavior with the Web sidebar.

### Mobile

- Use a compact native layout.
- Respect top safe-area insets.
- Keep touch targets accessible.
- Allow long titles to truncate gracefully without obscuring navigation controls.
- Use native back-navigation conventions where appropriate.

## 8. Accessibility

- Use semantic header landmarks on Web.
- Give navigation and action controls descriptive accessible names.
- Expose the current page or screen context appropriately.
- Maintain logical keyboard and screen-reader navigation order.
- Preserve visible focus indicators.
- Support dynamic text scaling and sufficient contrast.
- Do not communicate navigation meaning through icons alone when labels or accessible names are needed.

## 9. Localization

All visible header content must use JoyFund's localization system.

- Support French and English.
- Allow titles and action labels to expand naturally.
- Avoid fixed widths that assume one language's text length.
- Use concise labels without removing necessary meaning.
- Keep accessible names localized as well.

## 10. Conceptual API

| Property             | Purpose                               |
| -------------------- | ------------------------------------- |
| `variant`            | Header configuration                  |
| `title`              | Current title or application identity |
| `leadingAction`      | Optional leading navigation control   |
| `actions`            | Relevant trailing actions             |
| `showBrand`          | Controls brand visibility             |
| `showAccount`        | Controls account access visibility    |
| `onBack`             | Back navigation callback              |
| `accessibilityLabel` | Accessible header description         |

Implementations may expose platform-specific properties where required by native navigation conventions.

## 11. Boundaries

Headers do not:

- Replace primary navigation structures.
- Own authentication or session management.
- Determine user roles or permissions.
- Implement page-specific business workflows.
- Duplicate the full navigation hierarchy.
- Replace modal, dialog, or screen-level interaction patterns.
