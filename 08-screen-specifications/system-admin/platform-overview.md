# JF-SAD-001 — Platform Overview

> **Document path:** `08-screen-specifications/system-admin/platform-overview.md`  
> **Product:** JoyFund  
> **Area:** System Administration  
> **Experience ID:** JF-SAD-001  
> **Classification:** PAGE  
> **Platform:** Web  
> **Primary user:** System Administrator  
> **Release:** V1  
> **Specification status:** Draft for validation

---

## 1. Purpose

The Platform Overview is the main operational entry point for the JoyFund System Administrator.

It provides a consolidated view of the platform's current activity, highlights information requiring administrative attention, and gives the administrator direct access to the most important platform operations.

This screen must function as an operational control center rather than a passive analytics dashboard.

The administrator should be able to:

- Understand the overall state of the platform at a glance.
- Monitor donation activity and campaign performance.
- Identify campaigns that require attention.
- Access campaign creation without navigating through several administrative sections.
- Review existing campaigns and initiate relevant management actions.
- Navigate to other administrative capabilities.

The page must prioritize actionable information over decorative statistics.

## 2. V1 Scope

### 2.1 Included

The V1 Platform Overview includes:

1. Platform-level summary indicators.
2. Donation activity overview.
3. Campaign overview and management entry points.
4. Campaign creation shortcut.
5. Access to campaign editing and management actions.
6. Recent platform activity, where reliable activity data is available.
7. Conditional attention-required information.
8. Quick administrative actions.
9. Navigation to other System Administrator sections.
10. Loading, empty, error, and access-denied states.

### 2.2 Excluded

The following capabilities are not part of this screen's V1 scope:

- Frontline user management.
- Beneficiary management.
- Hospital or partner administration.
- Detailed financial reconciliation.
- Payment-provider configuration.
- Detailed audit investigations.
- Advanced platform configuration.
- Dedicated reporting and export interfaces.
- Mobile-native administrative experience.

These capabilities may be addressed in other experiences or future releases.

## 3. User and Access

### 3.1 Primary user

**System Administrator**

The System Administrator has platform-level responsibilities and needs visibility across campaigns and donation activity.

### 3.2 Access requirements

- Authentication is required.
- Access must be restricted to authorized System Administrator accounts.
- Authorization must be enforced by the backend, not only by frontend route protection.
- The interface must not expose administrative information to Donor accounts.
- Available actions must reflect the administrator's effective permissions.

### 3.3 Access behavior

| Situation                             | Expected behavior                                               |
| ------------------------------------- | --------------------------------------------------------------- |
| Authorized administrator              | Display the Platform Overview                                   |
| Unauthenticated user                  | Redirect to the authentication flow                             |
| Authenticated non-administrator       | Deny access and redirect to an authorized destination           |
| Session expired                       | Require authentication again                                    |
| Insufficient permission for an action | Hide or disable the action according to the authorization model |

## 4. Information Architecture

The page should follow a clear hierarchy, moving from platform status to operational work.

### 4.1 Main page structure

1. Page heading and primary action.
2. Platform summary indicators.
3. Donation activity overview.
4. Campaign management section.
5. Recent platform activity.
6. Attention Required section.
7. Secondary administrative shortcuts, where appropriate.

The layout must not give every section equal visual importance. Campaign operations and the platform's current state are the primary concerns.

### 4.2 Page heading

**Title:** Platform Overview

**Supporting text:** A consolidated view of JoyFund activity, campaigns, and administrative priorities.

**Primary action:** Create Campaign

The Create Campaign action must be prominent and immediately accessible to administrators authorized to create campaigns.

A secondary action may provide access to the full campaign management view.

## 5. Platform Summary Indicators

### 5.1 Purpose

The summary area provides a quick understanding of platform activity.

Indicators must be based on reliable backend data and must use clearly defined calculation rules.

### 5.2 Proposed indicators

| Indicator           | Description                                                         | Calculation / rule                                                                     |
| ------------------- | ------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| Total Donations     | Total confirmed donation value during the selected reporting period | Sum of successful, confirmed donations within the period                               |
| Number of Donations | Number of successful donations during the selected reporting period | Count of successful, confirmed donation transactions                                   |
| Active Campaigns    | Number of campaigns currently active on the platform                | Count based on the canonical campaign status and applicable dates                      |
| Total Campaigns     | Total number of campaigns registered on the platform                | Count of campaigns, excluding records that are not part of the active platform dataset |

These indicators are proposed for V1 and must be reconciled with the actual campaign and donation data model before implementation.

### 5.3 Metric behavior

- Each indicator must have a clear label.
- Monetary values must display the relevant currency.
- Values must not be presented as real-time if the underlying data is updated asynchronously.
- Missing data must not be represented as zero unless zero is the actual value.
- Pending, failed, cancelled, or refunded donations must not be silently included in successful donation totals.
- If refunds are supported, the treatment of refunded amounts must be consistent across the dashboard.
- Indicators must not imply that a campaign is active merely because it has not been archived.

### 5.4 Reporting period

The reporting period should apply to time-based donation indicators.

It should not change the meaning of current campaign-status indicators.

**Proposed V1 options:**

- This month
- Last 30 days
- Last 90 days

The default reporting period is **This month**, subject to validation.

The selected period must remain visible so that administrators understand the context of the displayed donation figures.

Changing the reporting period must refresh all dependent time-based indicators and charts.

## 6. Donation Activity Overview

### 6.1 Purpose

This section provides a compact overview of donation activity over the selected reporting period.

It should help the administrator understand activity trends without turning the Platform Overview into a complete financial reporting interface.

### 6.2 Proposed content

- Donation value over time.
- Donation volume over time.
- Comparison with the preceding equivalent period, only if reliable historical data is available.

### 6.3 Visualization requirements

- Prefer one clear and readable visualization over several decorative charts.
- Use a time-based chart when the underlying dataset supports meaningful trends.
- Provide accessible labels and a textual or tabular representation of the displayed information.
- Clearly identify the selected period.
- Avoid presenting misleading percentage changes when the comparison period has no meaningful baseline.
- Do not display empty charts merely to fill space.

If the data volume is insufficient for a meaningful chart, display a concise activity summary instead.

### 6.4 Data integrity

Donation activity must use the platform's canonical transaction status.

The interface must distinguish successful donations from transactions that are pending, failed, cancelled, or refunded when those states exist in the data model.

This section is an operational overview and must not replace financial reconciliation.

## 7. Campaign Management

### 7.1 Purpose

Campaign management is a central responsibility of the System Administrator and must be directly accessible from the Platform Overview.

The administrator must be able to initiate campaign creation, review existing campaigns, and access relevant management actions without having to search through unrelated administrative sections.

### 7.2 Campaign section

**Section title:** Campaign Management

**Primary action:** Create Campaign

**Secondary action:** View All Campaigns

The section should display a useful subset of existing campaigns, prioritizing operational relevance.

### 7.3 Campaign information

Each campaign entry should expose the following information where available:

| Field          | Description                                        |
| -------------- | -------------------------------------------------- |
| Campaign name  | Public or administrative campaign title            |
| Status         | Current canonical campaign status                  |
| Amount raised  | Confirmed amount collected                         |
| Funding goal   | Campaign target amount                             |
| Progress       | Amount raised relative to the funding goal         |
| Donation count | Number of successful donations                     |
| End date       | Campaign end date, when applicable                 |
| Last updated   | Most recent relevant campaign update, if available |

The displayed information must remain concise and scannable.

The interface must not display progress percentages when the funding goal is missing, invalid, or zero.

### 7.4 Campaign ordering

The default ordering should prioritize campaigns requiring operational attention.

Where no campaign requires attention, the most recently updated campaigns may appear first.

The ordering must be predictable and must not randomly change between page visits.

### 7.5 Campaign status

The interface must use the canonical campaign statuses defined by the product.

It must not introduce new statuses solely for visual presentation.

Status labels must be understandable without requiring the administrator to open the campaign.

### 7.6 Campaign actions

The following actions are required as V1 entry points, subject to the campaign lifecycle and authorization rules:

| Action             | Expected behavior                                             |
| ------------------ | ------------------------------------------------------------- |
| Create Campaign    | Opens the campaign creation workflow                          |
| View Campaign      | Opens the selected campaign's detail view                     |
| Edit Campaign      | Opens the editing workflow when editing is permitted          |
| Manage Campaign    | Provides access to the relevant campaign management interface |
| View All Campaigns | Opens the complete campaign management listing                |

Actions that are not valid for a campaign's current status must not be presented as available.

Destructive actions must not be exposed as casual shortcuts. Any future destructive operation must use an explicit confirmation flow and follow the product's authorization rules.

### 7.7 Campaign creation

The Create Campaign action must be available directly from the Platform Overview.

Expected behavior:

1. The administrator selects Create Campaign.
2. The system opens the campaign creation workflow.
3. The administrator enters the required campaign information.
4. The system validates the submitted information.
5. The campaign is created according to the defined lifecycle.
6. The administrator receives a clear success or failure response.
7. Following successful creation, the administrator can access the new campaign.

The Platform Overview must reflect the newly created campaign after the relevant data has been refreshed.

The creation workflow itself should be specified in its dedicated screen specification rather than duplicated in this document.

## 8. Recent Platform Activity

### 8.1 Purpose

This section provides a short overview of relevant recent events that help the administrator understand what has changed on the platform.

### 8.2 Proposed events

Depending on available event data, the section may include:

- Campaign created.
- Campaign updated.
- Campaign published or made active.
- Campaign status changed.
- Significant campaign milestone reached.
- Other relevant administrative events.

Donation activity should only appear here if it adds operational value and can be represented without exposing unnecessary donor information.

### 8.3 Display requirements

Each activity entry should contain:

- Event description.
- Related campaign or resource, where applicable.
- Date and time.
- Actor or source, where appropriate and authorized.

The list should remain concise.

A link to a dedicated activity or audit experience may be provided only if that experience is implemented and authorized.

### 8.4 Data availability

Recent activity must be sourced from reliable event or activity records.

The frontend must not fabricate activity entries from incomplete or inferred data.

If no reliable activity source exists in V1, this section should be omitted rather than populated with misleading information.

## 9. Attention Required

### 9.1 Purpose

This section highlights situations that require an administrator's attention.

It is conditional: it should appear when there is a meaningful issue or action to address.

It must not occupy space permanently when there is nothing relevant to communicate.

### 9.2 Potential attention items

The following are candidate cases, subject to confirmation against actual business rules:

- Campaigns with incomplete information that prevents publication.
- Campaigns that have reached their end date and require an administrative decision.
- Campaigns with a status or configuration issue that prevents normal operation.
- Other explicitly defined operational exceptions.

Payment failures, suspicious transactions, compliance alerts, and similar cases must not be introduced here unless the corresponding monitoring and resolution workflows are part of the approved V1 scope.

### 9.3 Display requirements

Each attention item should provide:

- A concise description of the issue.
- The affected campaign or resource.
- A clear indication of its importance.
- A direct action or destination to resolve or investigate it.

The section must not display alerts that the administrator cannot meaningfully act upon.

### 9.4 Empty state

When no attention item exists, the section should be hidden.

If the product requires a persistent section for consistency, it may display a short neutral message such as:

"No items require your attention."

The first option is preferred to avoid unnecessary dashboard noise.

## 10. Quick Actions

Quick actions provide direct access to frequently used administrative operations.

### 10.1 V1 actions

| Action                  | Priority  | Behavior                               |
| ----------------------- | --------- | -------------------------------------- |
| Create Campaign         | Primary   | Opens campaign creation                |
| View All Campaigns      | Secondary | Opens campaign management              |
| Platform Administration | Secondary | Opens the platform administration area |
| Administrator Account   | Secondary | Opens administrator account settings   |

Only actions available to the current administrator should be displayed.

The interface should avoid duplicating the same action in multiple prominent locations. For example, Create Campaign may appear in the page heading and should not need to be repeated in a separate large quick-action card.

## 11. Navigation and Page Relationships

The Platform Overview is the main entry point to the System Administrator workspace.

It must provide access to the following experiences where they are included in V1:

- Platform Overview — JF-SAD-001
- Platform Administration — JF-SAD-002
- Administrator Account — JF-SAD-006

Audit and Oversight — JF-SAD-005 — remains conditional and must not be treated as a confirmed V1 destination unless its scope is validated.

Campaign creation and management must be accessible from the Platform Overview. Their detailed workflows may be implemented within the relevant campaign management experience.

The page must preserve the broader application navigation model and must not introduce a competing navigation hierarchy.

## 12. Interaction Requirements

### 12.1 Reporting period selection

- The administrator can change the reporting period.
- The selected value must remain visibly identifiable.
- Dependent metrics and visualizations must update together.
- The interface must communicate loading while new data is retrieved.
- If the request fails, the previous valid data must not be silently presented as though it corresponds to the newly selected period.

### 12.2 Campaign interactions

- Selecting a campaign opens its relevant detail view.
- Selecting Edit opens the editing workflow when authorized.
- Selecting Create Campaign opens the creation workflow.
- Selecting View All Campaigns opens the complete campaign management view.
- An action must not appear interactive if it has no functional destination.

### 12.3 Refresh behavior

Data should be refreshed when the administrator enters the page and when a relevant operation changes the displayed information.

A manual refresh control may be provided if it is supported by the application.

The interface must not imply live updates unless the underlying implementation supports them.

## 13. Page States

### 13.1 Initial loading

During initial data retrieval:

- Preserve the page structure.
- Use restrained loading placeholders for the relevant sections.
- Avoid flashing empty values before data arrives.
- Keep primary navigation stable.
- Avoid presenting placeholder values as real statistics.

### 13.2 Partial loading failure

If one section fails while others load successfully:

- Preserve the sections that loaded correctly.
- Display a localized error message in the affected section.
- Provide a retry action when appropriate.
- Do not replace the entire page with a generic error if the failure is isolated.

### 13.3 General error

If the essential page data cannot be retrieved:

- Display a clear error message.
- Explain that the overview could not be loaded.
- Provide a retry action.
- Preserve access to the application navigation where possible.

### 13.4 No campaigns

When no campaigns exist:

- Display a clear empty state in Campaign Management.
- Explain that no campaigns have been created yet.
- Provide the Create Campaign action when authorized.

### 13.5 No donation activity

When no successful donations exist in the selected period:

- Display a meaningful zero-activity state.
- Do not render a misleading empty chart.
- Keep campaign information available if it loaded successfully.

### 13.6 No recent activity

If the activity source is available but contains no events, display a concise empty state or omit the section according to the final layout decision.

### 13.7 No attention items

Hide the Attention Required section when there are no relevant items.

### 13.8 Access denied

Unauthorized users must not see protected platform information.

Display the appropriate access-denied behavior and redirect according to the authentication and authorization model.

## 14. Responsive Behavior

The Platform Overview is a web experience and must remain usable across desktop, tablet, and mobile browser widths.

### 14.1 Desktop

- Use the available horizontal space efficiently.
- Present summary indicators in a compact horizontal arrangement.
- Give Campaign Management sufficient space for readable campaign information.
- Keep the primary Create Campaign action visible.
- Use a clear distinction between primary operational content and secondary information.

### 14.2 Tablet

- Allow summary indicators to wrap naturally.
- Preserve the visual hierarchy.
- Reduce secondary content density where necessary.
- Keep campaign actions accessible without requiring precise hover interactions.

### 14.3 Mobile web

- Stack sections vertically.
- Keep the primary action accessible.
- Convert dense campaign rows into compact, structured entries.
- Avoid forcing users to scroll horizontally through a wide administrative table.
- Ensure labels, values, and actions remain understandable.
- Avoid excessive card nesting or oversized dashboard components.

Responsive behavior must preserve the same information and capabilities wherever practical, rather than creating an unrelated mobile experience.

The native mobile application is outside this screen's V1 scope.

## 15. Accessibility

The page must follow the project's accessibility standards.

Requirements include:

- Semantic page heading and section headings.
- Logical keyboard navigation.
- Visible focus indicators.
- Accessible labels for controls.
- Sufficient text and interface contrast.
- No reliance on color alone to communicate campaign status or alert severity.
- Accessible chart descriptions or equivalent data representations.
- Meaningful button labels.
- Appropriate feedback for loading, success, and error states.
- Usable touch targets on smaller screens.

## 16. Privacy and Security

The Platform Overview must expose only information required for platform administration.

Requirements:

- Do not expose donor personal information unnecessarily.
- Do not display sensitive payment details.
- Do not expose internal identifiers as primary user-facing content.
- Enforce access permissions on the server.
- Validate all administrative actions on the backend.
- Avoid relying on hidden frontend controls as a security mechanism.
- Ensure that campaign and donation figures respect the platform's canonical data and authorization rules.

## 17. Content and Formatting

### 17.1 Language

The interface should follow the application's localization strategy.

All labels, dates, numbers, and messages must be localization-ready.

### 17.2 Monetary values

Monetary values must display the applicable currency consistently.

The interface must not assume that every campaign uses the same currency unless the platform's configuration and business rules guarantee it.

### 17.3 Dates

Dates must use a consistent localized format.

Relative timestamps may be used for recent activity, provided the full date and time remain accessible where needed.

### 17.4 Status labels

Campaign statuses must use consistent wording across the Platform Overview and the campaign management experience.

## 18. Visual and UX Direction

The Platform Overview should feel like a professional operational workspace.

It must not resemble a generic analytics template made of many interchangeable cards.

Design priorities:

1. Clear hierarchy between platform indicators and operational tasks.
2. Campaign Management as a central working section.
3. Compact, readable information presentation.
4. Meaningful use of whitespace.
5. Restrained use of visual containers.
6. Consistent typography, spacing, color, and component tokens.
7. Clear distinction between primary and secondary actions.
8. Useful data visualizations only when they improve understanding.

### 18.1 Layout guidance

- Summary indicators may use compact metric blocks rather than large decorative cards.
- Campaigns should preferably be displayed in a structured list or table on larger screens.
- Recent Activity should remain visually secondary.
- Attention Required should be noticeable when present but should not dominate the page without a meaningful reason.
- Create Campaign must be the most prominent action.
- Avoid redundant action buttons and duplicated information.

The implementation must follow the established JoyFund design system rather than introducing isolated visual styles.

## 19. Acceptance Criteria

The Platform Overview is considered ready for V1 implementation when the following conditions are met.

### Access and navigation

- [ ] Only authorized System Administrators can access the page.
- [ ] Unauthenticated users are redirected to authentication.
- [ ] Unauthorized users cannot retrieve protected overview data.
- [ ] The page provides access to the relevant administrative destinations.

### Platform indicators

- [ ] The agreed platform indicators are displayed.
- [ ] Donation indicators use the selected reporting period.
- [ ] Campaign counts use canonical campaign statuses.
- [ ] Monetary values display the correct currency.
- [ ] Missing or unavailable data is not misrepresented as zero.
- [ ] Indicator definitions are consistent with backend calculations.

### Campaign management

- [ ] The administrator can access campaign creation directly from the page.
- [ ] Existing campaigns are displayed with their relevant information.
- [ ] The administrator can open a campaign.
- [ ] Authorized administrators can access campaign editing and management actions.
- [ ] The administrator can access the complete campaign management view.
- [ ] Invalid actions are not offered for incompatible campaign states.

### Activity and alerts

- [ ] Recent activity is displayed only when supported by reliable data.
- [ ] Attention Required appears only when a meaningful condition exists.
- [ ] Each displayed alert provides a relevant destination or action.
- [ ] Empty activity and alert states are handled appropriately.

### Reliability and usability

- [ ] Initial loading is handled without misleading placeholder values.
- [ ] Partial failures do not unnecessarily block the entire page.
- [ ] Retry behavior is available where appropriate.
- [ ] The page remains usable on desktop, tablet, and mobile web.
- [ ] Keyboard navigation and accessible labels are supported.
- [ ] The visual hierarchy follows the JoyFund design system.

## 20. Open Validation Points

The following points must be confirmed before implementation is finalized.

| ID    | Question                                                                      | Proposed direction                                                     |
| ----- | ----------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| PO-01 | Are all four proposed summary indicators supported by the current data model? | Validate against campaign and donation models                          |
| PO-02 | Which reporting periods should be available?                                  | This month, Last 30 days, Last 90 days                                 |
| PO-03 | What is the canonical campaign status lifecycle?                              | Reuse the existing campaign lifecycle without inventing statuses       |
| PO-04 | Which campaign operations can be initiated directly from the overview?        | Create, view, edit, and access full management, subject to permissions |
| PO-05 | Is there a reliable activity/event source for recent platform activity?       | Display the section only if reliable data exists                       |
| PO-06 | Which operational conditions should generate Attention Required items in V1?  | Limit to confirmed, actionable campaign-related conditions             |

## 21. V1 Product Boundary

The Platform Overview must provide enough information and direct actions for a System Administrator to operate the platform's essential campaign activities.

It is not intended to become a complete financial reporting tool, an audit console, or a universal administration interface.

The V1 priority is:

1. Understand the platform's current state.
2. Monitor donation and campaign activity.
3. Create campaigns.
4. Review and manage existing campaigns.
5. Identify and act on important operational issues.
6. Reach the other validated administrative areas.

This boundary keeps the page operationally useful while avoiding unnecessary complexity in the initial release.
