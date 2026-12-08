# Empty States

## 1. Purpose

Empty States communicate that a section, list, or content area currently has no items to display.

They help users understand the current situation and, when appropriate, identify a useful next step.

Empty States must provide clarity without making an empty interface feel like an error or an incomplete product.

## 2. When to Use

Empty States may appear when:

- A user has not created or contributed any items yet.
- No campaigns match the current filters.
- A notification or transaction history is empty.
- A frontline task list contains no assigned tasks.
- A search returns no results.
- A collection has no available documents.
- An optional feature has no content to display.

An Empty State must only be used when the absence of content is an established condition.

## 3. Anatomy

An Empty State may contain:

1. **Illustration or icon:** An optional visual representation of the situation.
2. **Title:** A concise statement describing what is empty.
3. **Description:** Optional context explaining why no content is available.
4. **Primary action:** An optional next step when a meaningful action exists.
5. **Secondary action:** An optional alternative, such as resetting filters.

The title is mandatory. Other elements depend on the context.

## 4. Empty State Categories

| Category            | Purpose                                                                    | Example                         |
| ------------------- | -------------------------------------------------------------------------- | ------------------------------- |
| First Use           | Introduces a feature that has not been used yet                            | No donations yet                |
| No Results          | Indicates that a search or filter returned nothing                         | No campaigns match your filters |
| No Activity         | Indicates that no relevant activity has occurred                           | No recent transactions          |
| No Assignments      | Indicates that no tasks are currently assigned                             | No assigned beneficiaries       |
| No Documents        | Indicates that a collection contains no files                              | No documents available          |
| Unavailable Content | Indicates that content is intentionally unavailable in the current context | No information available        |

The message must accurately describe the reason for the empty state.

## 5. Content and Actions

Empty State messages should be specific, concise, and helpful.

- Explain what is missing rather than displaying a generic "Nothing here" message.
- Provide additional context only when it helps the user understand the situation.
- Offer an action only when the user can reasonably take one.
- Keep the action directly related to the empty state.
- Avoid suggesting actions that the user is not authorized to perform.
- Do not use promotional language to fill empty space.

Examples:

| Context               | Suggested Message                      | Possible Action             |
| --------------------- | -------------------------------------- | --------------------------- |
| Donor history         | You have not made any donations yet    | Explore campaigns           |
| Campaign search       | No campaigns match your search         | Clear filters               |
| Notifications         | You have no notifications yet          | No action required          |
| Frontline assignments | No tasks are currently assigned to you | No action required          |
| Documents             | No documents have been added           | Add document, if authorized |

Actions must reflect actual product capabilities and permissions.

## 6. Visual Specification

- Keep the composition simple and balanced.
- Establish a clear hierarchy between title, description, and action.
- Use illustrations or icons sparingly.
- Prefer authentic, restrained visuals over generic decorative artwork.
- Use semantic surface and text tokens.
- Preserve sufficient contrast.
- Avoid oversized empty-state graphics that dominate the page.
- Keep content aligned with the surrounding interface.

An Empty State should feel like a natural part of the product, not a promotional landing page.

## 7. Variants

| Variant | Usage                                                 |
| ------- | ----------------------------------------------------- |
| Inline  | Small content area within an existing section         |
| Section | Main empty state within a page section                |
| Page    | Primary content area has no available items           |
| Compact | Space-constrained layouts such as dropdowns or panels |

Choose the smallest variant that communicates the situation effectively.

## 8. Interaction and Behavior

- Display an Empty State only after the application has established that no relevant content exists.
- Preserve active filters and search terms when they explain why no results were found.
- Provide a clear way to reset filters when useful.
- Ensure optional actions lead to valid destinations.
- Do not replace an empty state with a loading indicator unless new data is being retrieved.
- Refresh the state when the underlying data changes.

An Empty State must not conceal errors, authorization restrictions, or incomplete data retrieval.

## 9. Important Distinctions

Empty States must remain distinct from other feedback components.

| Situation                        | Appropriate Component                   |
| -------------------------------- | --------------------------------------- |
| No records exist                 | Empty State                             |
| Data is still loading            | Loading State                           |
| Data retrieval failed            | Alert or Error State                    |
| User cannot access the content   | Access-restricted feedback              |
| Search returned no matches       | No Results Empty State                  |
| An action completed successfully | Toast or Alert, depending on importance |

Do not communicate a permission restriction as though the resource itself does not exist when that distinction matters to the user.

## 10. Responsive Behavior

### Web

- Use section or page layouts according to the scope of the empty content.
- Keep actions clearly positioned.
- Avoid large empty areas in dashboards and data-heavy interfaces.
- Preserve surrounding navigation and page context.

### Mobile

- Prefer concise, vertically arranged content.
- Keep the primary action within comfortable reach.
- Avoid excessive scrolling for simple empty states.
- Use illustrations only when they improve understanding.
- Respect safe areas and native layout conventions.

The same message and meaning must remain consistent across platforms.

## 11. Accessibility

- Use semantic headings and descriptive text.
- Ensure the empty condition is communicated through text, not illustration alone.
- Provide accessible names for actions.
- Maintain logical focus order.
- Support screen readers and dynamic text scaling.
- Maintain sufficient contrast.
- Avoid decorative imagery that creates unnecessary announcements.
- Ensure the empty state does not prevent access to relevant navigation or controls.

## 12. Localization

All empty-state titles, descriptions, actions, and accessibility text must use JoyFund's localization system.

- Support French and English.
- Avoid hardcoded visible strings.
- Use concise and natural wording.
- Allow translated content to expand naturally.
- Preserve distinctions between no data, no results, and unavailable content.

## 13. Conceptual API

| Property            | Purpose                                                                                  |
| ------------------- | ---------------------------------------------------------------------------------------- |
| `type`              | First Use, No Results, No Activity, No Assignments, No Documents, or Unavailable Content |
| `title`             | Main empty-state message                                                                 |
| `description`       | Optional explanatory text                                                                |
| `illustration`      | Optional visual asset                                                                    |
| `variant`           | Inline, section, page, or compact                                                        |
| `primaryAction`     | Optional relevant action                                                                 |
| `secondaryAction`   | Optional alternative action                                                              |
| `onPrimaryAction`   | Callback for the primary action                                                          |
| `onSecondaryAction` | Callback for the secondary action                                                        |

The parent application determines when the content is genuinely empty and supplies the appropriate message and actions.

## 14. Boundaries

Empty States do not:

- Retrieve or filter data.
- Determine whether a user has permission to access a resource.
- Replace loading or error feedback.
- Conceal failed requests as empty results.
- Create records or execute workflows independently.
- Suggest unavailable or unauthorized actions.
- Define business rules for content availability.
