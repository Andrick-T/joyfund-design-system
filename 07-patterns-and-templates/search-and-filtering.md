# Search and Filtering

## 1. Purpose

This document defines reusable search, filtering, sorting, and result-navigation patterns across the JoyFund Web and native mobile applications.

These patterns help users find relevant campaigns, donations, beneficiaries, tasks, transactions, and administrative records.

The experience must make information easy to locate without exposing unauthorized data, creating unnecessary complexity, or making search behavior unpredictable.

## 2. Core Principles

Search and filtering experiences must follow these principles:

- **Relevance:** help users find information that matches their intent.
- **Clarity:** make search scope, active filters, and sorting behavior understandable.
- **Discoverability:** make useful search and filtering options easy to find.
- **Progressive disclosure:** expose common controls first and advanced options when needed.
- **Consistency:** apply predictable interaction patterns across similar experiences.
- **Efficiency:** minimize unnecessary input and repeated navigation.
- **Privacy:** return only records the current user is authorized to access.
- **Recoverability:** allow users to correct, clear, or refine a search.
- **Localization:** support French and English across labels, values, and feedback.
- **Platform adaptation:** respect Web and native mobile interaction conventions.

Search should solve a real information-retrieval need. Do not add search fields or filters merely because a page contains data.

## 3. Search Scope and Context

Every search experience must make its scope clear.

Examples include:

- Public campaigns.
- The donor's own donation history.
- A donor's recurring commitments.
- A frontline user's assigned beneficiaries or tasks.
- Administrative campaign records.
- Authorized transaction records.
- Documents available within a permitted workspace.

### Scope Rules

- Search must operate within the current page or workspace context unless explicitly designed otherwise.
- The interface should communicate what is being searched.
- Changing workspaces must not silently preserve an incompatible search scope.
- Search results must respect current authorization and institutional boundaries.
- A search query must never grant access to a record the user is not authorized to view.

Do not imply that a search covers the entire JoyFund platform when it only covers a specific dataset.

## 4. Search Pattern

### Purpose

Allow users to retrieve relevant records using a text query.

### Structure

A standard search experience may include:

- Search input.
- Search icon.
- Clear action.
- Optional loading indicator.
- Optional contextual instructions.
- Search results or empty-state feedback.

The search field should communicate its scope through its label, placeholder, or surrounding page context.

Avoid vague placeholders such as "Search..." when the searchable content is not obvious.

### Search Behavior

Depending on the context, search may support:

- Campaign names.
- Campaign descriptions or keywords.
- Beneficiary names or approved identifiers.
- Donation or transaction references.
- Task titles.
- Other explicitly searchable record attributes.

Only search fields that are appropriate for the user's role and the intended task.

### Query Handling

- Preserve the user's query while reviewing results.
- Allow the query to be cleared easily.
- Avoid unexpectedly changing the query during navigation.
- Use appropriate input normalization where relevant.
- Do not transform meaningful identifiers or reference values in ways that prevent exact matching.
- Communicate when a query is too short or invalid, if applicable.

Search requests may be triggered through explicit submission or controlled input-based updates, depending on the context.

For input-based search, use an appropriate debounce strategy to avoid unnecessary requests.

The search interaction must not create the impression that results are final before the request has completed.

## 5. Filtering Pattern

### Purpose

Allow users to narrow a dataset using explicit criteria.

### Filter Selection

Filters must be relevant to the current dataset and user task.

Examples include:

| Context                  | Possible filters                                                |
| ------------------------ | --------------------------------------------------------------- |
| Public campaigns         | Category, campaign status, location, relevant topic             |
| Donor history            | Donation type, transaction status, date range                   |
| Recurring commitments    | Commitment status, frequency                                    |
| Frontline assignments    | Assignment status, priority, date, institution where authorized |
| Administrative campaigns | Campaign status, category, institution, review status           |
| Transactions             | Transaction status, payment method, date range                  |
| Documents                | Document type, date, associated record where authorized         |

These are possible filter dimensions, not a requirement to display every filter in every context.

### Filter Presentation

Use the most appropriate control for each filter:

- Checkbox groups for multiple independent selections.
- Radio groups or select controls for mutually exclusive choices.
- Date pickers for date ranges.
- Searchable selection controls for large option lists.
- Filter menus or panels for groups of related options.

Use clear labels and communicate whether a filter accepts one or multiple values.

### Applying Filters

The application may use:

- Immediate application when a user changes a filter.
- Explicit Apply and Reset actions for grouped or complex filters.

Choose one behavior that fits the context and make it predictable.

For grouped filters, users should be able to review their selections before applying them.

### Active Filters

When filters are active:

- Display the selected criteria clearly.
- Provide an appropriate way to remove individual filters.
- Provide a clear-all action when useful.
- Keep the result count synchronized with the applied criteria.
- Preserve relevant filter selections while navigating within the same search context.

Do not make users reopen several menus merely to understand which filters are currently active.

## 6. Sorting Pattern

### Purpose

Allow users to change the order of search results or data lists according to meaningful attributes.

### Common Sorting Dimensions

Depending on the dataset, sorting may include:

- Most recent.
- Oldest first.
- Alphabetical order.
- Highest amount.
- Lowest amount.
- Most relevant.
- Upcoming date.
- Priority.
- Status.

Only provide sorting options that are meaningful and supported by the dataset.

### Sorting Rules

- Identify the active sorting criterion.
- Communicate ascending or descending direction where relevant.
- Use a predictable default ordering.
- Preserve the selected sorting option while navigating within the same context.
- Ensure sorting does not imply priority or importance unless that meaning is intended.

Relevance sorting should only be offered when the search experience supports a meaningful relevance model.

## 7. Search and Filter Combination

Search and filters may be combined when users need to narrow large datasets.

The interface must make it clear that:

- Search determines the text query.
- Filters restrict the eligible result set.
- Sorting changes the order of the resulting records.

These operations must work together without unexpectedly resetting one another.

### Interaction Rules

- Changing a search query should retain relevant filters where appropriate.
- Applying a filter should not erase the search query.
- Changing sorting should not remove active filters.
- Clearing the query should not automatically clear unrelated filters.
- Resetting filters should not silently modify the search query unless the interface explicitly communicates that behavior.

The result count must reflect the current query and applied filters.

## 8. Search Results

### Result Structure

Results should provide enough information to identify relevant records and choose the appropriate next action.

Depending on the context, each result may include:

- Record title or primary identifier.
- Relevant secondary information.
- Status.
- Date or amount.
- Associated campaign or institution.
- A destination for further details.

Do not overload results with every available record attribute.

### Relevance and Ordering

Results should follow a meaningful ordering strategy.

For public campaign discovery, relevance may consider approved campaign attributes and discovery rules.

For transaction history, chronological ordering may be more appropriate.

For operational task lists, priority or due date may be more useful.

The ordering must match the user's task and remain understandable.

### Result Count

When available, display the number of matching records.

Distinguish clearly between:

- Total matching records.
- Records currently displayed.
- Records on the current page.

Avoid displaying inaccurate counts while data is loading or when results are incomplete.

## 9. Empty and No-Result States

Search and filtering experiences must distinguish different empty conditions.

### No Search Query

If no query has been entered and no filters are active, display the default dataset or an appropriate discovery state.

### No Search Results

When a valid query returns no matches:

- Explain that no matching results were found.
- Preserve the query.
- Offer relevant ways to refine it.
- Allow the user to clear the search.

### No Filtered Results

When filters eliminate all matching records:

- Identify that active filters are responsible.
- Keep the selected criteria visible.
- Provide a clear reset or adjustment action.

### No Available Records

When the underlying dataset genuinely contains no records, use an appropriate empty state rather than presenting it as a failed search.

Do not confuse unavailable data with a confirmed absence of results.

## 10. Loading, Errors, and Recovery

### Loading

- Show when search or filtering is processing.
- Preserve the existing page structure where possible.
- Avoid unnecessary full-page transitions for small result updates.
- Prevent outdated responses from replacing newer results.

### Search Errors

When search fails:

- Explain that results could not be retrieved.
- Preserve the user's query and relevant filters.
- Provide a retry action where appropriate.

### Partial Results

If only part of the result set is available, communicate that limitation.

Do not imply that a partial response represents a complete dataset.

### Recovery

Users should be able to:

- Modify the query.
- Remove individual filters.
- Clear all filters.
- Restore the default ordering.
- Retry an unsuccessful request.

Recovery actions must not silently discard unrelated work.

## 11. Pagination and Result Navigation

Large result sets should use an appropriate navigation strategy.

Depending on the platform and context, this may include:

- Pagination.
- Load more.
- Infinite scrolling.
- Bounded result lists.

### Web

Pagination is generally appropriate for administrative and data-intensive views where users need predictable navigation and access to specific result pages.

Infinite scrolling should not be used where it makes record comparison, keyboard navigation, or return-to-position behavior difficult.

### Native Mobile

Load more or controlled incremental loading may be appropriate for discovery and activity lists.

Preserve the user's position when returning from a result detail view.

### Pagination Rules

- Display the current page or loading position when relevant.
- Preserve the search query, filters, and sorting.
- Reset to an appropriate result position when the criteria materially change.
- Avoid duplicate records between pages.
- Communicate when no additional results are available.

## 12. Platform Adaptation

### Web

Web search and filtering may use:

- A visible search field near the page heading.
- Inline filter controls.
- Filter toolbars.
- Dropdown menus.
- Filter panels.
- Data-table sorting.
- Pagination.

For administrative datasets, keep search, filters, sorting, and bulk actions visually distinct.

Avoid overcrowding the toolbar with every available control.

### Native Mobile

Native mobile search and filtering should prioritize simple, focused interactions.

Appropriate patterns may include:

- A prominent search field.
- Native selection controls.
- A filter screen or bottom sheet for grouped criteria.
- Clear active-filter indicators.
- A visible Apply action when selections are staged.
- Accessible result navigation.

Do not reproduce a dense desktop filter toolbar on a narrow mobile screen.

### Shared Behavior

Both platforms must preserve consistent:

- Search scope.
- Filter meaning.
- Sorting rules.
- Result eligibility.
- Authorization.
- Localization.
- Data interpretation.

## 13. Search Privacy and Authorization

Search can expose sensitive information if access boundaries are not enforced.

Apply the following rules:

- Search only records the user is authorized to discover.
- Enforce authorization on the backend.
- Respect role, institution, assignment, and record-level restrictions.
- Do not reveal restricted record existence through result counts, suggestions, or error messages.
- Do not expose sensitive search queries in public URLs or logs unnecessarily.
- Avoid placing personal or beneficiary information in search suggestions.
- Ensure result details are independently authorized when opened.

Search filters must not be treated as a security mechanism.

## 14. Accessibility and Localization

Search and filtering patterns must support French and English.

- Provide visible or programmatic labels for search fields.
- Associate filters with clear group labels.
- Communicate active filter states to assistive technologies.
- Support keyboard navigation and focus management on Web.
- Respect native accessibility conventions on mobile.
- Make sorting direction understandable.
- Avoid relying on color or icons alone.
- Provide clear feedback when results change.
- Format dates, amounts, and numbers according to locale.
- Ensure translated labels and longer filter names do not break the layout.

The search experience must remain usable with screen readers, keyboard navigation, and text scaling.

## 15. Reuse and Selection Guidance

| Situation                               | Pattern                                          |
| --------------------------------------- | ------------------------------------------------ |
| Finding public campaigns                | Campaign search and discovery filters            |
| Finding a specific donation             | Donation history search and filters              |
| Reviewing recurring commitments         | Commitment status and frequency filters          |
| Finding assigned operational records    | Role-scoped search and filters                   |
| Reviewing administrative datasets       | Searchable data table with filtering and sorting |
| Narrowing a large result set            | Combined search and filter pattern               |
| Reviewing results across multiple pages | Pagination or controlled incremental loading     |
| No matching records                     | Contextual no-result state                       |

Choose the simplest pattern that supports the user's actual retrieval task.

Do not introduce advanced filters when a basic search or a small selection control is sufficient.

## 16. Boundaries

This document defines search, filtering, sorting, and result-navigation experiences.

It does not define:

- Search engine architecture.
- Indexing or ranking algorithms.
- Backend query implementation.
- Database filtering or aggregation logic.
- Authorization policies.
- Exact searchable attributes for every entity.
- Individual screen specifications.
- Data-table component implementation.
- Campaign discovery business rules.

Search results and filter options must be supplied by authorized application services. The interface must not independently determine record eligibility or access rights.
