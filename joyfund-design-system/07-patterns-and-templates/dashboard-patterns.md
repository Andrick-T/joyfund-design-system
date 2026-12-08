# Dashboard Patterns

## 1. Purpose

This document defines reusable dashboard patterns for the JoyFund Web and native mobile applications.

Dashboards provide users with a contextual overview of relevant information, activities, and actions within their authorized workspace.

They must help users understand their current situation and identify what requires attention without overwhelming them with unnecessary metrics, duplicated information, or unrelated content.

JoyFund dashboards must be role-aware while maintaining consistent design principles across the platform.

## 2. Core Principles

All dashboards must follow these principles:

- **Role relevance:** display information appropriate to the user's workspace and responsibilities.
- **Action orientation:** prioritize meaningful actions over decorative metrics.
- **Information hierarchy:** distinguish critical information, useful summaries, and secondary details.
- **Data accuracy:** display values and statuses supplied by authoritative sources.
- **Contextual clarity:** make it clear what each metric represents and which period or scope it covers.
- **Progressive disclosure:** present essential information first and provide access to details when needed.
- **Privacy by default:** expose only information the current user is authorized to access.
- **Consistency:** reuse shared dashboard conventions without forcing identical layouts across roles.
- **Responsive adaptation:** preserve usability and hierarchy across Web and native mobile.
- **Maintainability:** prefer a small number of purposeful patterns over highly customized dashboard implementations.

A dashboard must serve a real user task. It should not exist merely to display statistics.

## 3. Dashboard Types and Audiences

JoyFund uses different dashboard experiences according to the user's workspace.

### Donor Dashboard

The donor dashboard helps individuals understand their donation activity and manage their engagement with campaigns.

Typical information includes:

- Donation overview.
- Total donated within a clearly defined period or scope.
- Recent donations.
- Active recurring commitments.
- Payment issues requiring attention.
- Receipts and donation history.
- Followed campaigns, where supported.
- Relevant campaign updates.

Primary actions may include:

- Making a new donation.
- Viewing donation history.
- Accessing a receipt.
- Managing a recurring commitment.
- Reviewing a payment issue.
- Opening a followed campaign.

The dashboard should emphasize the donor's relationship with campaigns and contributions rather than presenting administrative financial analytics.

### Frontline Dashboard

The Frontline dashboard supports authorized operational users working with beneficiaries, cases, assignments, and institutional activities.

Typical information includes:

- Assigned tasks.
- Beneficiary records requiring attention.
- Pending operational actions.
- Recent case activity.
- Relevant status changes.
- Upcoming activities, where supported.
- Operational alerts.

Primary actions may include:

- Opening an assigned task.
- Reviewing an authorized beneficiary record.
- Updating an operational workflow.
- Reviewing a pending action.
- Accessing relevant documents.

The dashboard must prioritize operational clarity and task completion.

Do not expose beneficiary records or sensitive case information merely because a user belongs to the Frontline workspace. Every item must respect the user's actual authorization scope.

### Administrative Dashboard

The administrative dashboard supports authorized users responsible for platform oversight and management.

Depending on the administrator's permissions, it may include:

- Platform activity summaries.
- Campaign overview.
- Donation and transaction summaries.
- User and role activity.
- Pending approvals or administrative actions.
- Operational alerts.
- Recent platform events.
- Relevant system indicators.

Primary actions may include:

- Reviewing pending administrative work.
- Opening campaign management.
- Reviewing transaction information.
- Managing eligible users or roles.
- Investigating operational issues.
- Accessing authorized reports.

Administrative dashboards must distinguish operational monitoring from financial reporting and avoid implying that a summary metric replaces detailed reconciliation.

## 4. Dashboard Structure

A dashboard should follow a predictable information hierarchy.

### 4.1 Workspace Context

Identify the current workspace clearly.

The user should understand whether they are viewing the Donor, Frontline, or Admin environment.

Where role switching is supported, the dashboard must reflect the currently active authorized workspace.

### 4.2 Page Header

The header may include:

- A contextual page title.
- A short description where useful.
- A period selector, when the displayed information is time-dependent.
- Relevant primary actions.
- Optional contextual controls.

Avoid filling the header with unrelated actions or redundant descriptions.

### 4.3 Priority Information

Present the most useful information for the current role near the beginning of the dashboard.

Examples:

- Donor: active commitments or recent donation activity.
- Frontline: pending assigned tasks or cases requiring attention.
- Admin: pending approvals or significant operational issues.

Priority must be determined by user needs and actual operational importance, not by visual prominence alone.

### 4.4 Summary Metrics

Use statistic displays for a limited set of meaningful values.

Each metric must have:

- A clear label.
- A value.
- A defined scope or period where relevant.
- A useful explanation when the meaning is not self-evident.
- An appropriate unavailable or loading state.

Avoid displaying metrics simply because data is available.

### 4.5 Activity and Data Sections

Use structured lists, tables, timelines, or other suitable data-display patterns to present relevant activity.

Examples include:

- Recent donations.
- Active commitments.
- Assigned tasks.
- Recent case updates.
- Pending administrative actions.

Each section should have a clear purpose and an appropriate route to more detailed information.

### 4.6 Secondary Information

Less frequently used information may be placed lower in the page hierarchy or behind a deliberate navigation action.

Do not hide critical warnings, required actions, or important financial information in secondary sections.

## 5. Information Prioritization

Dashboard content must be selected according to the user's actual needs.

Use the following priority model:

1. **Critical attention:** issues requiring immediate awareness or action.
2. **Primary tasks:** actions the user commonly needs to complete.
3. **Current status:** information explaining the user's present situation.
4. **Recent activity:** useful context about recent events.
5. **Secondary insights:** optional information that supports understanding but does not require immediate action.

The priority model must not override security or authorization requirements.

A critical administrative issue must not be exposed to a donor merely because it is important to the platform.

## 6. Metrics and Data Presentation

### Metric Selection

A dashboard metric must answer a meaningful question.

Examples:

- How much has the donor contributed?
- How many active recurring commitments does the donor have?
- How many tasks are assigned to a frontline user?
- How many campaigns require administrative review?

Avoid ambiguous values such as:

- Total donations without a defined period or scope.
- Beneficiaries without an explanation of the counted population.
- Success rates without a defined denominator.
- Growth percentages without a comparison period.

### Period and Scope

When metrics depend on time or scope, communicate the context clearly.

Examples:

- This month.
- Last 30 days.
- Current campaign.
- Assigned to me.
- All campaigns accessible to the current administrator.

Do not silently mix lifetime totals with period-based statistics.

### Comparisons and Trends

Trend indicators may be used when a meaningful comparison exists.

They must:

- Identify the comparison period.
- Represent the actual direction of change.
- Avoid misleading visual emphasis.
- Provide a textual interpretation where needed.

Do not display a positive or negative trend without a valid comparison basis.

### Unavailable Data

Distinguish:

- A confirmed zero value.
- Data that has not loaded.
- Data that is unavailable.
- Data that the user is not authorized to access.

Never replace unavailable data with a fabricated zero.

## 7. Dashboard Actions

Actions must be relevant to the current workspace and user permissions.

### Primary Actions

The primary action should represent the most useful next step for the user.

Examples:

- Donor: make a donation or manage a commitment.
- Frontline: open assigned work.
- Admin: review pending administrative actions.

The primary action should not change unpredictably based on unrelated dashboard content.

### Contextual Actions

Actions associated with a metric, activity item, or alert should lead to the relevant detailed experience.

Examples:

- Open donation history.
- View a recurring commitment.
- Review a beneficiary record.
- Open a pending approval.

### Permission-Aware Actions

Only display actions that are relevant to the current user's authorized workspace.

However:

- Hiding an action does not enforce authorization.
- Direct navigation must not bypass permission checks.
- Every consequential operation must be validated by the backend.

Do not present a disabled action as the default alternative when the user should not have access to it at all.

## 8. Activity and Recent Items

Activity sections should provide concise, useful summaries of recent events.

Each item may include:

- A clear title or description.
- Relevant date or time.
- Current status.
- Associated campaign, donation, task, or record.
- An appropriate destination for further details.

### Activity Rules

- Use consistent ordering, normally newest first unless the task requires another order.
- Distinguish event time from record creation time where relevant.
- Avoid repeating the same event in multiple dashboard sections without a clear reason.
- Provide an empty state when no relevant activity exists.
- Do not expose sensitive details in summaries.

For operational activities, show enough context to help the user identify the task without revealing information beyond their authorization.

## 9. Alerts and Items Requiring Attention

Dashboards may include alerts or attention sections for meaningful events.

Examples:

- A donor payment requires attention.
- A recurring commitment has a payment issue.
- A frontline assignment needs action.
- An administrative review is pending.
- An operational service has a relevant issue.

### Presentation Rules

- Use semantic status indicators.
- Explain what happened and what action is available.
- Distinguish informational updates from urgent issues.
- Avoid repeated alerts for the same unresolved event.
- Provide a clear destination when further action is possible.

Do not turn ordinary informational updates into prominent warnings.

Critical alerts must not depend solely on their position in a long dashboard.

## 10. Loading, Empty, Error, and Partial States

Dashboards must account for different data-loading and availability conditions.

### Loading State

Use appropriate loading indicators for dashboard sections.

Prefer skeletons when the structure is predictable and meaningful.

Avoid displaying a full-page loading state when independent sections can load progressively.

### Empty State

Examples include:

- No donations yet.
- No active recurring commitments.
- No assigned tasks.
- No recent activity.
- No pending administrative actions.

Empty states should explain the absence of content and provide a relevant next action when appropriate.

Do not treat a new user's empty dashboard as an error.

### Error State

When a section cannot load:

- Explain that the information is temporarily unavailable.
- Preserve other successfully loaded sections.
- Provide retry where appropriate.
- Avoid replacing the missing information with zero values.

### Partial Data

Some dashboard sections may load successfully while others remain unavailable.

Present available information with clear section-level feedback.

Do not imply that a partially loaded dashboard represents a complete overview.

### Stale Data

Where information may be outdated, communicate its last update time when useful.

Do not present cached or delayed information as real-time data.

## 11. Web and Native Mobile Adaptation

Dashboard information must adapt to each platform's usage context.

### Web Dashboard

The Web dashboard supports richer information density and multiple simultaneous content sections.

It may use:

- Multi-column layouts.
- Metric groups.
- Data tables.
- Activity timelines.
- Filter and period controls.
- Side navigation.
- Contextual action areas.

The layout should remain readable and avoid excessive card-based composition.

Use whitespace, typography, dividers, and clear section hierarchy to organize content.

### Native Mobile Dashboard

The native mobile dashboard should prioritize the user's most relevant actions and information.

It may use:

- A vertically ordered content layout.
- Compact summaries.
- Focused task or activity lists.
- Contextual actions.
- Native navigation patterns.
- Progressive disclosure for secondary information.

Avoid compressing the entire Web dashboard into a narrow mobile screen.

Do not make every Web metric a mandatory mobile dashboard element.

### Shared Behavior

Both platforms must use consistent:

- Metric definitions.
- Status semantics.
- Permission rules.
- Data meaning.
- Localization.
- Action outcomes.

The presentation may differ substantially when that improves usability.

## 12. Dashboard Personalization

Personalization may be introduced where it provides meaningful value.

Examples:

- Relevant campaign recommendations for donors.
- Operational priorities for frontline users.
- Administrative summaries based on authorized responsibilities.

Personalization must not:

- Change the meaning of metrics.
- Hide important required information.
- Expose data outside the user's authorization scope.
- Create unpredictable navigation or action placement.
- Require complex customization without a demonstrated user need.

Default dashboard arrangements should be coherent and useful without requiring configuration.

## 13. Performance and Data Freshness

Dashboards should remain responsive even when they contain multiple data sections.

- Prioritize essential content.
- Load secondary information progressively where appropriate.
- Avoid unnecessary repeated data requests.
- Preserve a useful page structure while data loads.
- Communicate stale or unavailable information.
- Avoid animations that delay access to important content.

The UI must not imply real-time updates unless the underlying data and update mechanism support that expectation.

## 14. Accessibility and Localization

All dashboard patterns must support French and English.

- Use semantic headings and section labels.
- Maintain logical reading and focus order.
- Provide accessible names for actions.
- Use textual labels alongside status colors and icons.
- Support keyboard navigation on Web.
- Respect native screen-reader and interaction conventions on mobile.
- Ensure charts and visualizations have meaningful textual alternatives.
- Format amounts, dates, and numbers according to locale.
- Allow translated content to expand without breaking the layout.

Dashboard metrics must remain understandable without relying exclusively on visual interpretation.

## 15. Privacy and Authorization

Dashboards may contain financial, personal, operational, and institutional information.

Apply the following rules:

- Display only information authorized for the current user.
- Respect role, institution, assignment, and record-level restrictions.
- Do not expose sensitive beneficiary details in dashboard summaries.
- Do not include private information in notification previews or public URLs.
- Avoid revealing the existence of restricted records through misleading counts or search results.
- Validate access to every destination and action on the backend.

A dashboard is a presentation layer, not an authorization boundary.

## 16. Reuse and Selection Guidance

| Situation                                          | Pattern                                            |
| -------------------------------------------------- | -------------------------------------------------- |
| Donor reviews personal donation activity           | Donor dashboard                                    |
| Donor manages active commitments                   | Donor dashboard with recurring summary             |
| Frontline user reviews assigned work               | Frontline dashboard                                |
| Frontline user identifies urgent operational tasks | Attention and task sections                        |
| Administrator reviews platform activity            | Administrative dashboard                           |
| Administrator identifies pending work              | Administrative priority section                    |
| User needs a detailed record                       | Navigate to the relevant detail experience         |
| User needs a complete dataset                      | Navigate to the appropriate list or reporting view |

Use dashboard patterns for overviews and prioritization. Use dedicated pages for detailed workflows and complex data management.

## 17. Boundaries

This document defines dashboard composition and interaction patterns.

It does not define:

- Exact dashboard screen layouts.
- Individual metric calculations.
- Data aggregation or reporting architecture.
- Backend authorization rules.
- Campaign or beneficiary management workflows.
- Notification delivery infrastructure.
- Exact chart specifications.
- Individual component implementations.
- Administrative business processes.

The dashboard must consume authorized, validated data and direct users to the appropriate detailed workflows when further action is required.
