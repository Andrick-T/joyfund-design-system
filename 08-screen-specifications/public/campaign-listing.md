# Campaign Listing

**Screen ID:** JF-PUB-002  
**Area:** Public Experience  
**Platform:** Web  
**Authentication:** Not required  
**Target User:** Public visitor  
**Status:** Confirmed requirement  
**Related Screens:** JF-PUB-001, JF-PUB-003, JF-PUB-004  
**Related Patterns:** Campaign Browsing, Search and Filtering  
**Related Components:** Campaign Display, Progress Indicators, Headers

---

## 1. Purpose

The Campaign Listing screen allows visitors to discover, browse, and access publicly available JoyFund campaigns without creating an account or signing in.

Its primary purpose is to make relevant campaigns easy to find while presenting enough information for visitors to understand their purpose and decide whether to explore them further.

The screen must support:

- Browsing public campaigns.
- Searching campaigns by title and keywords.
- Filtering campaigns by status.
- Combining search queries and status filters.
- Sorting campaign results.
- Accessing individual campaign details.
- Returning from campaign details without losing the visitor's browsing context.

The experience must prioritize discoverability, clarity, and trust rather than unnecessary promotional elements.

## 2. Entry Points and Navigation

Visitors may access the Campaign Listing screen through:

- The public Home screen.
- Public navigation links.
- Relevant campaign discovery entry points.
- A direct URL to the listing screen.

The screen must remain accessible without authentication.

Selecting a campaign opens its corresponding Campaign Details screen (`JF-PUB-003`).

The listing must preserve its browsing context when the visitor returns from campaign details.

The preserved context includes:

- Search query.
- Selected status filters.
- Sorting preference.
- Current result batch or pagination position.
- Scroll position.

Returning to the listing must restore the previous state rather than unnecessarily restarting the browsing experience.

## 3. Screen Structure

The screen follows this hierarchy:

1. Public application header.
2. Page title and concise introductory context.
3. Campaign search and filtering controls.
4. Active search and filter context, when applicable.
5. Result count.
6. Campaign collection.
7. Loading-more interaction or end-of-results indication.

The layout must keep campaign discovery as the primary focus.

Search and filtering controls must remain easy to locate without occupying disproportionate space or competing visually with campaign content.

### 3.1 Public Header

Use the public Web header defined in the Headers component guidelines.

The header must provide access to the relevant public navigation and language selection.

It must not expose authenticated workspace controls to unauthenticated visitors.

### 3.2 Page Introduction

The introduction contains:

- A clear page title.
- A short explanation of the campaign discovery experience, where useful.

The introductory content must remain concise and must not push the search controls or campaign results unnecessarily far down the page.

All text must use the localization system.

### 3.3 Search and Filter Region

The search and filter region contains:

- Campaign search input.
- Campaign status filter.
- Clear or reset action when search or filters are active.
- Active filter indicators where useful.

The region must adapt to the available viewport width.

On desktop, search and filtering controls should be presented together in a clear horizontal arrangement when space permits.

On narrower screens, controls may stack or adapt to a compact arrangement without reducing their usability.

## 4. Campaign Search

### 4.1 Search Scope

Search must support:

- Campaign title.
- Campaign keywords associated with the campaign.

Search must not rely on campaign categories.

Matching behavior must support:

- Partial text matching.
- Case-insensitive matching.
- Accent-insensitive matching.

For example, a query must not fail to match a relevant campaign solely because the visitor uses a different letter case or omits an accent.

Search must use the active interface language and the campaign content available under the established localization and fallback rules.

### 4.2 Search Interaction

Search behavior differs by platform width:

**Desktop:**

- Results update dynamically as the visitor types.
- A short debounce must prevent unnecessary repeated requests.
- The search input must remain responsive while results are being retrieved.

**Mobile-width Web layouts:**

- The visitor enters a search query.
- Search is explicitly submitted using the search action or keyboard submission.
- The interface must make the submission action clear and accessible.

The search input must provide an accessible label and an appropriate localized placeholder.

### 4.3 Search Suggestions

Autocomplete and search suggestions are not part of this screen's initial scope.

The search experience remains focused on entering a query and reviewing matching campaigns.

## 5. Campaign Status Filtering

### 5.1 Available Statuses

Visitors must be able to filter campaigns using the following statuses:

- Upcoming.
- Active.
- Completed.
- Paused.
- Closed.
- Unavailable.

Status labels must reflect the authoritative campaign status supplied by the application.

Campaign status must not be inferred from fundraising progress, dates, or other presentation values.

### 5.2 Default Filter

The default listing displays active campaigns.

Other statuses are available through the status filter.

### 5.3 Multiple Status Selection

The filter supports selecting multiple statuses simultaneously.

Visitors must be able to:

- Select one status.
- Select several statuses.
- Change their selection.
- Clear the selected statuses.
- Combine status selection with a search query.

The interface must clearly communicate which statuses are currently selected.

### 5.4 Search and Filter Combination

Search and status filtering must work together.

A result must satisfy both the active search criteria and the selected status criteria.

Changing the search query must not silently remove the selected filters.

Changing the status selection must not silently remove the search query.

The visitor must have an explicit way to clear the current search and filter criteria.

## 6. Sorting

### 6.1 Default Sorting

The default ordering prioritizes the most recent campaigns.

Within the default active campaign listing, campaigns are ordered from newest to oldest using the authoritative campaign publication or creation date.

### 6.2 Available Sorting Options

Visitors may choose between:

- Newest first.
- Oldest first.

Sorting by fundraising progress is not part of the initial scope.

### 6.3 Sorting Behavior

Sorting must apply to the current result set after search and status filtering.

Changing the sorting preference must preserve the active search query and selected filters.

The selected sorting preference must remain visible and understandable.

## 7. Campaign Presentation

### 7.1 Responsive Grid

Campaigns are presented in a responsive multi-column grid.

The grid must adapt its column count and spacing to the available viewport width.

- Large desktop screens may display more columns.
- Medium screens must reduce the number of columns when necessary.
- Narrow screens must prioritize readable campaign previews.
- Mobile-width layouts must avoid horizontal scrolling.

Grid density must remain appropriate to the screen size.

The implementation must not force a fixed number of columns across all viewport sizes.

### 7.2 Campaign Card Content

Each campaign card must present:

1. Campaign image.
2. Campaign title.
3. Short campaign description.
4. Current campaign status.
5. Amount raised.
6. Fundraising target.
7. Fundraising progress indicator.
8. An action or link to access campaign details.

The content hierarchy must prioritize campaign identity and purpose, followed by fundraising information and navigation.

The title must remain easy to identify.

The description must provide enough context to distinguish the campaign without reproducing the full campaign narrative.

Financial values must be clearly labeled and formatted according to the active locale and campaign currency.

The progress indicator must represent authoritative fundraising data. It must not imply a percentage or completion state that cannot be supported by the available values.

### 7.3 Card Interaction

The campaign card must provide a clear path to its Campaign Details screen.

The campaign title and primary navigation action must be accessible through keyboard and screen-reader interaction.

Interactive areas must have clear focus and hover states.

The card must not imply additional actions that are not supported by the campaign's public experience.

### 7.4 Campaign Images

Campaign imagery must:

- Use the campaign's approved image source.
- Preserve appropriate image proportions.
- Avoid distortion.
- Provide meaningful alternative text when informative.
- Use an appropriate fallback when an image is unavailable.

Images must respect JoyFund's principles of dignity, privacy, and truthful representation.

## 8. Result Count and Collection Behavior

### 8.1 Result Count

The screen must display the number of campaigns matching the current search and filter criteria.

The count must update when the visitor changes the query or status selection.

It must reflect the result set rather than the total number of campaigns available across all statuses.

The result count must be localized and presented in a way that remains understandable when the number is zero.

### 8.2 Progressive Loading

The listing uses infinite scrolling to progressively load additional campaign results.

As the visitor approaches the end of the currently loaded results:

- The next available batch is requested.
- A loading indicator communicates that additional campaigns are being retrieved.
- Newly retrieved campaigns are appended to the existing collection.
- Previously displayed campaigns remain in place.
- The visitor's browsing position is preserved.

The interface must not repeatedly request the same batch or append duplicate campaigns.

### 8.3 End of Results

When no additional campaigns remain, the interface must communicate the end of the collection where useful.

It must not display an indefinite loading indicator after all available results have been retrieved.

### 8.4 Loading More Results Failure

If retrieving an additional batch fails:

- Existing results must remain visible.
- The interface must communicate that additional campaigns could not be loaded.
- A retry action must be provided.
- Retrying must not duplicate campaigns already displayed.

## 9. Empty and No-Result States

The screen must distinguish between the following situations.

### 9.1 No Public Campaigns Available

When no public campaigns are available at all, display a dedicated empty state.

The message must explain that there are currently no campaigns to browse.

The state must not be confused with a failed search or an unsuccessful filter combination.

### 9.2 No Search Results

When a search query returns no matching campaigns:

- Explain that no campaigns match the search.
- Preserve the entered query.
- Provide a clear action to modify or clear the search.
- Keep the status filter context intact.

### 9.3 No Filtered Results

When the selected status filters return no matching campaigns:

- Explain that no campaigns match the selected statuses.
- Preserve the selected filters.
- Provide a clear action to modify or clear the filters.

### 9.4 No Results for Combined Criteria

When the combination of search and status filters produces no results:

- Explain that no campaigns match the current criteria.
- Preserve the query and selected filters.
- Provide an explicit clear or reset action.

Messages must be specific enough to help visitors understand why the collection is empty.

## 10. Data Retrieval and Error Handling

### 10.1 Initial Loading

While the campaign collection is being retrieved:

- Display an appropriate loading state.
- Avoid presenting an empty state before the initial request has completed.
- Use campaign-card placeholders or another restrained loading treatment where appropriate.
- Prevent unnecessary layout shifts.

### 10.2 Retrieval Failure

If the campaign service is unavailable:

- Preserve previously loaded campaigns whenever possible.
- Clearly communicate that the displayed results may be outdated.
- Do not present cached results as freshly retrieved information.
- Provide a retry action.
- Avoid replacing useful existing content with an unnecessary full-screen error.

If no previous results are available, display an appropriate error state with a retry action.

### 10.3 Partial Data

When some campaign information is unavailable:

- Preserve the information that can be displayed reliably.
- Avoid fabricating missing campaign values.
- Distinguish unavailable information from a valid zero value.
- Use the appropriate component-level fallback.

Missing fundraising targets must not produce misleading progress percentages.

### 10.4 Campaign Unavailability

A campaign that cannot be accessed must not be presented as though its details are available.

When a visitor attempts to access an unavailable campaign, the application must use the Campaign Unavailable experience (`JF-PUB-004`) where applicable.

## 11. State Persistence and Return Navigation

The listing must preserve its complete browsing state when a visitor opens a campaign and returns.

The following information must be restored:

| State               | Expected behavior                                 |
| ------------------- | ------------------------------------------------- |
| Search query        | Restore the previous query                        |
| Selected statuses   | Restore all selected statuses                     |
| Sorting             | Restore the selected sorting preference           |
| Loaded result batch | Restore the previously loaded collection position |
| Scroll position     | Return to the previous browsing position          |

Restoration must not cause duplicate result loading or unexpected reordering.

The restored results must remain subject to the application's authoritative data and access rules.

If the underlying campaign data has changed, the application may refresh the collection while preserving the visitor's browsing criteria and presenting accurate information.

## 12. Responsive Behavior

### 12.1 Desktop

The desktop layout must:

- Use the available content width effectively.
- Present search and filtering controls together when space permits.
- Display campaigns in a multi-column grid.
- Maintain consistent card alignment and spacing.
- Preserve readable descriptions and financial values.
- Support keyboard navigation and visible focus states.

### 12.2 Tablet and Intermediate Widths

The layout must adapt the grid density to the available width.

Search and filter controls may wrap or reorganize when necessary.

Campaign cards must retain their information hierarchy without becoming excessively narrow.

### 12.3 Mobile-Width Web

The mobile-width Web layout must:

- Use a compact campaign discovery structure.
- Keep search and filtering controls accessible.
- Use an appropriate reduced grid density.
- Preserve readable campaign titles, descriptions, and financial values.
- Support explicit search submission.
- Avoid horizontal overflow.
- Maintain usable touch targets.

This screen remains a Web experience. It must not be treated as a substitute for the dedicated native mobile campaign browsing experience.

## 13. Localization and Content

The Campaign Listing screen must support French and English from launch.

All interface content must use JoyFund's localization system, including:

- Page title and introductory text.
- Search labels and placeholders.
- Search actions.
- Filter labels and status names.
- Sorting options.
- Result counts.
- Empty-state messages.
- Loading and error messages.
- Retry and clear actions.
- Accessibility labels and descriptions.

Campaign titles and descriptions must use the available localized campaign content according to the established content fallback strategy.

The interface must not silently present unrelated or invalid translations.

Dates, amounts, currencies, and numbers must use the active locale's formatting conventions.

Text must be allowed to expand naturally across languages without breaking the layout.

No user-facing text may be hardcoded directly into presentation components.

## 14. Accessibility

The screen must comply with JoyFund's accessibility foundations and guidelines.

Requirements include:

- Semantic page headings and landmarks.
- Descriptive labels for search and filtering controls.
- Keyboard-accessible status selection and sorting.
- Visible focus indicators.
- Accessible names for campaign navigation actions.
- Meaningful alternative text for informative images.
- Appropriate progress semantics and textual fundraising values.
- Status communication that does not rely on color alone.
- Sufficient text and component contrast.
- Screen-reader announcements for meaningful result updates.
- Accessible loading, empty, and error states.
- Support for text resizing and dynamic content expansion.

Infinite scrolling must not prevent keyboard or assistive-technology users from reaching additional results.

Newly loaded content must enter the accessibility reading order predictably.

The interface must not repeatedly announce every minor loading or rendering event.

## 15. Privacy and Trust

Campaign Listing is a public experience.

Only information approved for public campaign presentation may be displayed.

The screen must:

- Avoid exposing internal campaign identifiers.
- Avoid displaying confidential beneficiary information.
- Use only approved public campaign imagery and descriptions.
- Present fundraising amounts and progress from authoritative application data.
- Display campaign statuses accurately.
- Avoid misleading urgency indicators or unsupported claims.
- Distinguish unavailable information from zero or negative values.
- Never expose private operational information through campaign cards, metadata, or accessibility descriptions.

Public campaign visibility must follow the application's publication and access rules.

## 16. Analytics and Product Measurement

The screen may emit product analytics events for the following user interactions:

- Campaign listing viewed.
- Search submitted or updated.
- Status filter changed.
- Sorting preference changed.
- Campaign card opened.
- Additional campaign batch requested.
- Additional campaign batch loaded.
- Empty or no-result state displayed.
- Campaign retrieval error encountered.

Analytics must follow JoyFund's privacy and data collection policies.

Search queries and interaction data must not be used to collect or expose sensitive personal information.

Analytics must not interfere with campaign browsing or delay primary interactions.

## 17. Functional Acceptance Criteria

The screen is considered functionally complete when all the following conditions are satisfied:

### Access and Discovery

- [ ] Visitors can access the listing without authentication.
- [ ] The default listing displays active campaigns.
- [ ] Active campaigns are ordered from newest to oldest by default.
- [ ] Other public campaign statuses remain discoverable through filtering.

### Search

- [ ] Visitors can search by campaign title and keywords.
- [ ] Search supports partial matching.
- [ ] Search is case-insensitive and accent-insensitive.
- [ ] Desktop search updates dynamically with debounce.
- [ ] Mobile-width Web search requires explicit submission.
- [ ] Search suggestions are not displayed.

### Filtering and Sorting

- [ ] Visitors can filter by all six defined campaign statuses.
- [ ] Multiple statuses can be selected simultaneously.
- [ ] Search and status filters work together.
- [ ] Search and filters preserve each other's state.
- [ ] Visitors can clear or reset their criteria.
- [ ] Newest-first and oldest-first sorting are available.
- [ ] Sorting preserves the current search and filter criteria.

### Campaign Presentation

- [ ] Campaigns appear in a responsive multi-column grid.
- [ ] Grid density adapts to the viewport.
- [ ] Each campaign preview displays the eight defined information elements.
- [ ] Financial values and progress reflect authoritative campaign data.
- [ ] Campaign cards provide access to their details screens.

### Collection Behavior

- [ ] The result count reflects the current criteria.
- [ ] Additional results load through infinite scrolling.
- [ ] Previously loaded results remain visible during additional loading.
- [ ] Duplicate results are not appended.
- [ ] The end of the collection is handled explicitly.
- [ ] Additional loading failures preserve existing results and provide retry.

### States and Recovery

- [ ] Initial loading is distinct from an empty result.
- [ ] No public campaigns has a dedicated empty state.
- [ ] No search results and no filtered results are distinguishable.
- [ ] Combined criteria produce an understandable no-result state.
- [ ] Retrieval failures preserve previously loaded results where possible.
- [ ] Stale results are identified as potentially outdated.
- [ ] Unavailable campaigns use the appropriate recovery experience.

### Navigation and Persistence

- [ ] Opening a campaign navigates to its details screen.
- [ ] Returning restores the search query.
- [ ] Returning restores selected statuses.
- [ ] Returning restores sorting.
- [ ] Returning restores the loaded result position.
- [ ] Returning restores scroll position.

### Quality

- [ ] French and English are supported.
- [ ] All visible interface text uses localization.
- [ ] Keyboard and screen-reader navigation are supported.
- [ ] Public campaign information respects privacy requirements.
- [ ] Responsive behavior is usable across supported Web viewport sizes.

## 18. Boundaries

The Campaign Listing screen does not:

- Require authentication.
- Process donations.
- Manage donor accounts.
- Create, edit, approve, or publish campaigns.
- Determine campaign eligibility.
- Calculate authoritative fundraising totals.
- Determine campaign status.
- Expose private beneficiary information.
- Provide campaign category filtering.
- Provide autocomplete or search suggestions.
- Provide sorting by fundraising progress.
- Replace the Campaign Details screen.
- Replace the dedicated native mobile campaign browsing experience.

Campaign data, publication status, financial values, and permissions remain controlled by the application and its authoritative backend services.
