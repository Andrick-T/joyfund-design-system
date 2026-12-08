Campaign Listing
Screen ID: JF-PUB-002
Area: Public Experience
Platform: Web
Authentication: Not required
Target User: Public visitor
Status: Confirmed requirement
Version: 2.0.0
Last Updated: December 2026
Related Screens: JF-PUB-001, JF-PUB-003
Related Patterns: Campaign Browsing, Search and Filtering
Related Components: Campaign Display, Progress Indicators, Status Indicators, Search Input, Selection Controls, Pagination

1. Purpose
   The Campaign Listing screen allows visitors to discover, search, filter, and browse publicly discoverable JoyFund campaigns without creating an account or signing in.

Its primary purpose is to make relevant campaigns easy to find while presenting enough trustworthy information for visitors to understand each campaign and decide whether to explore it.

The screen supports:

- Browsing public campaigns.
- Searching by campaign title and keywords.
- Filtering by one campaign status at a time.
- Combining search, status filtering, and sorting.
- Navigating a paginated result set.
- Opening campaign details.
- Returning from campaign details without losing the listing context.
  The experience must prioritize discoverability, clarity, dignity, and trust. It must not introduce promotional or interactive elements that do not support campaign discovery.

2. Entry Points and Navigation
   Visitors may access Campaign Listing through:

- The public Home screen (JF-PUB-001).
- Public navigation.
- Relevant campaign discovery entry points.
- A direct listing URL.
  The screen is public and must not require authentication.

Selecting a campaign opens Campaign Details (JF-PUB-003). The listing must preserve the visitor's discovery context when they return.

Campaign Unavailable is a contextual UI state associated with campaign access. It is not an independent page or navigation destination. 3. Screen Structure
The screen follows this hierarchy:

1. Public application header.
2. Page title and concise introductory context.
3. Campaign search input.
4. Visible campaign status chips.
5. Sorting control.
6. Clear filters action when applicable.
7. Result count.
8. Responsive campaign card grid.
9. Pagination controls.
10. Public application footer.
    Search and filter controls must be directly visible on the page. They must not be hidden behind a drawer, modal, or expandable filter panel.

The page must keep campaign discovery as its primary focus. Controls should be easy to locate without competing visually with campaign content.
3.1 Public Header
Use the public Web header defined by the shared header component guidelines.

The header provides access to the approved public navigation and language selection. It must not expose authenticated workspace controls to unauthenticated visitors.
3.2 Page Introduction
The introduction contains:

- A clear page title.
- A short explanation of the campaign discovery experience, where useful.
  Keep the introduction concise so that search controls and campaign results remain easy to reach.

All interface text must use JoyFund's localization system.
3.3 Discovery Controls
The discovery region contains:

- A campaign search input.
- A single-select group of campaign status chips.
- A sorting control.
- A Clear filters action when the current criteria differ from the default state.
  All controls remain visible in the page layout. On desktop, they may share a horizontal toolbar when sufficient space is available. At narrower widths, they may wrap or stack while retaining a clear visual hierarchy.

The status chips must be visible without opening another interface. They must have distinct selected, unselected, hover, focus, and disabled states where applicable. Selection must be communicated programmatically as well as visually.
3.4 Result Context
Display the number of campaigns matching the current search and status criteria.

The result count must not be confused with the number of campaigns displayed on the current page. When useful, the interface may additionally communicate the current page range, for example, “Showing 1–12 of 38 campaigns.”

Do not display a misleading total while the result set is loading, incomplete, or unavailable. 4. Campaign Search
4.1 Search Scope
Search supports:

- Campaign title.
- Campaign keywords associated with the campaign.
  Campaign category filtering is not part of this screen's initial scope.

Search matching must support:

- Partial text matching.
- Case-insensitive matching.
- Accent-insensitive matching.
  Search must operate on the campaign content available under JoyFund's localization and content fallback rules. It must not silently substitute unrelated or unapproved translations.
  4.2 Search Interaction
  Search behavior adapts to the Web viewport:

Desktop layouts:

- Results update dynamically as the visitor types.
- Use a short debounce (approximately 300 ms) to avoid unnecessary repeated requests.
- Keep the input responsive while results are retrieved.
- Do not replace newer results with a response for an older query.
  Mobile-width Web layouts:
- The visitor enters a query and explicitly submits it using the search action or keyboard submission.
- The submission action must be visible, understandable, and accessible.
- Editing the query before submission must not unexpectedly alter the currently applied result set.
  The search input must have an accessible label and a localized placeholder that identifies its scope.
  4.3 Search Suggestions
  Autocomplete, predictive suggestions, and search suggestion panels are not part of the initial scope.

The search experience remains focused on entering a query and reviewing matching campaigns. 5. Campaign Status Filtering
5.1 Available Statuses
Visitors can filter by the following six campaign statuses:

- Upcoming.
- Active.
- Completed.
- Paused.
- Closed.
- Unavailable.
  The All chip is an additional filter control state that removes the status restriction; it is not a campaign status.

Status labels must reflect the authoritative campaign status supplied by the application. The interface must not infer campaign status from fundraising progress, dates, or presentation values.
5.2 Default Selection
The default status selection is Active.

The default listing therefore displays active campaigns, ordered from newest to oldest.
5.3 Selection Model
Status filtering uses single selection:

- Only one status can be selected at a time.
- Selecting a status replaces the previously selected status.
- Selecting All removes the status restriction.
- The selected chip must be clearly identifiable.
- Search and sorting remain independent of status selection.
  Multiple status selection is not supported.
  5.4 Applying and Clearing Status Filters
  Selecting a status applies the filter and refreshes the result set.

The visitor can return to the unfiltered status view by selecting All.

The Clear filters action resets the search query and status selection to their default values. Sorting also returns to its default value when the action is presented as a full discovery reset. The reset behavior must be consistent and clearly communicated.

Changing a status must preserve the search query and sorting preference. 6. Sorting
6.1 Default Sorting
The default sorting option is Newest first.

Within the default active campaign listing, campaigns are ordered from newest to oldest using the authoritative campaign publication or creation date, according to the campaign data contract.
6.2 Available Options
Visitors can choose between:

- Newest first.
- Oldest first.
  Sorting by fundraising progress, popularity, number of donors, or relevance is not part of the initial scope.
  6.3 Sorting Behavior
  Sorting applies to the result set after search and status filtering.

Changing sorting must preserve the active search query and selected status.

The selected sorting option must remain visible and understandable. 7. Campaign Presentation
7.1 Responsive Grid
Campaigns are presented in a responsive grid with the following target column counts:
Web viewport Columns
Desktop 3
Tablet 2
Mobile-width Web 1

The grid must adapt at the breakpoints defined by the responsive foundations. Do not hardcode a fixed width that causes overflow or unreadably narrow cards.

The number of campaigns per page remains 12 across viewport sizes. The number of columns changes the number of rows, not the page size.

Cards in the same row should maintain a coherent alignment while allowing translated titles and descriptions to expand naturally.
7.2 Campaign Card Content
Each standard Campaign Listing card presents:

1. Approved primary campaign image.
2. Campaign status.
3. Campaign title.
4. Short campaign description.
5. Responsible organization or institution name, when available and approved for public display.
6. Amount raised.
7. Fundraising target.
8. Fundraising progress indicator.
9. Campaign end date, only when a relevant and valid end date exists.
10. A clear View campaign navigation affordance.
    The number of donors must not be displayed on Campaign Listing cards.

The content hierarchy prioritizes campaign identity and purpose, followed by fundraising information and the navigation action.

Descriptions should be concise and limited to approximately three lines in the standard card presentation. Truncation must not change the underlying campaign content and must not hide information required for an accessible name.

Do not display private beneficiary information or internal campaign identifiers.
7.3 Card Interaction
The card provides a clear and accessible route to Campaign Details.

The card may function as a single primary navigation link, provided its implementation follows the shared Campaign Card interaction guidance. Do not nest independent interactive controls inside the same clickable card.

The title and primary navigation affordance must be accessible through keyboard and screen-reader interaction. Provide visible focus and appropriate hover feedback.

The card must not imply that selecting it starts a donation. Donation entry belongs to Campaign Details.
7.4 Campaign Images
Campaign imagery must:

- Use an approved campaign image source.
- Preserve the intended image proportions.
- Avoid distortion.
- Provide meaningful alternative text when informative.
- Use an appropriate fallback when an image is unavailable.
- Respect JoyFund's principles of dignity, privacy, and truthful representation.
  7.5 Campaign Status Presentation
  Status must be presented as a text label with an appropriate visual status treatment.

Color may reinforce status meaning but must never be the only way to identify it. Status styling must use the shared Status Indicator component and semantic tokens.
7.6 Fundraising Information
Display the amount raised and the fundraising target together, with clear labels and the campaign currency.

Example:

1,250,000 XAF raised of 2,000,000 XAF

A progress bar accompanies the financial values. The bar is a visual representation of supplied authoritative values; it does not calculate or determine campaign fundraising totals.

Rules:

- Format monetary values according to the active locale and campaign currency.
- Distinguish unavailable data from a valid zero value.
- If the fundraising target is missing, invalid, or zero, do not display a calculated percentage or misleading determinate progress bar.
- If the amount raised exceeds the target, preserve the actual raised amount in text and cap the visual bar at 100%.
- Do not imply that a campaign is fully funded unless authoritative data supports that conclusion.
- Do not fabricate a remaining amount or completion percentage.
- Provide textual financial values so the progress remains understandable without the visual bar.
  The number of donors is not part of the card's information hierarchy.
  7.7 Campaign End Date
  Display the end date only when a valid campaign end date exists and is relevant to the campaign's current state.

Do not infer an end date from campaign status or use an invented fallback. Format dates according to the active locale. 8. Pagination and Result Navigation
8.1 Pagination Model
Campaign Listing uses classic pagination. Infinite scrolling and automatic progressive loading are not used on this screen.

The page size is fixed at 12 campaigns per page. Visitors cannot change the page size.

The same page size applies across desktop, tablet, and mobile-width Web layouts.
8.2 Pagination Controls
The pagination component provides:

- Previous.
- Page numbers when the available page count makes them useful.
- Ellipses when intermediate page numbers are omitted.
- Next.
- A clear indication of the current page.
  On narrower screens, use a compact arrangement showing Previous, the current page and total page count, and Next. Avoid horizontal overflow.

Behavior:

- Previous is disabled on the first page.
- Next is disabled on the last page.
- The current page is programmatically identified.
- Selecting a page retrieves that page's result set.
- The interface must not append results from one page to another.
- Duplicate campaigns must not appear within a page due to repeated requests.
- If the result count changes and the current page becomes invalid, return to a valid page and communicate the updated result context.
  8.3 Result Count and Page Range
  The result count reflects the complete set matching the current query and status.

When useful, show the range displayed on the current page, such as Showing 13–24 of 38 campaigns.

Do not present the 12-item page size as the total number of matching campaigns.
8.4 Pagination Loading and Failure
When a visitor navigates to another page:

- Preserve the page structure and discovery controls.
- Provide restrained loading feedback.
- Avoid unnecessary layout shifts.
- Do not present an empty state before the request completes.
- If the request fails, communicate the error and provide a retry action.
- Preserve the current query, status, and sorting.
- Do not discard the previous page context unnecessarily.

9. URL State and Navigation Persistence
   9.1 Canonical Query Parameters
   The listing's shareable discovery state is represented in the URL using these query parameters:
   Parameter Purpose Supported values
   q Search query Encoded text
   status Selected status One supported status value
   sort Sorting order newest, oldest
   page Current page Positive integer

Default values may be omitted from the URL:

- Default status: active.
- Default sort: newest.
- Default page: 1.
  When All is selected, omit the status parameter to represent no status restriction.

Example:

/campaigns?q=maternal&status=completed&sort=oldest&page=2

The URL must not contain personal or sensitive information.
9.2 State Synchronization
The application must:

- Initialize the listing from valid URL parameters.
- Keep the URL synchronized with applied search, status, sorting, and page state.
- Restore state when a visitor reloads or directly opens a URL.
- Support browser Back and Forward navigation.
- Ignore or safely normalize invalid parameter values.
- Avoid producing duplicate or contradictory query parameters.
  Changing the search query, status, or sorting resets the page to page 1.

Navigating to another page preserves the other criteria.
9.3 Return from Campaign Details
When a visitor opens Campaign Details and returns to Campaign Listing, restore:

- Search query.
- Selected status.
- Sorting preference.
- Current page.
- Scroll position.
  Use URL state for the shareable criteria and appropriate navigation or browser history state for the scroll position.

Restoration must not cause duplicate requests, unexpected reordering, or a loss of the visitor's place in the listing.

If campaign data has changed, the listing may refresh while preserving valid criteria. If the previous page is no longer valid, move to a valid page and present accurate results. 10. Empty and No-Result States
The screen must distinguish between the following conditions.
10.1 No Public Campaigns Available
When no campaigns are available for public discovery:

- Display a dedicated empty state.
- Explain that there are currently no campaigns to browse.
- Do not present the condition as a failed search or filter operation.
  10.2 No Search Results
  When a query returns no matching campaigns:
- Explain that no campaigns match the search.
- Preserve the submitted query.
- Provide a clear way to edit or clear the query.
- Preserve the selected status and sorting.
  10.3 No Results for Selected Status
  When the selected status has no matching campaigns:
- Explain that no campaigns match the selected status.
- Preserve the selected chip.
- Allow the visitor to select another status or All.
  10.4 No Results for Combined Criteria
  When the combination of search and status produces no results:
- Explain that no campaigns match the current criteria.
- Preserve the query and selected status.
- Provide the Clear filters action.
  Messages must be specific enough to explain the condition and help visitors recover.

11. Loading, Errors, and Data Integrity
    11.1 Initial Loading
    While the initial result set is being retrieved:

- Display a restrained loading state.
- Do not show an empty state before retrieval completes.
- Use campaign-card placeholders where appropriate.
- Avoid unnecessary layout shifts.
- Keep the discovery controls stable and usable.
  11.2 Search or Filter Update
  When applied criteria change:
- Communicate that results are updating.
- Avoid showing results from an earlier query as if they matched the new criteria.
- Prevent stale responses from overwriting newer results.
- Keep the current criteria visible.
  11.3 Retrieval Failure
  If campaign retrieval fails:
- Preserve the user's query, status, sorting, and page context.
- If previously retrieved results remain visible, identify them as potentially outdated when that distinction matters.
- Do not present cached results as freshly retrieved information.
- Provide a retry action.
- If no usable results are available, display an appropriate error state.
  11.4 Partial or Missing Data
  When some campaign information is unavailable:
- Display only information that can be represented reliably.
- Do not fabricate missing values.
- Distinguish unavailable information from a valid zero.
- Use component-level fallbacks where appropriate.
- Do not calculate progress when the required target data is missing or invalid.
  11.5 Campaign Unavailability
  Campaign Unavailable is a contextual UI state, not a standalone screen or route in the screen inventory.

If a visitor attempts to open a campaign that is no longer publicly accessible or whose details cannot be retrieved, display the appropriate contextual unavailable state within the campaign access experience.

The state must not imply that campaign details remain available. Provide a safe route back to Campaign Listing or another relevant public destination.

The Unavailable campaign status remains available as a listing filter only where the authoritative public campaign data makes such records discoverable. Its presence as a filter does not grant access to private or unpublished campaign information. 12. Responsive Behavior
12.1 Desktop
The desktop layout must:

- Use the available content width effectively.
- Display three campaign columns at desktop widths.
- Keep search, status chips, and sorting visible in a coherent discovery region.
- Allow controls to share a row when space permits.
- Maintain consistent card alignment and spacing.
- Preserve readable descriptions and financial values.
- Display the full pagination pattern when useful.
  12.2 Tablet
  The tablet layout must:
- Display two campaign columns.
- Allow discovery controls to wrap or reorganize.
- Keep status chips directly visible.
- Preserve readable card content and financial values.
- Use pagination controls that fit the available width.
  12.3 Mobile-Width Web
  The mobile-width Web layout must:
- Display one campaign column.
- Keep search, status chips, and sorting accessible without a filter drawer.
- Allow status chips to wrap across lines.
- Require explicit search submission.
- Use compact pagination.
- Preserve readable campaign titles, descriptions, and financial values.
- Avoid horizontal overflow.
- Maintain usable touch targets.
  This remains a responsive Web experience. It is not a substitute for the dedicated native mobile campaign discovery experience.

13. Localization and Content
    Campaign Listing supports French and English from launch.

All interface content must use JoyFund's localization system, including:

- Page title and introductory text.
- Search labels, placeholders, and submission action.
- Status chip labels.
- Sorting options.
- Result counts and page ranges.
- Pagination controls.
- Clear and reset actions.
- Empty-state messages.
- Loading and error messages.
- Retry actions.
- Accessibility labels and announcements.
  Campaign titles and descriptions must use available localized campaign content according to the approved fallback strategy.

The interface must not silently present unrelated or invalid translations.

Dates, amounts, currencies, numbers, and pagination labels must use the active locale's formatting conventions.

Text must expand naturally across languages without breaking the layout. No user-facing interface text may be hardcoded directly into presentation components. 14. Accessibility
Campaign Listing must comply with JoyFund's accessibility foundations.

Requirements include:

- Semantic page headings and landmarks.
- A descriptive label for the search input.
- A properly labelled single-select status group.
- Programmatically exposed selected state for status chips.
- Keyboard-accessible search, chips, sorting, cards, and pagination.
- Visible focus indicators.
- Accessible names for campaign navigation actions.
- Meaningful alternative text for informative images.
- Appropriate progress semantics and textual fundraising values.
- Status communication that does not rely on color alone.
- Sufficient text and component contrast.
- Screen-reader announcements for meaningful result and page changes.
- Accessible loading, empty, and error states.
- Support for text resizing and dynamic content expansion.
- A predictable focus strategy after pagination changes.
  Do not move focus unexpectedly when search results update. Pagination navigation should make the new result context discoverable without forcing unnecessary focus changes.

15. Privacy and Trust
    Campaign Listing is a public experience. Only information approved for public campaign presentation may be displayed.

The screen must:

- Avoid exposing internal campaign identifiers.
- Avoid displaying confidential beneficiary information.
- Use only approved public campaign imagery and descriptions.
- Present fundraising values and progress from authoritative application data.
- Display campaign statuses accurately.
- Avoid misleading urgency indicators or unsupported claims.
- Distinguish unavailable information from zero or negative values.
- Never expose private operational information through cards, metadata, URLs, or accessibility descriptions.
  Public campaign visibility and the information shown must follow the application's publication and access rules.

16. Analytics and Product Measurement
    The screen may emit product analytics events for:

- Campaign listing viewed.
- Search submitted.
- Status filter changed.
- Sorting preference changed.
- Pagination page changed.
- Campaign card opened.
- Empty or no-result state displayed.
- Campaign retrieval error encountered.
  Analytics must follow JoyFund's privacy and data collection policies.

Do not collect or expose sensitive personal information through search queries or interaction events. Analytics must not delay primary interactions or affect result correctness. 17. Functional Acceptance Criteria
Access and Discovery

- [ ] Visitors can access Campaign Listing without authentication.
- [ ] The default listing displays active campaigns.
- [ ] Active campaigns are ordered from newest to oldest by default.
- [ ] All six campaign statuses are available through the status filter.
- [ ] All removes the status restriction and is not treated as a campaign status.
      Search
- [ ] Visitors can search by campaign title and keywords.
- [ ] Search supports partial matching.
- [ ] Search is case-insensitive and accent-insensitive.
- [ ] Desktop search updates dynamically with a short debounce.
- [ ] Mobile-width Web search requires explicit submission.
- [ ] Search suggestions and autocomplete are not displayed.
      Filtering and Sorting
- [ ] Status chips are directly visible on the page.
- [ ] Only one status can be selected at a time.
- [ ] Selecting a status replaces the previous selection.
- [ ] All removes the status restriction.
- [ ] Search, status, and sorting work together.
- [ ] Changing one criterion preserves the other active criteria.
- [ ] Clear filters restores the documented default discovery state.
- [ ] Newest-first and oldest-first sorting are available.
- [ ] Sorting preserves search and status criteria.
      Campaign Presentation
- [ ] Campaigns appear in a responsive grid with 3 desktop, 2 tablet, and 1 mobile-width Web column.
- [ ] Exactly 12 campaigns are requested per page, subject to the number of remaining results.
- [ ] Each card displays the approved image, status, title, concise description, organization when available, fundraising values, progress, relevant end date, and campaign navigation affordance.
- [ ] The number of donors is not displayed.
- [ ] Financial values and progress reflect authoritative campaign data.
- [ ] Missing or invalid fundraising targets do not produce misleading percentages.
- [ ] Progress visuals are capped at 100% when the raised amount exceeds the target, while the actual amount remains visible.
- [ ] Campaign cards provide access to Campaign Details.
      Pagination
- [ ] Classic pagination is used; infinite scrolling is not used.
- [ ] Page size is fixed at 12 and cannot be changed by visitors.
- [ ] Previous, current page, page numbers where useful, and Next are available.
- [ ] Previous is disabled on the first page and Next on the last page.
- [ ] Mobile-width Web uses compact pagination without horizontal overflow.
- [ ] Pagination preserves search, status, and sorting.
- [ ] Changing search, status, or sorting resets the page to page 1.
- [ ] Invalid page values are handled safely.
- [ ] Pagination failures preserve criteria and provide retry.
      URL State and Navigation
- [ ] Search, status, sort, and page state are represented by URL query parameters.
- [ ] Default values may be omitted from the URL.
- [ ] Direct links and page reloads restore valid criteria.
- [ ] Browser Back and Forward navigation restore listing state.
- [ ] Returning from Campaign Details restores criteria and scroll position.
- [ ] State restoration does not create duplicate requests or unexpected result ordering.
      States and Recovery
- [ ] Initial loading is distinct from an empty result.
- [ ] No public campaigns has a dedicated empty state.
- [ ] No search results, no status results, and no combined results are distinguishable.
- [ ] Retrieval failures preserve criteria and provide retry.
- [ ] Previously loaded stale data is not presented as freshly retrieved.
- [ ] Campaign Unavailable is handled as a contextual UI state, not an independent page.
      Quality
- [ ] French and English are supported.
- [ ] All visible interface text uses localization.
- [ ] Keyboard and screen-reader navigation are supported.
- [ ] Public campaign information respects privacy and dignity requirements.
- [ ] Responsive behavior is usable across supported Web viewport sizes.

18. Boundaries
    Campaign Listing does not:

- Require authentication.
- Process donations.
- Manage donor accounts.
- Create, edit, approve, or publish campaigns.
- Determine campaign eligibility or status.
- Calculate authoritative fundraising totals.
- Expose private beneficiary information.
- Provide campaign category filtering.
- Provide autocomplete or search suggestions.
- Provide sorting by fundraising progress, popularity, donor count, or relevance.
- Display donor counts on campaign cards.
- Use infinite scrolling.
- Allow visitors to change the page size.
- Provide donation actions directly on campaign cards.
- Replace Campaign Details.
- Replace the dedicated native mobile campaign discovery experience.
  Campaign data, publication status, financial values, and permissions remain controlled by the application and its authoritative backend services.
