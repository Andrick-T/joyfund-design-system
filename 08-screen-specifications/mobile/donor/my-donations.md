# JF-MDO-004 — My Donations

## 1. Purpose

The My Donations screen allows authenticated donors to review their donation transaction history, find specific transactions, inspect transaction details, and access available receipts.

The mobile experience must make transaction information easy to scan and retrieve while maintaining a clear distinction between completed or recorded donation transactions and future recurring contribution payments.

**Screen ID:** `JF-MDO-004`  
**Screen Name:** My Donations  
**Platform:** Native Mobile (iOS and Android)  
**User Role:** Donor  
**Authentication Required:** Yes  
**Priority:** V1

## 2. Entry Points

The screen is accessible through:

- The My Donations destination in the authenticated donor bottom navigation.
- The View My Donations quick action on Donor Home (`JF-MDO-001`).

Unauthenticated users must not access the donor transaction history.

If the donor session is no longer valid, the application must follow the authentication flow and return the user to the appropriate public destination.

## 3. Screen Structure

The screen uses a vertically scrollable layout containing:

1. Screen header.
2. Transaction search.
3. Filter and sorting controls.
4. Transaction history.
5. Load More action when additional transactions are available.

Transactions must be displayed in reverse chronological order by default, with the most recent transactions first.

The interface must prioritize readability and information density appropriate for mobile screens.

Transactions must be presented as compact, clearly separated list rows rather than an unnecessary grid of decorative cards.

## 4. Screen Header

The header contains:

- Screen title: **My Donations**.
- Navigation behavior consistent with the authenticated donor application shell.

The My Donations destination remains selected in the donor bottom navigation.

## 5. Transaction Search

### 5.1 Purpose

Search allows donors to locate transactions associated with a particular campaign.

### 5.2 Interface

A search field must be displayed near the top of the screen.

The field must:

- Accept campaign names or relevant campaign-title keywords.
- Support clearing the current query.
- Provide an appropriate empty-query state.
- Update the displayed results according to the search query.

Search must operate on the transaction history available to the application.

### 5.3 Interaction

When the donor enters a search query, the transaction list must reflect matching results.

Clearing the search query restores the transaction list according to the active filters and sorting order.

Search and filters must work together rather than independently replacing each other's state.

## 6. Filters

### 6.1 Purpose

Filters allow donors to narrow their transaction history.

### 6.2 Interface

A filter control opens a native bottom sheet containing the available filtering options.

The bottom sheet provides:

- Transaction status.
- Transaction period.
- Apply action.
- Reset filters action.

An active-filter indication must be visible on the main screen.

### 6.3 Transaction Status

The available status filters are:

- Pending
- Successful
- Failed
- Cancelled
- Refunded

The interface must use the transaction status returned by the backend.

It must not infer or manufacture transaction statuses.

### 6.4 Transaction Period

The donor can narrow the transaction history using a period filter.

The available period options must follow the existing platform filtering capabilities.

The mobile interface must not introduce unsupported date-range rules or filtering criteria.

### 6.5 Reset Filters

The Reset Filters action clears the selected filter criteria.

Resetting filters must not unintentionally clear the search query unless the existing interaction explicitly indicates that both are being reset.

### 6.6 Filter Behavior

Applying filters updates the displayed transaction list.

The selected filters must remain visible and identifiable while active.

If no transactions match the selected criteria, the application must display the appropriate no-results state.

## 7. Sorting

### 7.1 Default Sorting

Transactions are displayed with the most recent transaction first.

### 7.2 Available Sorting Options

The sorting selector provides:

- Newest First
- Oldest First

### 7.3 Interaction

The sorting selector opens a native selection interface.

The currently selected sorting option must be identifiable.

Changing the sorting option updates the transaction list without clearing the active search query or filters.

Sorting by transaction amount is not included in V1.

## 8. Transaction List

### 8.1 Presentation

Transactions are displayed in a vertical chronological list.

Each transaction row must contain:

- Campaign name.
- Donation amount and currency.
- Transaction date.
- Transaction status.

The information must remain readable on different mobile screen sizes.

Long campaign names must be handled without causing horizontal overflow or disrupting the alignment of the transaction information.

### 8.2 Transaction Status

The transaction status must be displayed clearly.

The supported statuses are:

| Status     | Meaning                                     |
| ---------- | ------------------------------------------- |
| Pending    | Transaction is awaiting a confirmed outcome |
| Successful | Transaction has been successfully completed |
| Failed     | Transaction was unsuccessful                |
| Cancelled  | Transaction was cancelled                   |
| Refunded   | Transaction was refunded                    |

The application must reflect the actual transaction status returned by the backend.

Color, text, and other visual indicators may be used together, but color must not be the only means of communicating a transaction status.

### 8.3 Transaction Selection

Selecting a transaction opens its dedicated Donation Details screen.

The selected transaction must be identifiable by its actual backend transaction record.

The application must not treat a recurring contribution itself as an individual transaction.

## 9. Donation Details

### 9.1 Purpose

The Donation Details screen provides additional information about a selected donation transaction.

It is a dedicated secondary screen accessible from the My Donations list.

### 9.2 Displayed Information

The screen displays the following information when available:

- Campaign concerned.
- Donation amount.
- Currency.
- Transaction date.
- Transaction status.
- Transaction reference.
- Payment method.
- Other relevant transaction information explicitly provided by the system.

Information that is unavailable must not be fabricated or represented using misleading placeholder values.

### 9.3 Transaction Status

The transaction status must remain consistent with the backend record.

The details screen must not independently determine whether a payment is successful, pending, failed, cancelled, or refunded.

### 9.4 Navigation

The donor must be able to return to My Donations.

Returning to the history must preserve:

- Search query.
- Active filters.
- Sorting preference.
- Previously loaded transaction list.
- Scroll position, where supported by the navigation implementation.

## 10. Receipts

### 10.1 Availability

A receipt action must only be displayed when an actual receipt is available for the selected transaction.

The interface must not display receipt actions for transactions without an available receipt.

### 10.2 Interaction

Depending on the supported receipt format and platform capabilities, the donor can:

- View the receipt using an appropriate document viewer.
- Download or save the receipt.
- Share the receipt using the native sharing interface when supported.

The interface must provide clear feedback if a receipt cannot be opened or retrieved.

### 10.3 Functional Boundaries

The application must not generate fictional receipts or present an unavailable receipt as downloadable.

Receipt availability must be determined using the actual information supplied by the backend.

## 11. Recurring Contribution Transactions

My Donations displays individual donation transactions, including transactions generated by recurring contributions.

Each executed recurring payment must appear as an individual transaction when recorded by the backend.

The screen must not display:

- Future scheduled payments as completed donations.
- Recurring contribution commitments as individual transactions.
- Estimated future donation totals as recorded donations.

Recurring contribution management remains within:

`JF-MDO-006 — Recurring Contributions`

This distinction must remain consistent across Donor Home, My Donations, and Recurring Contributions.

## 12. Pagination

### 12.1 Loading Strategy

The transaction history uses progressive loading with an explicit **Load More** action.

Infinite scrolling is not used in V1.

### 12.2 Interaction

When additional transactions are available, the Load More action appears after the currently displayed transaction list.

Selecting it retrieves the next available set of transactions.

The application must:

- Preserve transactions already displayed.
- Append newly retrieved transactions to the existing list.
- Prevent duplicate transaction entries.
- Maintain the active search, filter, and sorting context.
- Display a loading indicator while additional transactions are being retrieved.

### 12.3 Pagination Completion

When no additional transactions are available, the Load More action must no longer be displayed.

The interface must not imply that more transactions are available when the backend indicates that the history has been fully loaded.

## 13. Screen States and Error Handling

### 13.1 Loading

While the initial transaction history is being retrieved, the application displays an appropriate loading state.

The interface must avoid displaying misleading transaction information before the data is available.

### 13.2 Transactions Available

When transactions are available, the screen displays the transaction list with the default sorting order and the available search, filtering, and sorting controls.

### 13.3 No Donations Yet

When the donor has no recorded donation transactions, the screen displays an empty state explaining that no donations are currently available.

The empty state must not be confused with a search or filter result containing no matches.

### 13.4 No Matching Results

When the active search query or filters return no matching transactions, the screen displays a contextual empty state.

The donor must be able to modify or clear the search and filters.

### 13.5 Loading More Transactions

When additional transactions are being retrieved, the Load More action must display an appropriate loading indicator.

Existing transactions must remain visible and accessible.

### 13.6 Error

If the initial transaction history cannot be retrieved, the application displays a clear error message and provides an appropriate retry action.

If loading additional transactions fails:

- Previously loaded transactions remain visible.
- The application displays an appropriate error message.
- The donor can retry loading additional transactions.

An error affecting one additional page must not erase the transaction history already loaded.

### 13.7 Partial Data

If some secondary transaction information is unavailable, the application must continue displaying the information that can be retrieved successfully.

Unavailable information must not be replaced with invented values.

The availability of a transaction record must not be confused with the availability of all its supplementary details.

## 14. Navigation

| Destination             | Navigation Behavior                            |
| ----------------------- | ---------------------------------------------- |
| My Donations            | Accessible through the donor bottom navigation |
| Donation Details        | Opens when a transaction is selected           |
| Receipt Viewer          | Opens when a receipt is available              |
| Donor Home              | Accessible through the donor bottom navigation |
| Recurring Contributions | Accessible through the donor bottom navigation |

The donor bottom navigation remains available on the main My Donations screen.

The Donation Details screen must preserve the donor application shell and provide a clear back-navigation path.

The application must restore the previous history context when the donor returns from transaction details or receipt viewing.

## 15. Native Mobile Requirements

The implementation must follow native iOS and Android interaction conventions.

- Use a vertically scrollable transaction list.
- Use native bottom sheets for filtering.
- Use native selection interfaces for sorting.
- Provide clear visual differentiation between transaction information and status.
- Use appropriate loading indicators for initial and progressive loading.
- Preserve list context when navigating to transaction details.
- Use native document viewing or sharing capabilities where supported.
- Respect safe areas and platform navigation behavior.
- Ensure touch targets are sufficiently large.
- Handle long campaign names and transaction references without horizontal overflow.

The layout must adapt to different mobile screen sizes without requiring horizontal scrolling.

## 16. Accessibility

The screen must support:

- Screen-reader identification of transaction rows and their relevant information.
- Accessible labels for search, filters, sorting, and pagination controls.
- Clear identification of transaction statuses.
- Sufficient text and control contrast.
- Appropriate touch-target dimensions.
- Accessible loading and error feedback.
- Meaningful descriptions for receipt actions.
- Predictable keyboard and focus behavior where applicable.

Color must not be the only indicator of transaction status.

## 17. Functional Boundaries

The V1 My Donations screen includes:

- Viewing recorded donation transactions.
- Searching transactions by campaign name or title keywords.
- Filtering by supported transaction statuses.
- Filtering by transaction period.
- Sorting by newest or oldest first.
- Progressive transaction loading.
- Viewing individual transaction details.
- Accessing receipts when available.
- Displaying individual transactions generated by recurring contributions.

The screen does not include:

- Management of recurring contribution commitments.
- Future scheduled payments presented as completed donations.
- Sorting by donation amount.
- Fabricated transaction information or receipt availability.
- Transaction status inference independent of backend data.
- Additional filtering criteria not supported by the platform.

All displayed transaction information must reflect actual backend records.

## 18. Related Specifications

| Specification               | Reference                                    |
| --------------------------- | -------------------------------------------- |
| Mobile Application Shell    | `mobile/application-shell.md`                |
| Donor Home                  | `mobile/donor/donor-home.md`                 |
| Recurring Contributions     | `mobile/donor/recurring-contributions.md`    |
| Campaign Discovery          | `mobile/public/campaign-discovery.md`        |
| Campaign Details            | `mobile/public/campaign-details.md`          |
| Guest Donation Workflow     | `mobile/donation/guest-donation-workflow.md` |
| Web My Donations            | `JF-DAC-002 — My Donations`                  |
| Web Recurring Contributions | `JF-DAC-004 — Recurring Contributions`       |
