# Donor Overview and Donor Home

**Document ID:** `JF-DAC-001` / `JF-MDO-001`  
**Version:** `1.0.0`  
**Status:** Draft for Review  
**Classification:** PAGE  
**Access:** Authenticated Donor  
**Platforms:** Web and Native Mobile  
**Languages:** French and English  
**Related Workspace:** Donor Workspace

---

## 1. Purpose and Scope

This specification defines the Donor's authenticated landing experience across the JoyFund Web application and Native Mobile application.

The experience provides donors with a concise overview of their contribution activity, active recurring commitments, recent donations, and situations requiring attention.

The same functional purpose applies to both platforms:

- **Donor Overview (`JF-DAC-001`)** is the Web experience.
- **Donor Home (`JF-MDO-001`)** is the Native Mobile experience.

They share business rules, data meaning, authorization requirements, and functional capabilities. Their layouts and interaction patterns must nevertheless reflect the characteristics of each platform.

The dashboard should help donors understand their giving activity and quickly access the most relevant actions without duplicating the detailed functionality of other destinations.

### 1.1 In Scope

- Welcome and account context.
- Giving summary with an explicitly identified reporting period.
- Overview of active recurring contributions.
- Five most recent donations.
- Conditional attention-required information.
- Quick access to primary donor actions.
- Navigation to related donor destinations.
- Loading, empty, error, and partial-data states.
- Web and Native Mobile adaptations.
- Accessibility, localization, privacy, and financial trust requirements.

### 1.2 Out of Scope

- Complete donation history and transaction details.
- Full recurring contribution management.
- Campaign discovery and campaign details.
- Campaign following, saved campaigns, and campaign update feeds.
- Profile editing and account security management.
- Donation initiation and payment processing implementation.
- Administrative reporting and platform-wide financial statistics.

These capabilities belong to their respective destinations or workflows.

---

## 2. Experience Principles

### 2.1 Personal Giving Overview

The dashboard must present information relevant to the authenticated donor, not general platform statistics.

Every displayed financial value must relate to the donor's own authorized contribution records.

### 2.2 Action-Oriented Presentation

The dashboard must prioritize information that helps the donor understand their current situation and take relevant action.

It should not become a collection of unrelated statistics or decorative content blocks.

### 2.3 Financial Accuracy

Financial figures must be derived from authoritative transaction records.

The interface must distinguish:

- Completed donations.
- Pending transactions.
- Failed transactions.
- Recurring commitments.
- Successfully executed recurring installments.

An active recurring commitment must never be counted as though all its future installments have already been donated.

### 2.4 Progressive Disclosure

The dashboard provides summaries and shortcuts.

Detailed transaction information, recurring commitment operations, and account management remain in their dedicated destinations.

### 2.5 Conditional Attention

Information requiring donor attention must be displayed when a relevant situation exists.

The dashboard should not display an empty warning or attention section merely to preserve a fixed layout.

### 2.6 Privacy by Default

Only information belonging to the authenticated donor and authorized for the current session may be displayed.

### 2.7 Cross-Platform Consistency

The Web and Native Mobile experiences share the same functional rules while using platform-appropriate information hierarchy and navigation.

---

## 3. Entry Points and Preconditions

### 3.1 Entry Points

A donor may access the dashboard through:

- Successful authentication.
- The Donor Workspace primary navigation on Web.
- The Donor Home destination in Native Mobile.
- A return to the authenticated donor environment from another authorized destination.
- An approved post-registration or post-donation account flow.

The dashboard is the default landing destination for an authenticated donor unless an approved routing rule requires another destination.

### 3.2 Authentication Preconditions

The experience requires an authenticated session associated with the Donor role.

If the session is missing, expired, revoked, or invalid:

- Do not load or display donor-specific information.
- Redirect the user to the appropriate authentication flow.
- Preserve the intended destination where safe and supported.
- Avoid exposing private information in the redirect URL.

### 3.3 Authorization Preconditions

The backend must authorize access to all donor-specific resources.

The frontend role or selected workspace must never be treated as sufficient authorization.

The dashboard must not rely on client-side filtering as its primary access-control mechanism.

### 3.4 Data Availability

The dashboard may require information from multiple functional domains:

- Donor account context.
- Donation records.
- Payment transaction statuses.
- Recurring contribution records.
- Relevant operational alerts or attention states.

The application must handle partial data availability without presenting misleading totals or inventing default values.

---

## 4. Information Architecture

The dashboard is organized around a limited number of functional areas.

### 4.1 Functional Sections

| Section                        | Purpose                                                      | Visibility                      |
| ------------------------------ | ------------------------------------------------------------ | ------------------------------- |
| Welcome and Account Context    | Identify the current donor and provide account access        | Standard                        |
| Giving Summary                 | Present the donor's contribution total over a defined period | Standard when data is available |
| Active Recurring Contributions | Summarize active commitments and relevant issues             | Conditional on relevant records |
| Recent Donations               | Display the five most recent donation records                | Standard when records exist     |
| Attention Required             | Highlight situations requiring donor action or awareness     | Conditional                     |
| Quick Actions                  | Provide direct access to frequent donor tasks                | Standard                        |

Campaign Engagement is excluded from this dashboard specification.

### 4.2 Information Hierarchy

The dashboard should prioritize:

1. Donor identity and account context.
2. Giving Summary.
3. Attention Required, when applicable.
4. Active Recurring Contributions.
5. Recent Donations.
6. Quick Actions.

The precise visual ordering may be adapted to each platform, provided urgent or actionable information is not hidden below less relevant content.

### 4.3 No Duplicate Functional Destinations

The dashboard must not recreate the full functionality of:

- My Donations.
- Recurring Contributions.
- Account Settings.

Each destination remains independently accessible through the Donor Workspace navigation.

---

## 5. Welcome and Account Context

### 5.1 Purpose

Provide a clear indication that the donor is viewing their personal account.

### 5.2 Content

The section may include:

- A contextual greeting.
- The donor's display name, when available.
- Access to Account Settings.
- A language or account-related control where appropriate to the platform shell.

The greeting must not expose sensitive personal information.

### 5.3 Missing Profile Information

If the donor's display name is unavailable:

- Use a neutral greeting.
- Do not display technical placeholders or raw identifiers.
- Do not block dashboard access.

### 5.4 Account Actions

Account editing, password changes, security management, and notification preferences belong to Account Settings.

The dashboard may provide a shortcut to that destination but must not embed its complete settings interface.

---

## 6. Giving Summary

### 6.1 Purpose

Provide the donor with an understandable summary of their completed contribution activity over an explicitly identified reporting period.

### 6.2 Reporting Period

The dashboard must display a clear reporting period associated with the total.

The period must never be implicit.

The initial reporting-period configuration must be confirmed by product and backend requirements. It must not be silently assumed to represent all-time activity.

If the period can be changed by the donor, the available options and selection behavior must be defined consistently across Web and Native Mobile.

If the period is fixed, the interface must still communicate its scope clearly.

### 6.3 Financial Metric

The primary metric is the total value of successfully completed donations within the selected reporting period.

The calculation must:

- Include only donation transactions confirmed as successful.
- Exclude pending transactions.
- Exclude failed and cancelled transactions.
- Avoid counting the same donation or payment more than once.
- Avoid counting future recurring installments that have not been executed.
- Use the authoritative transaction amount and currency.
- Follow the approved handling of refunds and reversals once defined.

### 6.4 Recurring Contributions and Totals

A recurring commitment represents an agreement or authorization for future contributions. It is not itself a completed donation.

Only successfully executed installments may contribute to the Giving Summary.

The total must not be inflated by adding the remaining or expected value of recurring commitments.

### 6.5 Currency

XAF is the primary currency.

If the underlying records contain multiple currencies, the application must follow an approved conversion and reporting policy.

Until such a policy exists, the interface must not silently aggregate different currencies into one misleading total.

### 6.6 Display Behavior

The section should display:

- The total amount.
- The currency.
- The reporting period.
- A clear metric label.
- An appropriate loading or unavailable state.

Additional metrics, such as donation count, may be introduced only when they provide meaningful value and have an approved calculation rule.

They are not required in this specification.

### 6.7 Empty State

If the donor has no completed donations during the selected period:

- Display a clear zero-activity message.
- Do not imply that an account or transaction retrieval error occurred.
- Provide a relevant path to Campaign Discovery or donation initiation.

### 6.8 Data Unavailable

If the total cannot be retrieved or calculated reliably:

- Do not display an invented zero.
- Identify the information as temporarily unavailable.
- Preserve the rest of the dashboard where possible.
- Provide a retry mechanism when supported.

---

## 7. Active Recurring Contributions

### 7.1 Purpose

Provide a concise view of the donor's active recurring commitments and any relevant issues associated with them.

The dashboard must not reproduce the full recurring contribution management interface.

### 7.2 Included Records

The section focuses on recurring commitments that are currently active.

It may also identify commitments requiring attention where their status indicates a relevant donor action or unresolved issue.

Completed, cancelled, or otherwise inactive commitments belong in the dedicated Recurring Contributions destination rather than the active summary.

### 7.3 Summary Information

Where available, each displayed commitment may include:

- Campaign name.
- Contribution amount per installment.
- Currency.
- Contribution frequency.
- Current commitment status.
- Relevant payment issue indicator, when applicable.

The initial intended frequency is weekly.

The interface must display the actual frequency stored for the commitment rather than assuming that every commitment is weekly.

### 7.4 Status Accuracy

The interface must distinguish:

- Active recurring commitment.
- Pending activation, where supported.
- Payment issue requiring attention.
- Paused or otherwise restricted commitment, if such a state is supported.
- Cancelled commitment.

A commitment must not be presented as active solely because the donor selected recurring contribution during the original donation workflow.

The backend must confirm that the recurring commitment was successfully established.

### 7.5 Display Limit

The dashboard should show a concise selection of relevant active commitments rather than an unlimited list.

The final display limit should be aligned with the intended layout and actual expected data volume.

When additional commitments exist, provide access to the complete Recurring Contributions destination.

### 7.6 Empty State

If the donor has no active recurring commitments:

- Do not display an empty management table.
- The section may be omitted.
- A contextual link to campaign discovery or donation initiation may be provided only if it is useful and does not imply that recurring payments are universally available.

### 7.7 Actions

The primary action is:

- View Recurring Contributions.

Any direct modification or cancellation action must remain in the dedicated Recurring Contributions experience unless a separate approved interaction explicitly authorizes a contextual action from the dashboard.

### 7.8 Payment Issues

If a recurring installment fails or requires donor action:

- Communicate the confirmed issue clearly.
- Distinguish an actual failed transaction from a pending or uncertain outcome.
- Provide a link to the relevant recurring contribution details.
- Do not automatically initiate another charge.
- Do not promise a payment recovery method that has not been implemented.

---

## 8. Recent Donations

### 8.1 Purpose

Give the donor quick access to their latest donation activity.

### 8.2 Display Limit

Display the five most recent donation records.

The list must be ordered from newest to oldest using an authoritative timestamp.

### 8.3 Donation Information

Each record should display, where available:

- Campaign name.
- Contribution amount.
- Currency.
- Donation date.
- Relevant transaction status.

The information must remain concise enough to support quick scanning.

### 8.4 Status Presentation

Donation records must use approved status indicators.

The interface must distinguish confirmed successful donations from:

- Pending transactions.
- Failed transactions.
- Cancelled attempts.
- Uncertain payment outcomes.

A donation must not be labelled successful based solely on its creation or submission.

### 8.5 Navigation

Selecting a donation record must open the corresponding donation details within My Donations.

The dashboard must not introduce a separate donation details destination.

A secondary action must provide access to the complete My Donations history.

### 8.6 Empty State

If the donor has no donation records:

- Display a concise explanation.
- Provide an appropriate path to discover campaigns.
- Avoid presenting the state as an error.

### 8.7 Receipt Access

Receipt access may be available through the corresponding donation details or another validated receipt mechanism.

The dashboard must not expose a receipt action when no valid receipt is available.

---

## 9. Attention Required

### 9.1 Purpose

Highlight situations that require the donor's attention or materially affect their understanding of donation activity.

### 9.2 Visibility Rule

This section is conditional.

It must appear only when at least one relevant and verified situation exists.

It must be omitted when no attention-required information is available.

### 9.3 Eligible Situations

Potential situations include:

- A confirmed failed payment requiring donor action.
- A recurring payment issue.
- An unresolved transaction outcome.
- A recurring commitment requiring renewed authorization, if supported.
- Another verified situation that requires a meaningful donor decision.

The inclusion of each situation depends on validated backend states and approved product behavior.

### 9.4 Message Requirements

Each attention item must communicate:

- What happened or what requires attention.
- Whether the information is confirmed or still pending.
- The affected donation or recurring commitment, where appropriate.
- The next available action.

Messages must be factual, concise, and non-alarmist.

### 9.5 Navigation

An attention item should link directly to the relevant destination or contextual record when available.

Examples include:

- My Donations for a transaction-related issue.
- Recurring Contributions for a recurring commitment issue.

### 9.6 Priority and Ordering

When multiple items exist:

- Prioritize issues requiring immediate donor action.
- Distinguish pending information from confirmed failures.
- Avoid duplicate messages for the same underlying issue.
- Use consistent status and severity patterns.

The exact priority model must align with the approved status taxonomy.

### 9.7 No False Alerts

The dashboard must not:

- Treat a pending transaction as a failed payment.
- Treat an uncertain outcome as a confirmed loss.
- Present an inactive recurring commitment as an active problem.
- Display generic warnings without a verified underlying condition.

---

## 10. Quick Actions

### 10.1 Purpose

Provide direct access to the donor's most frequent tasks.

### 10.2 Primary Actions

The dashboard must provide access to:

| Action                         | Destination                                                     | Purpose                                         |
| ------------------------------ | --------------------------------------------------------------- | ----------------------------------------------- |
| Make a Donation                | Campaign Discovery or an eligible campaign donation entry point | Start a new contribution                        |
| View My Donations              | My Donations                                                    | Review donation history and transaction details |
| Manage Recurring Contributions | Recurring Contributions                                         | Review and manage recurring commitments         |

### 10.3 Action Availability

Actions must be available according to the donor's permissions and the actual capabilities of the application.

For example:

- Make a Donation must lead to a valid public campaign discovery or donation entry point.
- View My Donations must open the donor's authorized history.
- Manage Recurring Contributions must open the dedicated management destination.

The dashboard must not create duplicate management interfaces.

### 10.4 Presentation

Quick Actions should remain easy to identify without competing with urgent attention-required information.

Their visual presentation may differ between Web and Native Mobile.

On Native Mobile, action placement must follow the approved navigation model and must not create unnecessary additional navigation destinations.

---

## 11. Navigation and Interaction

### 11.1 Web Navigation

Donor Overview belongs to the authenticated Donor Workspace.

The Web application should use the established workspace shell and navigation hierarchy.

Secondary navigation must provide access to:

- My Donations.
- Recurring Contributions.
- Account Settings.

Donor Overview remains the primary landing destination of the workspace.

### 11.2 Native Mobile Navigation

Donor Home belongs to the authenticated Donor experience.

Navigation must use the approved native application shell.

The dashboard must provide access to the donor's major destinations without attempting to reproduce the full Web navigation structure.

Primary mobile navigation must remain limited to meaningful and frequently used destinations.

### 11.3 Contextual Navigation

The following interactions should open existing destinations or contextual subviews:

- Selecting a recent donation opens its details within My Donations.
- Selecting a recurring contribution opens its details within Recurring Contributions.
- Selecting an attention item opens the destination associated with the issue.
- Selecting a quick action opens its corresponding destination.

These interactions do not create additional dashboard pages.

### 11.4 Navigation State

The dashboard should preserve appropriate context when the donor returns from another destination.

The application must avoid unnecessary full reloads or loss of the donor's position where the platform and architecture support state preservation.

---

## 12. Data Loading and Refresh Behavior

### 12.1 Initial Loading

The dashboard may retrieve information from multiple data sources.

The interface should communicate loading without presenting misleading placeholder values.

Loading behavior must remain understandable on both platforms.

### 12.2 Partial Loading

If some dashboard sections load successfully while another fails:

- Display the sections with valid data.
- Identify the unavailable section.
- Avoid replacing unavailable values with zero.
- Provide a retry mechanism where supported.
- Do not block the entire dashboard unnecessarily.

### 12.3 Data Freshness

The dashboard should display information based on the most recent authoritative data available.

The interface must not imply real-time accuracy unless the underlying data and refresh mechanism support it.

### 12.4 Refresh

The experience should support the appropriate platform refresh behavior.

For Native Mobile, pull-to-refresh may be used if consistent with the mobile interaction system.

For Web, refresh behavior may be handled through normal navigation, an explicit retry action, or the approved data-refresh mechanism.

### 12.5 Financial Consistency

Giving Summary, Recent Donations, and recurring commitment information must use compatible data definitions and authoritative transaction states.

The same successfully completed donation must not be counted differently across dashboard sections.

---

## 13. Web and Native Mobile Adaptation

### 13.1 Web — Donor Overview

The Web experience is content-rich and may display several dashboard sections simultaneously.

It should:

- Establish a clear page hierarchy.
- Present Giving Summary prominently.
- Keep Attention Required visible when applicable.
- Organize recurring commitments and recent donations for efficient scanning.
- Provide direct navigation to dedicated donor destinations.
- Use the established Donor Workspace shell.
- Adapt section density to desktop and tablet widths.

The Web layout should not force every dashboard section into an identical card component.

Sections should use presentation patterns appropriate to their content, including compact summaries, lists, and contextual status messages.

### 13.2 Native Mobile — Donor Home

The Native Mobile experience is task-focused.

It should:

- Prioritize the most relevant information.
- Keep urgent or actionable items easy to find.
- Use a vertical content hierarchy suitable for smaller screens.
- Avoid excessive information density.
- Use concise summaries that lead to dedicated destinations.
- Respect native navigation and touch interaction conventions.
- Keep important actions accessible without unnecessary scrolling where practical.

The mobile dashboard must not simply reproduce the Web dashboard at a narrower width.

### 13.3 Shared Functional Rules

The following remain consistent across platforms:

- Giving Summary calculation.
- Reporting-period meaning.
- Recurring commitment eligibility and status.
- Five-item Recent Donations limit.
- Attention Required visibility conditions.
- Quick Action destinations.
- Authorization rules.
- Financial status interpretation.
- Localization and privacy requirements.

---

## 14. Loading, Empty, Error, and Partial States

### 14.1 Initial Loading

Display an appropriate loading state while dashboard data is retrieved.

Avoid showing incorrect zero values or empty messages before data retrieval is complete.

### 14.2 No Donation Activity

If the donor has no completed donations:

- Show an appropriate empty state for Giving Summary.
- Explain that no completed donations exist for the selected period.
- Provide a relevant action to discover campaigns.

### 14.3 No Recurring Contributions

If no active recurring commitment exists:

- Omit the Active Recurring Contributions section or display an appropriately concise empty state if needed for the overall information hierarchy.
- Do not imply a payment failure.
- Do not suggest that recurring payments are available through every method.

### 14.4 No Recent Donations

If no donation records exist:

- Display a clear first-donation state.
- Provide a path to Campaign Discovery.
- Avoid showing an empty data table.

### 14.5 No Attention Required

When no verified situation requires attention:

- Do not display the Attention Required section.
- Do not display an empty warning container.

### 14.6 Partial Data Unavailability

When a section cannot retrieve its data:

- Keep other valid sections available.
- Display an appropriate local error state.
- Avoid presenting unavailable data as empty or zero.
- Provide retry behavior where supported.

### 14.7 General Retrieval Error

If the dashboard cannot retrieve any meaningful information:

- Display a clear error state.
- Explain that the information could not be loaded.
- Provide a retry action where supported.
- Preserve the authenticated context where safe.

### 14.8 Session Expiration

If the session expires:

- Stop displaying protected donor information.
- Follow the shared Session Expired behavior.
- Redirect to authentication.
- Restore the intended destination only after successful authentication.

### 14.9 Access Denied

If the backend denies access:

- Do not render protected data.
- Display the appropriate access-denied behavior.
- Avoid revealing information about resources outside the donor's permissions.

---

## 15. Accessibility

The dashboard must satisfy the project's accessibility requirements.

Requirements include:

- Clear page and section headings.
- Logical reading and focus order.
- Accessible names for all interactive elements.
- Keyboard navigation on Web.
- Screen-reader compatibility on both platforms.
- Sufficient contrast for text and status indicators.
- Status communication that does not rely on color alone.
- Accessible currency and date presentation.
- Meaningful loading, empty, and error announcements.
- Appropriate touch targets on Native Mobile.
- Predictable focus behavior when navigating to contextual details.

Financial values must be understandable when announced by assistive technologies.

---

## 16. Localization and Content

### 16.1 Languages

The dashboard must support French and English from launch.

All JoyFund-controlled content must be translated, including:

- Welcome messages.
- Section headings.
- Financial metric labels.
- Reporting-period labels.
- Donation statuses.
- Recurring commitment statuses.
- Attention messages.
- Empty states.
- Error messages.
- Quick Action labels.

### 16.2 Currency and Dates

- XAF is the primary currency.
- Amount formatting must follow approved localized conventions.
- Dates must follow the active language and locale.
- The reporting period must remain explicit and unambiguous.
- Different currencies must not be aggregated without an approved conversion policy.

### 16.3 Content Clarity

The interface must distinguish:

- Amount donated.
- Amount per recurring installment.
- Recurring commitment status.
- Transaction status.
- Reporting period.

Labels must not suggest that an intended future contribution has already been collected.

---

## 17. Privacy and Financial Trust

The dashboard contains personal financial information and must apply strict access controls.

Requirements:

- Display only information authorized for the authenticated donor.
- Enforce access restrictions on the backend.
- Do not expose another donor's donation or recurring commitment records.
- Do not expose private beneficiary information unnecessarily.
- Avoid sensitive financial details in URLs.
- Avoid exposing personal information through analytics events.
- Do not present unverified payment states as successful.
- Do not calculate financial totals from unverified client-side data.
- Ensure that transaction and commitment identifiers do not provide public access to protected records.

Any sensitive information displayed in the dashboard must be justified by a clear product requirement.

---

## 18. Analytics

Analytics may be used to understand dashboard usage and navigation patterns.

Potential events include:

| Event                                 | Trigger                                        |
| ------------------------------------- | ---------------------------------------------- |
| `donor_dashboard_viewed`              | Donor Overview or Donor Home is opened         |
| `donor_giving_summary_viewed`         | Giving Summary becomes visible                 |
| `donor_recurring_summary_viewed`      | Active Recurring Contributions becomes visible |
| `donor_recent_donation_opened`        | A recent donation is selected                  |
| `donor_attention_item_opened`         | An attention-required item is selected         |
| `donor_make_donation_selected`        | Make a Donation is selected                    |
| `donor_my_donations_selected`         | View My Donations is selected                  |
| `donor_recurring_management_selected` | Manage Recurring Contributions is selected     |

Analytics implementation must:

- Follow the approved analytics taxonomy.
- Avoid collecting names, phone numbers, email addresses, or payment credentials.
- Avoid sending sensitive transaction details.
- Respect the approved privacy and consent policy.
- Use authoritative application events for financial outcomes.

The event names are proposed and require alignment with the final analytics conventions.

---

## 19. Acceptance Criteria

### 19.1 Access and Context

- [ ] The dashboard is accessible only to an authenticated and authorized Donor.
- [ ] Donor-specific information is not displayed after session expiration.
- [ ] The donor's account context is clear.
- [ ] Missing optional profile information does not block access.

### 19.2 Giving Summary

- [ ] The dashboard displays a total of successfully completed donations for a defined reporting period.
- [ ] The reporting period is clearly identified.
- [ ] Pending, failed, and cancelled transactions are excluded.
- [ ] Future recurring installments are excluded.
- [ ] Financial values are derived from authoritative transaction data.
- [ ] Unavailable data is not represented as zero.
- [ ] Currency aggregation follows an approved policy.

### 19.3 Active Recurring Contributions

- [ ] The dashboard summarizes active recurring commitments.
- [ ] Relevant payment issues are identifiable.
- [ ] Inactive commitments are not incorrectly presented as active.
- [ ] The actual commitment frequency is displayed.
- [ ] Full management remains in Recurring Contributions.
- [ ] The dashboard does not imply that recurring payments are available for unsupported methods.

### 19.4 Recent Donations

- [ ] The five most recent donation records are displayed when available.
- [ ] Records are ordered newest first.
- [ ] Amount, currency, campaign, date, and status are displayed where available.
- [ ] Transaction states are represented accurately.
- [ ] Selecting a record opens its details within My Donations.
- [ ] The full history remains accessible through My Donations.

### 19.5 Attention Required

- [ ] The section appears only when relevant verified situations exist.
- [ ] Pending, uncertain, and failed states are distinguishable.
- [ ] Each attention item explains the issue and available next action.
- [ ] Duplicate alerts for the same underlying issue are avoided.
- [ ] The section is omitted when no attention is required.

### 19.6 Quick Actions and Navigation

- [ ] Make a Donation opens an appropriate donation entry point.
- [ ] View My Donations opens the donor's authorized donation history.
- [ ] Manage Recurring Contributions opens the dedicated management destination.
- [ ] No duplicate management interfaces are introduced.
- [ ] Web and Native Mobile navigation follow their respective approved shells.

### 19.7 Cross-Platform and Trust

- [ ] Both platforms use consistent financial and status rules.
- [ ] Web and Native Mobile use platform-appropriate layouts.
- [ ] The dashboard supports French and English.
- [ ] All protected resources are authorized by the backend.
- [ ] Financial information is not exposed through public routes or analytics.
- [ ] Loading, empty, error, and partial states are handled clearly.

---

## 20. Dependencies and Validation Boundaries

The following points require validation before implementation or final visual design.

| Dependency                  | Required validation                                                               | Constraint                                         |
| --------------------------- | --------------------------------------------------------------------------------- | -------------------------------------------------- |
| Reporting period            | Define the initial period and whether donors can change it                        | Always identify the period explicitly              |
| Donation aggregation        | Confirm authoritative transaction states and calculation rules                    | Count only successfully completed donations        |
| Refunds and reversals       | Define their effect on displayed totals                                           | Do not invent refund-adjusted totals               |
| Multiple currencies         | Confirm whether multiple currencies can exist and whether conversion is supported | Do not silently aggregate currencies               |
| Recurring commitment states | Confirm the supported state model                                                 | Display only verified states                       |
| Recurring payment issues    | Confirm which conditions require donor action                                     | Avoid generic or false alerts                      |
| Recent donation details     | Confirm available transaction fields                                              | Omit unavailable fields rather than inventing them |
| Donation details navigation | Confirm the destination and its access rules                                      | Reuse My Donations                                 |
| Receipt access              | Confirm receipt generation and retrieval behavior                                 | Do not promise unsupported receipt actions         |
| Donor profile               | Confirm available display information                                             | Support missing optional values                    |
| Dashboard data refresh      | Confirm refresh and caching behavior                                              | Do not claim real-time accuracy without support    |
| Analytics                   | Confirm approved event taxonomy                                                   | Treat proposed events as provisional               |

### 20.1 Financial Data Integrity

The following requirements are mandatory:

- The backend is the authoritative source of donation and payment status.
- Financial totals must not be computed from unverified client-side records.
- A recurring commitment must remain distinct from its executed installments.
- A single successful transaction must not be counted more than once.
- Pending or uncertain transactions must not be presented as completed donations.
- Dashboard summaries must remain consistent with the corresponding detailed destinations.

### 20.2 Feature Boundary

This dashboard specification does not establish the existence of:

- Campaign following.
- Saved campaigns.
- Campaign update feeds.
- Donor-to-beneficiary messaging.
- Advanced financial reports.
- Automated recurring-payment recovery.
- Refund management.

Such capabilities require independent product validation and specification before inclusion.

---

## 21. Related References

### Information Architecture

- `02-information-architecture/screen-inventory.md`
- `02-information-architecture/sitemap.md`
- `02-information-architecture/navigation-model.md`

### User Experience and Patterns

- `03-user-experience/user-journeys/`
- `07-patterns-and-templates/dashboard-patterns.md`
- `07-patterns-and-templates/application-shells.md`
- `07-patterns-and-templates/recurring-donation-management.md`
- `07-patterns-and-templates/data-management.md`

### Components

- `06-components/data-display/`
- `06-components/feedback/`
- `06-components/navigation/`

---

**End of specification**
