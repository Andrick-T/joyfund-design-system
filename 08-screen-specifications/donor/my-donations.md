# My Donations — Screen Specification

**Document ID (Web):** `JF-DAC-002`  
**Document ID (Mobile):** `JF-MDO-004`  
**Classification:** `PAGE`  
**Workspace:** Donor Workspace  
**Access:** Authenticated Donor  
**Platforms:** Web and Native Mobile  
**Languages:** French and English  
**Status:** Specification Draft  
**Version:** 1.0.0

---

## 1. Purpose

My Donations provides authenticated donors with a consolidated view of their donation history.

It allows donors to review past and current donation transactions, locate a specific contribution, inspect its details, and access an associated receipt when one is available.

The experience must provide reliable financial information without confusing donation transactions with recurring commitments or treating unconfirmed payment operations as completed donations.

My Donations is a shared functional destination across Web and Native Mobile. Its information architecture and business rules remain consistent, while its presentation and navigation adapt to each platform.

## 2. Product Principles

The experience must follow these principles:

- **Financial accuracy:** Display transaction information based on authoritative backend data.
- **Clear transaction status:** Distinguish pending, successful, failed, cancelled, and refunded transactions.
- **Traceability:** Provide access to available transaction references and relevant details.
- **Transparency:** Do not hide identifiable payment attempts merely because they were unsuccessful.
- **Separation of concerns:** Keep recurring commitments separate from their individual executed payment transactions.
- **Privacy:** Expose only information the authenticated donor is authorized to access.
- **Platform adaptation:** Use a structured, data-oriented Web presentation and a native task-oriented Mobile presentation.
- **Continuity:** Preserve the donor's list context when navigating to and returning from a donation's details.

## 3. Entry Points and Navigation

### 3.1 Primary Entry Points

My Donations can be accessed through:

- Donor Workspace primary navigation on Web.
- Donor Home quick action.
- Native Mobile Donor navigation.
- Donor Home quick action on Mobile.

### 3.2 Navigation Behaviour

My Donations is a standalone destination within the authenticated Donor Workspace.

Selecting a donation opens its details as a contextual subview of My Donations.

Donation Details is not an independent page or a separate navigation destination.

The donor must be able to return to the donation history without losing the current list context.

### 3.3 Access Requirements

- The donor must be authenticated.
- The backend must enforce ownership of the requested donation records.
- A donor must never access another donor's transaction details by manipulating a URL, identifier, or client-side state.
- Expired sessions must follow the shared Session Expired system state.

## 4. Functional Scope

My Donations includes the following functional areas:

1. Donation History.
2. Search.
3. Filtering.
4. Sorting.
5. Donation Details.
6. Receipt Access, when available.

The screen does not provide donation creation, recurring commitment management, payment cancellation, or refund initiation.

Those actions belong to their respective workflows or remain outside the scope of the current experience.

## 5. Donation History

### 5.1 Purpose

The Donation History presents the donor's identifiable donation-related payment transactions in a chronological list.

It must provide visibility into completed contributions and identifiable payment attempts without implying that every listed operation represents a successfully completed donation.

### 5.2 Included Records

The history may include:

- Successful donation transactions.
- Pending payment transactions.
- Failed payment transactions.
- Cancelled payment transactions.
- Fully refunded transactions.
- Partially refunded transactions.

The backend must provide an identifiable transaction record before an operation is included in the history.

The interface must not create artificial transaction records from unverified client-side events, payment redirects, or incomplete payment attempts.

### 5.3 Transaction and Donation Distinction

A donation transaction represents an individual payment operation associated with a contribution.

Recurring Contributions represents the donor's ongoing recurring commitment.

Each successfully executed recurring payment may appear as an individual transaction in My Donations.

The recurring commitment itself must not be duplicated as a donation transaction.

Future scheduled payments must not appear as completed donations.

### 5.4 Information Displayed

Each history item must display the following information when available:

| Information    | Description                                      |
| -------------- | ------------------------------------------------ |
| Campaign       | Campaign associated with the contribution        |
| Amount         | Transaction amount                               |
| Currency       | Authoritative transaction currency               |
| Date           | Relevant transaction date                        |
| Donation Type  | One-time or Recurring                            |
| Payment Status | Authoritative transaction status                 |
| Payment Method | Payment method, when available                   |
| Details Action | Opens the corresponding Donation Details subview |

The amount and currency must always be presented together.

The interface must not infer a transaction currency from the donor's location, language, or device settings.

### 5.5 Date Presentation

The history must display a meaningful transaction date.

The implementation must distinguish between:

- Transaction creation date.
- Payment confirmation date.

Where both dates are available and materially different, the details view must make the distinction explicit.

The list may use the most relevant authoritative transaction date for chronological ordering, subject to backend confirmation.

Dates must follow the selected application locale and timezone presentation rules.

### 5.6 Status Presentation

The following transaction statuses may be displayed when supported by the backend:

| Status             | Meaning                                     |
| ------------------ | ------------------------------------------- |
| Pending            | Payment outcome has not yet been confirmed  |
| Successful         | Payment has been authoritatively confirmed  |
| Failed             | Payment failure has been confirmed          |
| Cancelled          | The payment operation was cancelled         |
| Refunded           | The transaction was fully refunded          |
| Partially Refunded | Part of the transaction amount was refunded |

The interface must:

- Use the shared Status Indicators component.
- Display a clear text label alongside any visual status indicator.
- Avoid relying on colour alone.
- Never infer success from a payment provider redirect or client-side event.
- Never represent an unknown payment outcome as a confirmed failure.
- Avoid presenting pending transactions as completed donations.

If the backend introduces additional transaction statuses, they must be reviewed and mapped explicitly before being exposed in this screen.

## 6. Search

### 6.1 Purpose

Search allows donors to locate a specific donation-related transaction within their history.

### 6.2 Searchable Information

The initial implementation must support:

- Campaign name.
- Transaction reference.

Search must not expose information belonging to other donors.

### 6.3 Search Behaviour

- Search is case-insensitive.
- Search supports partial matching where supported by the underlying search implementation.
- Leading and trailing whitespace must be ignored.
- Search can be combined with active filters.
- Search results must reflect the current filter and sorting criteria.
- Clearing the search query must restore the results matching the remaining criteria.

No autocomplete or predictive search interface is required for the initial implementation.

### 6.4 Platform Behaviour

**Web**

- Display search in the main history toolbar.
- Apply search dynamically with a short debounce.
- Keep the search field visible while browsing the history.

**Native Mobile**

- Provide a native search interaction appropriate to the available screen space.
- Preserve the query when opening and returning from Donation Details.
- Avoid requiring a separate full-screen search destination.

## 7. Filtering

### 7.1 Available Filters

The initial implementation must support three filter dimensions:

| Filter         | Options                                |
| -------------- | -------------------------------------- |
| Donation Type  | All, One-time, Recurring               |
| Payment Status | All and available transaction statuses |
| Date Range     | Custom date range                      |

Filter options must be based on supported transaction data.

The interface must not expose statuses that the backend does not support.

### 7.2 Donation Type

The Donation Type filter distinguishes:

- One-time donations.
- Recurring donation transactions.

A recurring transaction represents an individual payment associated with a recurring commitment, not the commitment itself.

### 7.3 Payment Status

The Payment Status filter allows donors to narrow their history by transaction outcome.

The available options must reflect the statuses supported by the platform.

`All` must be available to remove the status restriction.

### 7.4 Date Range

The Date Range filter allows donors to select a custom start and end date.

The interface must:

- Clearly communicate the selected period.
- Prevent invalid date ranges.
- Use consistent timezone and date interpretation rules.
- Allow the donor to clear the date restriction.

The implementation must not introduce unsupported preset periods as mandatory options.

### 7.5 Filter Combination

All filters must be combinable.

For example, a donor must be able to display recurring transactions with a successful payment status within a selected date range.

Search, filters, and sorting must work together.

### 7.6 Filter Reset

The interface must provide a clear way to reset active filters.

Resetting filters must not unexpectedly clear the search query unless the action is explicitly labelled and documented as a complete reset.

When all criteria are cleared, the history returns to its default state.

### 7.7 Platform Behaviour

**Web**

- Display the relevant filters in the main history toolbar or filter area.
- Do not require a filter drawer for the initial implementation.
- Make active criteria visible.
- Provide an explicit reset action.

**Native Mobile**

- Use a native secondary filter interaction appropriate to the platform.
- Clearly indicate when filters are active.
- Provide an explicit apply or confirmation action where the interaction requires one.
- Preserve active criteria when navigating to Donation Details.

## 8. Sorting

### 8.1 Available Options

| Option       | Behaviour                             |
| ------------ | ------------------------------------- |
| Newest First | Most recent transactions appear first |
| Oldest First | Oldest transactions appear first      |

### 8.2 Default Behaviour

`Newest First` is the default sorting option.

Sorting must use an authoritative transaction date.

Where multiple transactions share the same date or timestamp, the implementation must use a deterministic secondary ordering rule.

The exact secondary ordering field must be defined by the backend/data contract.

### 8.3 Sorting and Filtering

Sorting must remain compatible with search and all active filters.

Changing sorting must not clear the current search query or filter selections.

## 9. Donation Details

### 9.1 Purpose

Donation Details provides a structured view of an individual transaction selected from Donation History.

It gives donors access to relevant financial and campaign information without creating a separate page or independent navigation destination.

### 9.2 Information Displayed

The details view must display the following information when available:

| Information           | Description                                             |
| --------------------- | ------------------------------------------------------- |
| Campaign              | Campaign associated with the donation                   |
| Campaign Context      | Relevant campaign identification or summary             |
| Amount                | Transaction amount                                      |
| Currency              | Authoritative transaction currency                      |
| Donation Type         | One-time or Recurring                                   |
| Transaction Date      | Date the transaction was created                        |
| Confirmation Date     | Date payment was confirmed, when distinct and available |
| Payment Status        | Current authoritative transaction status                |
| Payment Method        | Payment method, when available                          |
| Transaction Reference | Unique transaction reference, when available            |
| Refund Information    | Relevant refund amount and status, when applicable      |
| Receipt Access        | Receipt action, only when a receipt is available        |

The details view must not expose card numbers, mobile money PINs, provider credentials, or other sensitive payment information.

### 9.3 Transaction Status Changes

The transaction status displayed in Donation Details must reflect the latest authoritative information available from the backend.

When a transaction is pending or its outcome is uncertain:

- The interface must communicate that confirmation is still pending or unavailable.
- It must not claim that the donation was successful.
- It must not automatically classify the transaction as failed.
- It must not encourage a duplicate payment merely because confirmation was delayed.

If the transaction status changes while the donor is viewing its details, the interface may refresh the displayed information when updated backend data becomes available.

### 9.4 Refund Information

When a transaction has been fully or partially refunded, the details view must display the relevant refund information supported by the backend.

At minimum, where available, this includes:

- Refund status.
- Refunded amount.
- Relevant refund date.

The original transaction amount must remain distinguishable from the refunded amount.

The interface must not imply that a recurring commitment was cancelled simply because one of its payment transactions was refunded.

### 9.5 Navigation Behaviour

**Web**

Donation Details may be displayed as a contextual detail view within the My Donations destination.

The implementation may use a suitable detail panel or equivalent layout, provided that:

- The history remains the parent destination.
- The donor can return to the list.
- The list context is preserved.
- The interaction does not create an unnecessary independent page.

**Native Mobile**

Donation Details must use native navigation appropriate to the platform.

The donor must be able to return to Donation History using the platform's expected navigation behaviour.

### 9.6 Context Preservation

When returning from Donation Details, the application must preserve:

- Search query.
- Active filters.
- Sorting option.
- Current pagination or loaded-history position.
- Scroll position, where technically supported.

The donor should return to the same logical position in the history rather than being forced to restart the browsing process.

## 10. Receipt Access

### 10.1 General Behaviour

Receipt access is available only when an associated receipt has been generated and made accessible by the platform.

The interface must not display an active receipt action when no receipt is available.

### 10.2 Receipt Availability

The implementation must distinguish between:

- Receipt available.
- Receipt not yet available.
- Receipt unavailable.

The exact receipt generation and delivery mechanisms depend on the platform's receipt capabilities and backend contract.

### 10.3 Receipt Interaction

When a receipt is available, the donor may access it through a clearly labelled action in Donation Details.

The action may open or retrieve the receipt through the supported platform mechanism.

The interface must:

- Avoid exposing receipt documents to unauthorized users.
- Verify donor ownership and access permissions.
- Provide appropriate loading and error feedback.
- Avoid assuming that a receipt is downloadable if the backend only supports another access method.

Receipt delivery channels and document formats remain subject to implementation validation.

## 11. Web Layout

The Web experience must prioritize information density, clarity, and efficient transaction review.

### 11.1 Main Structure

The Web destination should include:

1. Page title: My Donations.
2. Optional concise explanatory text.
3. Search field.
4. Filter controls.
5. Sorting control.
6. Donation History table or structured list.
7. Pagination.
8. Donation Details contextual subview.

### 11.2 History Presentation

Use a structured table or equivalent data-oriented list rather than a grid of generic donation cards.

The layout must support efficient comparison of transaction information.

The table should use the following logical columns:

- Campaign.
- Amount.
- Date.
- Donation Type.
- Payment Status.
- Payment Method, when available.
- Actions.

The exact column visibility and responsive behaviour may adapt to available viewport width.

Where horizontal space is limited, secondary information may be moved into the Donation Details subview rather than making the table difficult to read.

### 11.3 Pagination

Web must use conventional pagination.

The interface must provide:

- Previous.
- Page numbers or an appropriate compact page selector.
- Next.
- Current page indication.
- Disabled states for unavailable navigation actions.

Pagination must work with the active search, filters, and sorting criteria.

Changing search or filter criteria must return the history to the first result page.

The implementation must not silently display inconsistent page results after a query change.

### 11.4 Responsive Behaviour

The Web experience must adapt to desktop, tablet, and mobile-width browser layouts.

At narrower widths:

- Preserve access to the main transaction information.
- Avoid forcing unnecessary horizontal scrolling.
- Keep search and filtering accessible.
- Use a compact table or structured list where appropriate.
- Keep Donation Details usable without compromising the history context.

The mobile-width Web experience is not a replacement for the Native Mobile implementation.

## 12. Native Mobile Layout

The Native Mobile experience must prioritize readability, quick review, and touch-friendly navigation.

### 12.1 Main Structure

The Native Mobile destination should include:

1. Screen title: My Donations.
2. Search interaction.
3. Filter access.
4. Sorting access.
5. Donation History.
6. Donation Details native subview.

### 12.2 Transaction List

Transactions must be presented as native list items rather than a desktop-style table.

Each item should prioritize:

- Campaign name.
- Amount and currency.
- Transaction date.
- Payment status.
- Donation type.

Payment method and other secondary information may be displayed in the details view.

Each list item must provide a clear, accessible interaction target for opening Donation Details.

### 12.3 Incremental Loading

Native Mobile must use incremental loading, such as a Load More interaction or an equivalent native pattern.

The implementation must:

- Load additional records without replacing the existing list.
- Preserve already loaded items.
- Prevent duplicate records.
- Display loading feedback when additional records are requested.
- Handle failures without unnecessarily discarding previously loaded results.
- Preserve the donor's current position when returning from Donation Details.

The exact loading batch size must be determined by performance and backend pagination requirements.

### 12.4 Native Navigation

Donation Details must be opened through native navigation.

Returning to My Donations must restore the previous browsing context whenever the application session and underlying data state permit it.

## 13. Loading and Data Refresh

### 13.1 Initial Loading

When the history is first requested, display an appropriate loading state using the shared Loading States component.

The loading presentation must not imply that the history is empty before the request has completed.

### 13.2 Refresh

The screen may refresh transaction information when the donor re-enters the destination or explicitly requests a refresh.

The application must use authoritative backend data.

A refresh must not unnecessarily discard the current search, filters, sorting, or browsing context.

### 13.3 Pending Transactions

Pending transactions must remain distinguishable from successful transactions.

If a payment confirmation is delayed, the interface must communicate the pending or uncertain state rather than presenting an unsupported final outcome.

### 13.4 Data Consistency

When refreshed information changes the status or other relevant attributes of a transaction:

- Update the affected transaction.
- Preserve the donor's current context where possible.
- Avoid duplicate transaction entries.
- Maintain deterministic ordering.

## 14. UI States

The screen must support the following states.

| State               | Expected Behaviour                                                                                   |
| ------------------- | ---------------------------------------------------------------------------------------------------- |
| Initial Loading     | Display loading feedback while the history is retrieved                                              |
| History Available   | Display the transaction history                                                                      |
| No Donations Yet    | Explain that no donation transactions are available and offer a relevant route to campaign discovery |
| No Search Results   | Explain that the current search returned no matching transactions                                    |
| No Filter Results   | Explain that no transactions match the selected filters                                              |
| No Combined Results | Explain that no transactions match the current search and filter combination                         |
| Details Loading     | Display loading feedback while selected transaction details are retrieved                            |
| Details Unavailable | Explain that the selected transaction details cannot currently be displayed                          |
| Receipt Unavailable | Communicate that no accessible receipt is currently available                                        |
| Retrieval Error     | Display an appropriate error and retry action                                                        |
| Network Unavailable | Communicate the connection problem and provide recovery guidance                                     |
| Stale Data          | Indicate when displayed information may need refreshing, where appropriate                           |
| Session Expired     | Follow the shared Session Expired system state                                                       |
| Access Denied       | Prevent unauthorized access and follow the shared Access Denied state                                |

### 14.1 Empty History

When the donor has no identifiable donation transactions:

- Display a clear empty-state message.
- Explain that donations will appear here when records become available.
- Provide an Explore Campaigns action when appropriate.

The empty history state must not be confused with a retrieval error or loading state.

### 14.2 Search and Filter Empty States

The interface must distinguish between:

- No transactions in the donor's history.
- No transactions matching the search query.
- No transactions matching selected filters.
- No transactions matching both search and filters.

Where appropriate, provide a clear action to remove the relevant search or filter criteria.

### 14.3 Error Recovery

When a request fails:

- Preserve the existing history if usable data is already available.
- Provide a retry action.
- Avoid converting an unknown transaction outcome into a failed payment status.
- Avoid creating duplicate payment actions or encouraging duplicate donations.

## 15. Accessibility

The experience must comply with the project's accessibility standards.

Requirements include:

- Semantic headings and appropriate page structure.
- Accessible table headers and row relationships on Web.
- Screen-reader labels for transaction items and actions.
- Meaningful text labels for transaction statuses.
- Sufficient contrast for text and interactive elements.
- Keyboard navigation for all Web interactions.
- Visible keyboard focus.
- Accessible search and filter controls.
- Accessible date-range selection.
- Appropriate touch target sizes on Native Mobile.
- Screen-reader support for native navigation and transaction details.
- Clear feedback when loading, errors, or transaction status changes occur.
- No reliance on colour alone to communicate financial status.

Amounts, currencies, dates, and transaction references must remain understandable when read by assistive technologies.

## 16. Localization and Internationalization

The screen must support French and English.

All user-facing content must use the project's internationalization system.

This includes:

- Page and screen titles.
- Search placeholder and labels.
- Filter labels and options.
- Sorting labels.
- Transaction type labels.
- Payment status labels.
- Date labels.
- Empty-state messages.
- Error messages.
- Loading messages.
- Receipt actions.
- Navigation actions.
- Accessibility labels.

### 16.1 Financial Formatting

Amounts must follow appropriate locale-aware number formatting while preserving the authoritative transaction currency.

The application must not convert historical transaction amounts merely because the donor changes the interface language.

### 16.2 Date Formatting

Dates must follow the selected locale and the application's timezone presentation rules.

The underlying transaction timestamp must remain authoritative.

### 16.3 Campaign Content

Campaign names and descriptions must use the available localized content.

If a translation is unavailable, apply the project's documented fallback behaviour.

The interface must not invent translations or alter the authoritative campaign identity.

## 17. Privacy and Security

My Donations contains private financial information and must follow the platform's security and privacy principles.

Requirements include:

- Require authenticated donor access.
- Enforce transaction ownership on the backend.
- Validate access to transaction details independently of the history request.
- Validate receipt access independently of the client interface.
- Never rely exclusively on hidden buttons or client-side role checks.
- Avoid exposing sensitive payment credentials or full payment instrument details.
- Avoid including sensitive financial information in push notifications.
- Avoid placing unnecessary transaction details in URLs.
- Ensure logout and session expiration prevent further access to protected information.
- Follow applicable data retention and privacy policies.

A donor must not be able to access another donor's donation history or transaction details through direct API requests, modified identifiers, or manipulated navigation state.

## 18. Analytics and Product Events

The following events may be tracked to understand the usage and quality of My Donations:

| Event                        | Purpose                             |
| ---------------------------- | ----------------------------------- |
| `my_donations_viewed`        | Track entry into My Donations       |
| `donation_history_loaded`    | Track successful history retrieval  |
| `donation_search_used`       | Understand search adoption          |
| `donation_filter_applied`    | Understand filter usage             |
| `donation_sort_changed`      | Understand sorting behaviour        |
| `donation_details_viewed`    | Track access to transaction details |
| `donation_receipt_accessed`  | Track receipt access attempts       |
| `donation_history_load_more` | Track incremental loading on Mobile |
| `donation_history_error`     | Monitor history retrieval failures  |

Analytics must not include unnecessary personal information, payment credentials, or sensitive transaction details.

Transaction references and donor identifiers must not be exposed in analytics payloads unless explicitly authorized by the platform's privacy and analytics policies.

## 19. Acceptance Criteria

The implementation is acceptable when all the following conditions are met.

### 19.1 Access and Ownership

- [ ] Only authenticated donors can access My Donations.
- [ ] Donors can only retrieve their own transaction records.
- [ ] Backend authorization protects history, details, and receipt access independently.
- [ ] Session expiration and access denial use shared system states.

### 19.2 Donation History

- [ ] The history displays identifiable donation-related transactions.
- [ ] Successful, pending, failed, cancelled, refunded, and partially refunded transactions are displayed when supported and available.
- [ ] Transaction amounts are displayed with their authoritative currencies.
- [ ] Donation type is distinguishable.
- [ ] Transaction status is clearly communicated.
- [ ] Recurring commitments are not duplicated as individual payment transactions.
- [ ] Executed recurring payments can appear as individual transactions.
- [ ] Future scheduled payments are not presented as completed donations.

### 19.3 Search, Filters, and Sorting

- [ ] Search supports campaign names and transaction references.
- [ ] Search can be combined with filters.
- [ ] Donation Type filtering works.
- [ ] Payment Status filtering works.
- [ ] Custom Date Range filtering works.
- [ ] Newest First is the default sorting option.
- [ ] Oldest First is available.
- [ ] Resetting filters restores the appropriate history results.
- [ ] Changing search or filters resets Web pagination to the first page.
- [ ] Search, filters, and sorting remain consistent across the result set.

### 19.4 Donation Details

- [ ] Selecting a transaction opens its details.
- [ ] Details display available authoritative transaction information.
- [ ] Payment method and transaction reference are displayed only when available.
- [ ] Refund information is displayed when applicable and supported.
- [ ] Pending or uncertain transactions are not presented as confirmed failures or successes.
- [ ] Returning to the history preserves the donor's browsing context.

### 19.5 Receipt Access

- [ ] Receipt access is available only when an associated receipt exists and is accessible.
- [ ] Receipt access is independently protected by backend authorization.
- [ ] Receipt retrieval errors are handled appropriately.
- [ ] The interface does not promise unsupported download or delivery capabilities.

### 19.6 Platform Behaviour

- [ ] Web uses a structured table or equivalent data-oriented list.
- [ ] Web supports conventional pagination.
- [ ] Native Mobile uses a native transaction list.
- [ ] Native Mobile supports incremental loading.
- [ ] Donation Details uses appropriate platform navigation.
- [ ] The screen remains usable across supported viewport sizes and device configurations.

### 19.7 Quality

- [ ] Loading, empty, error, network, and access states are implemented.
- [ ] French and English are supported.
- [ ] Amounts, currencies, and dates are correctly localized.
- [ ] Accessibility requirements are satisfied.
- [ ] Sensitive payment information is not exposed.
- [ ] Analytics do not collect unnecessary personal or financial information.

## 20. Dependencies and Validation Boundaries

The following dependencies must be confirmed during product and technical implementation.

| Dependency               | Validation Required                                             |
| ------------------------ | --------------------------------------------------------------- |
| Transaction Data Model   | Confirm authoritative fields and relationships                  |
| Transaction Status Model | Confirm supported statuses and status transitions               |
| Donation Type            | Confirm how one-time and recurring transactions are identified  |
| Transaction Date         | Confirm authoritative date fields and ordering rules            |
| Payment Method           | Confirm which safe payment method information can be exposed    |
| Transaction Reference    | Confirm availability and uniqueness                             |
| Refund Data              | Confirm full and partial refund representation                  |
| Search Capability        | Confirm server-side search support and searchable fields        |
| Filtering                | Confirm backend support for type, status, and date range        |
| Pagination               | Confirm Web pagination and Mobile incremental loading contracts |
| Transaction Details      | Confirm available detail fields and retrieval mechanism         |
| Receipt Generation       | Confirm receipt creation, availability, and access mechanisms   |
| Localization             | Confirm campaign translation and fallback behaviour             |
| Analytics                | Confirm approved event payloads and privacy requirements        |

### 20.1 Financial Data Authority

The backend is the source of truth for transaction amounts, currencies, dates, statuses, refunds, and references.

The frontend must not independently infer or recalculate authoritative financial outcomes.

### 20.2 Payment Provider Reconciliation

Payment operations may remain pending or uncertain after an interrupted payment flow.

The screen must rely on backend-confirmed transaction status and the platform's payment reconciliation process.

A timeout, failed redirect, or interrupted client session must not automatically be treated as a failed payment.

### 20.3 Receipt Capabilities

The screen specification defines receipt access as a conditional capability.

Receipt generation, delivery channels, file formats, and storage mechanisms must be confirmed before implementation.

### 20.4 Search and Pagination Contracts

Search, filtering, sorting, and pagination must operate consistently across the complete eligible transaction dataset.

The implementation must avoid filtering or sorting only the currently loaded subset when the backend provides a larger paginated result set.

The exact API contract and pagination strategy remain implementation dependencies.

## 21. Out of Scope

The following capabilities are explicitly excluded from this screen specification:

- Creating a new donation.
- Editing an existing donation transaction.
- Cancelling a completed payment.
- Initiating a refund request.
- Managing recurring commitments.
- Editing recurring contribution amounts or frequency.
- Cancelling recurring commitments.
- Displaying future scheduled recurring payments as completed donations.
- Displaying another donor's transaction history.
- Exposing full payment credentials or sensitive payment instrument information.
- Managing campaign subscriptions or followed campaigns.
- Providing financial statements or tax documentation unless separately approved.
- Introducing unsupported payment status categories.
- Defining receipt generation or delivery infrastructure.

Relevant recurring commitment actions belong to the Recurring Contributions destination.

## 22. Related References

- `02-information-architecture/screen-inventory.md`
- `02-information-architecture/sitemap.md`
- `02-information-architecture/navigation-model.md`
- `03-user-experience/user-journeys/donor-journey.md`
- `03-user-experience/user-journeys/recurring-donation.md`
- `03-user-experience/user-journeys/user-flows/recurring-management.md`
- `06-components/data-display/transaction-items.md`
- `06-components/data-display/status-indicators.md`
- `06-components/feedback/empty-states.md`
- `06-components/feedback/loading-states.md`
- `07-patterns-and-templates/data-management.md`
- `07-patterns-and-templates/search-and-filtering.md`
- `07-patterns-and-templates/recurring-donation-management.md`
- `08-screen-specifications/donation/donation-workflow.md`
- `08-screen-specifications/donor/donor-overview.md`

---

**End of Specification**
