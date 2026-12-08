# Donor Home — Mobile

**Screen ID:** `JF-MDO-001`  
**Platform:** Native Mobile (iOS and Android)  
**User Access:** Authenticated Donor  
**Priority:** V1  
**Status:** Approved Specification

---

## 1. Purpose

The Donor Home screen is the primary landing destination for authenticated donors.

It provides a concise overview of their giving activity, active recurring contributions, recent donations and situations requiring their attention.

Its primary objectives are to:

- Welcome authenticated donors.
- Provide quick access to the most frequently used donor actions.
- Summarize giving activity over a selected period.
- Present an overview of active recurring contributions.
- Display the five most recent donation transactions.
- Highlight situations requiring donor attention when applicable.
- Provide direct navigation to the relevant donor management screens.

The screen must prioritize clarity, immediate access to important actions and a readable summary of donor activity.

It must not reproduce the full functionality of the detailed donor management screens.

## 2. Entry Points

Donors can access Donor Home through:

- Successful authentication.
- The `Home` destination in the donor bottom navigation.
- Navigation back to the donor home experience from other authenticated destinations when appropriate.

After successful authentication, the application must direct donors to Donor Home.

Unauthenticated users must not access this screen.

## 3. Screen Structure

The screen uses a vertically scrollable layout with the following hierarchy:

1. Welcome Header
2. Quick Actions
3. Attention Required
4. Giving Summary
5. Active Recurring Contributions
6. Recent Donations

The `Attention Required` section is conditional and must only appear when a relevant situation requires donor attention.

The donor bottom navigation remains available according to the rules defined in:

`JF-MOB-001 — Mobile Application Shell`

## 4. Welcome Header

Display a personalized welcome message using the donor's available profile information.

Requirements:

- Display the donor's first name when available.
- Use a general welcome message when the first name is unavailable.
- Keep the header visually lightweight.
- Avoid duplicating navigation elements already provided by the application shell.
- Respect the currently selected application language.

The welcome header must not occupy excessive vertical space.

## 5. Quick Actions

### 5.1 Purpose

Provide direct access to the three primary donor actions.

The following actions must be available:

| Action                         | Destination                            |
| ------------------------------ | -------------------------------------- |
| Make a Donation                | Campaign Discovery (`JF-MOB-002`)      |
| View My Donations              | My Donations (`JF-MDO-004`)            |
| Manage Recurring Contributions | Recurring Contributions (`JF-MDO-006`) |

### 5.2 Presentation

Display the actions in a compact and easily identifiable layout.

Requirements:

- Each action must have a clear label.
- Each action must use an appropriate visual identifier.
- `Make a Donation` must receive primary visual emphasis.
- The other actions must remain clearly accessible without competing with the primary action.
- Interactive areas must be suitable for touch interaction.

### 5.3 Behavior

Selecting an action navigates to its corresponding destination.

`Make a Donation` opens Campaign Discovery rather than immediately initiating a payment.

Donors can then select a campaign and proceed through the donation workflow.

## 6. Attention Required

### 6.1 Visibility

Display this section only when the application identifies a situation requiring the donor's attention.

When no relevant situation exists, the section must be completely omitted.

Do not display empty warning containers or generic attention messages.

### 6.2 Supported Situations

The section may present situations such as:

- A recurring payment requiring attention.
- A payment failure requiring donor intervention.
- Another relevant account or donation-related issue explicitly identified by the application.

Only situations supported by actual application data may be displayed.

The interface must not independently infer that an account or transaction requires attention.

### 6.3 Presentation

Each attention item must provide:

- A clear description of the situation.
- An understandable status or context.
- A relevant action when one is supported.

The presentation must distinguish informational messages from situations requiring action.

### 6.4 Behavior

When an attention item has a supported destination, selecting it must navigate to the relevant screen or workflow.

For example, a recurring payment issue may direct the donor to the corresponding recurring contribution details.

The screen must not offer actions that the underlying application does not support.

## 7. Giving Summary

### 7.1 Purpose

Provide donors with a summary of their recorded giving activity over a selected period.

### 7.2 Presentation

Display:

- Total donation amount for the selected period.
- Applicable currency.
- Period selector.

The period selector must provide the following options:

| Period     | Meaning                                                          |
| ---------- | ---------------------------------------------------------------- |
| This Month | Donations recorded during the current calendar month             |
| This Year  | Donations recorded during the current calendar year              |
| All Time   | Donations recorded across the donor's available donation history |

### 7.3 Behavior

Selecting another period updates the displayed giving summary.

Requirements:

- The selected period must be visually identifiable.
- The total must correspond to the selected period.
- The amount must use the correct currency and formatting.
- The summary must reflect recorded donations rather than future recurring payment commitments.
- The application must use consistent calculation rules across the donor experience.

The summary must not include unexecuted future recurring contributions.

### 7.4 Empty State

When the donor has no recorded donations for the selected period:

- Display a zero-value summary using the appropriate currency.
- Provide a short explanatory message.
- Keep the period selector available.

An empty period must not be presented as a system error.

## 8. Active Recurring Contributions

### 8.1 Purpose

Provide a concise overview of the donor's active recurring contribution commitments.

Detailed recurring contribution management belongs to:

`JF-MDO-006 — Recurring Contributions`

### 8.2 Presentation

Display a compact summary of active recurring contributions.

Each visible contribution must present, when available:

- Campaign name.
- Contribution amount.
- Currency.
- Contribution frequency.
- Relevant active status.

The recurring contribution frequency follows the platform's supported recurring donation configuration.

For the V1 mobile experience, recurring contributions are weekly.

### 8.3 Content Scope

Only active recurring contributions must be included in this section.

Cancelled, completed, failed or otherwise inactive commitments must not be presented as active.

The section must not be used as a replacement for the complete recurring contribution history.

### 8.4 Navigation

Provide access to:

`JF-MDO-006 — Recurring Contributions`

Selecting the section or its navigation action opens the detailed recurring contribution screen.

### 8.5 Empty State

When the donor has no active recurring contributions:

- Display a concise empty-state message.
- Explain that no active recurring contributions are currently available.
- Keep the relevant navigation or donation discovery action accessible when appropriate.

Do not display fabricated recurring contribution items.

## 9. Recent Donations

### 9.1 Purpose

Provide a concise view of the donor's latest donation transactions.

### 9.2 Presentation

Display the five most recent donation transactions.

Each transaction must present, when available:

- Campaign name.
- Donation amount.
- Currency.
- Transaction date.
- Actual transaction status.

The list must be ordered from most recent to oldest according to the transaction date.

### 9.3 Transaction Status

The displayed status must reflect the actual transaction status supplied by the application.

The interface must support the relevant transaction states, including:

- Pending.
- Successful.
- Failed.
- Cancelled.
- Refunded.

Status labels must remain understandable without relying exclusively on color.

A transaction must never be presented as successful before the application confirms its successful status.

### 9.4 Transaction and Recurring Commitment Distinction

Recent Donations represents donation transactions, not recurring contribution commitments.

Requirements:

- A recurring contribution commitment must not be displayed as a completed donation transaction.
- Each executed recurring payment must be represented according to its actual transaction record.
- Future scheduled payments must not appear as completed donations.
- Transaction statuses must remain distinct from recurring contribution statuses.

### 9.5 Navigation

Provide access to:

`JF-MDO-004 — My Donations`

Selecting the navigation action opens the complete donation history.

### 9.6 Empty State

When the donor has no donation transactions:

- Display a concise empty-state message.
- Explain that no donations have been recorded yet.
- Provide a relevant path to Campaign Discovery.

Do not display fabricated transaction records.

## 10. Screen States

### 10.1 Initial Loading

Display an appropriate loading presentation while donor information is retrieved.

Requirements:

- Preserve the overall screen structure.
- Avoid displaying fabricated profile or donation data.
- Use section-level loading indicators when appropriate.

### 10.2 Loaded

Display the available donor information and sections according to the defined rules.

The absence of data in one section must not prevent other sections from being displayed.

### 10.3 Partial Data Availability

When some donor information cannot be retrieved:

- Display successfully retrieved sections.
- Provide appropriate feedback for unavailable sections.
- Avoid replacing unavailable values with fabricated information.
- Preserve access to available donor actions.

### 10.4 Loading Error

When essential donor information cannot be retrieved:

- Display a clear error message.
- Provide a retry action.
- Avoid presenting incomplete information as fully loaded.

Where possible, errors must be isolated to the affected section rather than blocking the entire screen.

### 10.5 Attention Required — Conditional Visibility

The section must appear only when the application supplies at least one relevant attention item.

When no attention item exists, the section must not occupy space.

## 11. Navigation Behavior

Donor Home uses the authenticated donor navigation defined in:

`JF-MOB-001 — Mobile Application Shell`

The primary destinations are:

| Navigation Item | Destination                            |
| --------------- | -------------------------------------- |
| Home            | `JF-MDO-001` — Donor Home              |
| Explore         | `JF-MOB-002` — Campaign Discovery      |
| My Donations    | `JF-MDO-004` — My Donations            |
| Recurring       | `JF-MDO-006` — Recurring Contributions |
| Account         | `JF-MDO-010` — Account Settings        |

The bottom navigation must remain available during normal donor navigation.

The donation workflow follows its dedicated navigation behavior and must not display the donor bottom navigation while the user is completing a donation.

## 12. Responsive and Native Interaction Requirements

The screen targets native iOS and Android applications.

Requirements:

- Respect platform safe areas.
- Support vertical scrolling.
- Use touch-friendly interactive elements.
- Maintain readable typography and sufficient contrast.
- Keep important donor actions easy to access.
- Use compact section layouts appropriate for mobile screens.
- Avoid unnecessary nested cards and excessive visual containers.
- Support different screen dimensions.
- Respect the shared JoyFund design tokens.
- Follow native platform interaction conventions.

The screen must prioritize information hierarchy over decorative visual elements.

## 13. Accessibility

The screen must:

- Provide accessible labels for all interactive actions.
- Expose transaction and recurring contribution statuses as readable text.
- Ensure financial amounts are understandable to assistive technologies.
- Maintain sufficient contrast.
- Support dynamic text sizing where applicable.
- Preserve logical reading order.
- Ensure that touch targets are sufficiently large.
- Communicate attention-required situations through text and visual treatment rather than color alone.

## 14. Functional Boundaries

Donor Home provides a summary and navigation entry points.

It does not:

- Display the complete donation history.
- Provide full recurring contribution management.
- Modify recurring contribution amounts or schedules.
- Cancel recurring contributions.
- Process payments.
- Manage donor profile information.
- Provide campaign-following or campaign-engagement features.
- Expose administrative campaign management functions.

Detailed functionality belongs to the corresponding screens:

- `JF-MDO-004 — My Donations`
- `JF-MDO-006 — Recurring Contributions`
- `JF-MDO-010 — Account Settings`
- `JF-MOB-002 — Campaign Discovery`
- `JF-DON-001 — Guest Donation Workflow`

## 15. Related Specifications

| Reference      | Document / Screen        |
| -------------- | ------------------------ |
| `JF-MOB-001`   | Mobile Application Shell |
| `JF-MOB-002`   | Campaign Discovery       |
| `JF-DON-001`   | Guest Donation Workflow  |
| `JF-MDO-004`   | My Donations             |
| `JF-MDO-006`   | Recurring Contributions  |
| `JF-MDO-010`   | Account Settings         |
| Donor Overview | Web Donor Overview       |

---

**End of Specification**
