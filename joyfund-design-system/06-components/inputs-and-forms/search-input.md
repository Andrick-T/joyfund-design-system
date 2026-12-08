# Search Input

## 1. Purpose

The Search Input component provides a consistent interface for entering and editing search queries.

It is used to search campaigns, beneficiaries, users, records, and other content collections.

The component supports query entry and search-related interactions but does not define the search logic or result presentation.

## 2. Anatomy

The component consists of:

1. **Search icon:** Indicates the purpose of the input.
2. **Input field:** Accepts the search query.
3. **Clear control:** Optionally removes the current query.
4. **Loading indicator:** Optionally communicates an active search operation.
5. **Supporting text:** Optional contextual guidance.

The search icon is positioned at the leading side of the input. The clear control and loading indicator occupy the trailing side when applicable.

## 3. Visual Specification

The Search Input follows the standard Text Field visual language while maintaining a recognizable search affordance.

- Display a search icon at the leading side.
- Use a concise placeholder describing the expected search target.
- Keep entered text visually prominent.
- Display the clear control only when a query is present.
- Use a loading indicator when an asynchronous search is in progress.
- Maintain consistent vertical alignment between icons and text.
- Use semantic surface, border, typography, spacing, and focus tokens.

The component must have a minimum interactive height of 44px and expand to the available container width.

Avoid decorative search containers or excessive visual emphasis.

## 4. Variants

| Variant  | Purpose                                                                 |
| -------- | ----------------------------------------------------------------------- |
| Standard | General search input                                                    |
| Compact  | Search within constrained interface areas, such as toolbars             |
| Expanded | Search interface with increased prominence in dedicated search contexts |

Variants may adjust available width and surrounding layout but must preserve the same input behavior and accessibility requirements.

## 5. Interaction States

| State    | Requirements                                                         |
| -------- | -------------------------------------------------------------------- |
| Empty    | Displays the search icon and placeholder                             |
| Focused  | Clearly highlights the active input                                  |
| Filled   | Displays the entered query and clear control                         |
| Loading  | Displays an activity indicator while a search operation is pending   |
| Disabled | Prevents query entry and interaction                                 |
| Error    | Displays a search-related error when the parent context provides one |

The loading indicator must not replace the entered query.

## 6. Interaction Behavior

- Accept free-form text queries.
- Allow users to edit and clear the current query.
- Support keyboard submission on Web and mobile.
- Provide a clear control when the query is not empty.
- Preserve the query when focus changes.
- Support an optional debounce strategy controlled by the parent search context.
- Avoid triggering duplicate requests for unchanged queries.
- Do not automatically clear a query when results are refreshed.

The component may notify its parent when the query changes or is submitted. Search execution remains outside the component.

## 7. Layout and Responsiveness

### Web

- Expand according to the available toolbar or content layout.
- Support keyboard navigation and Enter-based submission.
- Preserve the clear control and loading indicator without overlapping the text.
- Allow the input to shrink appropriately within responsive toolbars.

### Mobile

- Respect available screen width and page gutters.
- Display the native keyboard appropriate for text search.
- Support the platform's search or submit keyboard action.
- Keep clear controls comfortably touch-accessible.
- Avoid unnecessary full-screen search behavior unless the surrounding platform experience requires it.

## 8. Accessibility

- Provide an accessible name describing the search purpose.
- Do not rely exclusively on the search icon or placeholder for identification.
- Give the clear control an accessible label.
- Expose loading feedback appropriately to assistive technologies.
- Preserve visible focus indicators.
- Support keyboard operation and screen readers.
- Ensure error messages are associated with the search input.

## 9. Component API

The conceptual component API includes:

| Property      | Purpose                                      |
| ------------- | -------------------------------------------- |
| `value`       | Current search query                         |
| `placeholder` | Search guidance                              |
| `variant`     | Standard, compact, or expanded presentation  |
| `loading`     | Indicates an active search operation         |
| `disabled`    | Prevents interaction                         |
| `error`       | Optional search-related error                |
| `showClear`   | Controls clear-control visibility            |
| `debounceMs`  | Optional parent-configured debounce interval |
| `onChange`    | Reports query changes                        |
| `onSubmit`    | Reports search submission                    |
| `onClear`     | Reports query clearing                       |

Implementations may adapt property names to platform conventions while preserving the component contract.

## 10. Boundaries

The Search Input component does not:

- Execute search requests.
- Define search algorithms or ranking.
- Manage filters or sorting.
- Display search results.
- Determine access to searched records.
- Manage pagination or result loading beyond its own visual feedback.

These responsibilities belong to the relevant search feature and application context.
