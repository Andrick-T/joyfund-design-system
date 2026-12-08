# Campaign Discovery — Mobile

**Screen ID:** `JF-MOB-002`  
**Platform:** Native Mobile (iOS and Android)  
**User Access:** Public / Guest, Authenticated Donor  
**Priority:** V1  
**Status:** Approved Specification

---

## 1. Purpose

The Campaign Discovery screen allows visitors and authenticated donors to explore fundraising campaigns available on JoyFund.

Its primary objectives are to:

- Present available campaigns in an accessible and readable format.
- Help users find campaigns through keyword search.
- Allow users to filter campaigns by status and other supported criteria.
- Allow users to sort campaign results.
- Provide direct access to campaign details.
- Enable campaign discovery without requiring authentication.

This screen is the primary landing destination for unauthenticated users.

For authenticated donors, campaign discovery is accessible through the `Explore` destination in the mobile application navigation.

## 2. Entry Points

Users can access Campaign Discovery through:

- The public application landing experience.
- The `Explore` destination in the authenticated donor bottom navigation.
- Back navigation from Campaign Details (`JF-MOB-003`).
- Navigation from other public application screens.

When users return from Campaign Details, the application must restore their previous discovery context.

## 3. Screen Structure

The screen uses a vertically scrollable layout with the following hierarchy:

1. Public Application Header
2. Screen Title and Introduction
3. Search Field
4. Campaign Status Filters
5. Additional Filters and Sorting Controls
6. Campaign Results
7. Load More Action

The layout must prioritize campaign discovery and avoid unnecessary visual complexity.

### 3.1 Public Application Header

The header contains:

- JoyFund brand identity.
- Language selection.
- Sign In action.

Requirements:

- The language selector must provide access to the supported application languages: English and French.
- The selected language must remain consistent across application sessions.
- Sign In must navigate to the authentication experience.
- Campaign discovery must remain accessible without authentication.

For authenticated donors, the screen must remain consistent with the authenticated application shell and its navigation rules.

## 4. Screen Title and Introduction

Display a clear screen title and a short introductory text explaining that users can explore fundraising campaigns.

The title and introduction must:

- Be visually distinct from campaign content.
- Remain concise.
- Adapt to the selected application language.
- Avoid occupying excessive vertical space.

## 5. Search

### 5.1 Search Field

Provide a visible search field near the top of the screen.

The search must support:

- Campaign title.
- Relevant campaign keywords.

Requirements:

- The search field must remain accessible while users explore results.
- Users must be able to clear the current query.
- Search must work together with active filters and sorting.
- Updating the search query must refresh the displayed results without navigating away from Campaign Discovery.
- Search results must reflect the actual campaign data available to the application.

The interface must not invent matching campaigns or display fabricated results.

### 5.2 Search Interaction

When a user enters a search query:

1. The application applies the query to the available campaign results.
2. The displayed results are updated.
3. Existing filter and sorting selections remain active.
4. The user remains on Campaign Discovery.

Clearing the query restores the results corresponding to the remaining active criteria.

## 6. Campaign Status Filters

### 6.1 Filter Presentation

Display campaign status filters as horizontally arranged selectable chips.

The default selection is:

`All`

Only one status filter can be selected at a time.

The available status values must correspond to the campaign statuses supported by the application.

### 6.2 Filter Behavior

When a user selects a status:

- The selected chip receives a clear active visual treatment.
- Campaign results are updated.
- The search query remains active.
- Other supported filter criteria remain active.
- The user remains on the current screen.

Selecting `All` removes the status-specific restriction without clearing other active criteria.

Status labels must be readable and must not rely exclusively on color.

## 7. Additional Filters

### 7.1 Filter Access

Provide a `Filters` control near the campaign status chips.

Selecting it opens a native bottom sheet.

The bottom sheet must contain only additional filtering criteria supported by the application.

No new campaign attributes or filtering rules may be introduced solely for presentation purposes.

### 7.2 Filter Interaction

The bottom sheet must:

- Clearly identify the available criteria.
- Display the currently selected filter values.
- Provide an action to apply the selected filters.
- Provide a way to clear additional filter selections.
- Allow users to dismiss the sheet without unintentionally applying changes.

Applying filters updates the campaign results while preserving the search query, status selection and sorting selection.

Active additional filters must be visually identifiable from the discovery screen.

## 8. Sorting

### 8.1 Sorting Control

Provide a `Sort by` control near the filtering controls.

Selecting it opens a native selection sheet.

Only sorting options supported by the application may be displayed.

### 8.2 Sorting Behavior

Requirements:

- The currently selected sorting option must be identifiable.
- Selecting another option updates the displayed campaign order.
- Sorting must work together with the search query and active filters.
- The user remains on Campaign Discovery.
- The sorting selection must be preserved when navigating to Campaign Details and returning.

The interface must not introduce unsupported sorting criteria or imply ranking rules that do not exist in the application.

## 9. Campaign Results

### 9.1 Presentation

Campaigns must be displayed in a single-column vertical list.

Each campaign item must present, when available:

- Campaign image.
- Campaign title.
- Campaign status.
- Amount collected.
- Fundraising target.
- Currency.
- Financial progress indicator.

The item must provide a clear interactive area for opening Campaign Details.

### 9.2 Campaign Item Behavior

Selecting a campaign opens:

`JF-MOB-003 — Campaign Details`

Requirements:

- The selected campaign must be the one whose information is displayed.
- The application must preserve the discovery context.
- The campaign item must provide sufficient visual feedback to communicate that it is interactive.

### 9.3 Financial Information

Financial progress must use the values supplied by the application.

Requirements:

- Display the correct currency.
- Format financial values consistently.
- Ensure that the visual progress indicator corresponds to the available financial data.
- Do not invent missing amounts or fundraising targets.

When financial information is unavailable, omit the unavailable values rather than displaying fabricated figures.

### 9.4 Campaign Images

When a campaign image is available, display it using an appropriate mobile image treatment.

Requirements:

- Preserve visual quality.
- Use consistent image proportions across campaign items.
- Avoid distortion.
- Provide an appropriate fallback when no image is available.

Missing images must not prevent users from accessing campaign details.

## 10. Pagination and Load More

Campaign results must use progressive loading through a `Load more` action rather than automatic infinite scrolling.

### 10.1 Behavior

When additional results are available, display a `Load more` action after the currently loaded campaign items.

Selecting it requests the next set of results.

Requirements:

- Existing results must remain visible while additional results are retrieved.
- The application must prevent duplicate campaign items.
- The action must provide appropriate loading feedback.
- The action must disappear when no additional results are available.
- The application must preserve the current search, filter and sorting criteria when requesting additional results.

### 10.2 Loading Feedback

While additional results are loading:

- Prevent duplicate requests caused by repeated taps.
- Provide a visible loading indication.
- Preserve the existing campaign list.

If loading fails, display an appropriate error message and allow the user to retry.

## 11. Screen States

### 11.1 Initial Loading

Display an appropriate loading presentation while the initial campaign results are retrieved.

The interface must not display fabricated campaign items.

### 11.2 Results Available

Display the matching campaigns using the defined vertical list presentation.

Show `Load more` only when additional results are available.

### 11.3 No Matching Results

When the current search and filtering criteria return no campaigns:

- Display a clear empty-state message.
- Explain that no campaigns match the current criteria.
- Provide a way to clear the search query and active filters.
- Keep the user on Campaign Discovery.

The empty state must not be confused with an absence of published campaigns.

### 11.4 No Published Campaigns

When no campaigns are available for discovery:

- Display an appropriate empty-state presentation.
- Explain that no campaigns are currently available.
- Do not display fabricated campaign items.
- Keep navigation to other public application destinations available.

### 11.5 Loading Error

When campaign results cannot be retrieved:

- Display a clear error message.
- Preserve the current search, filter and sorting selections.
- Provide a retry action.
- Avoid presenting incomplete or misleading results as successful results.

### 11.6 Additional Results Error

When loading additional results fails:

- Preserve the campaigns already displayed.
- Display an error indication near the `Load more` area.
- Allow users to retry loading additional results.

## 12. Navigation and State Preservation

### 12.1 Campaign Details Navigation

When a user opens Campaign Details, the application must retain the current discovery state.

The preserved state includes:

- Search query.
- Selected campaign status.
- Additional active filters.
- Sorting selection.
- Previously loaded campaign results.
- Current scroll position.

When the user returns, Campaign Discovery must restore the previous context rather than unnecessarily restarting the discovery experience.

### 12.2 Authentication Navigation

Unauthenticated users can access Sign In from the public header.

Authentication must not be required to:

- Open Campaign Discovery.
- Search campaigns.
- Apply filters.
- Sort results.
- Open Campaign Details.

Users must be able to explore campaigns before deciding whether to authenticate.

## 13. Responsive and Native Interaction Requirements

The screen targets native iOS and Android applications.

Requirements:

- Respect platform safe areas.
- Support vertical scrolling.
- Use touch-friendly interactive areas.
- Keep search and filtering controls easy to access.
- Use native bottom sheets for additional filters and sorting.
- Maintain readable typography and sufficient contrast.
- Avoid horizontal overflow.
- Provide clear interaction feedback.
- Support different screen dimensions.
- Preserve discovery state during navigation.

The screen must use shared JoyFund design tokens while respecting native platform interaction conventions.

## 14. Accessibility

The screen must:

- Provide accessible labels for search and filtering controls.
- Expose selected filter and sorting states to assistive technologies.
- Provide readable campaign status labels.
- Ensure financial progress is understandable without relying exclusively on visual indicators.
- Maintain sufficient contrast.
- Support dynamic text sizing where applicable.
- Provide meaningful alternative descriptions for informative campaign images.
- Ensure that all interactive elements have appropriate accessibility labels and touch targets.

## 15. Functional Boundaries

Campaign Discovery is responsible for campaign exploration, search, filtering, sorting and navigation to campaign details.

It does not:

- Process donations.
- Collect payment information.
- Manage recurring contributions.
- Modify campaign information.
- Create or administer campaigns.
- Determine campaign eligibility independently.
- Expose restricted beneficiary information.

Campaign details and donation eligibility are handled by:

`JF-MOB-003 — Campaign Details`

Donation processing belongs to:

`JF-DON-001 — Guest Donation Workflow`

Campaign creation and administration belong to the System Admin experience.

## 16. Related Specifications

| Reference    | Document / Screen        |
| ------------ | ------------------------ |
| `JF-MOB-001` | Mobile Application Shell |
| `JF-MOB-003` | Campaign Details         |
| `JF-DON-001` | Guest Donation Workflow  |
| `JF-PUB-002` | Web Campaign Listing     |
| `JF-PUB-003` | Web Campaign Details     |

---

**End of Specification**
