# Loading and Empty States

**Document:** `03-user-experience/interaction-patterns/loading-and-empty-states.md`  
**Status:** Proposed  
**Version:** 1.0.0  
**Scope:** Web and native mobile applications

## 1. Purpose

This document defines how JoyFund interfaces behave when content is loading, unavailable, or absent.

It establishes standards for:

- Initial and subsequent data loading.
- Skeletons, progress indicators, and loading feedback.
- Empty states for lists, dashboards, and search results.
- Partial content availability.
- Network interruptions and recoverable loading failures.
- Web and native mobile loading behavior.

It does not define general error messaging or payment lifecycle rules. Those are covered by `feedback-and-confirmation.md` and the relevant payment flows.

## 2. State Definitions

Every data-driven interface must distinguish between the following states.

| State           | Definition                                                    | Expected behavior                                                                  |
| --------------- | ------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Initial loading | Data has not yet been retrieved.                              | Show an appropriate loading indicator or placeholder.                              |
| Loaded          | Required data has been retrieved.                             | Display the content.                                                               |
| Empty           | The request succeeded, but no relevant records exist.         | Explain the absence of content and provide a useful next action where appropriate. |
| Partial         | Some requested content is available, but other parts are not. | Display available content and identify unavailable sections.                       |
| Refreshing      | Existing content is being updated.                            | Preserve existing content while communicating the refresh.                         |
| Loading more    | Additional records are being retrieved.                       | Preserve existing records and indicate additional loading.                         |
| Error           | The request failed.                                           | Explain the problem and provide recovery where possible.                           |
| Offline         | The network is unavailable.                                   | Communicate connectivity limitations and preserve recoverable work.                |

An empty state must never be used to represent a failed request.

## 3. Loading Behavior

### 3.1 Initial Loading

Use an initial loading state when essential content is not yet available.

Requirements:

- Provide immediate visual feedback for operations that take noticeable time.
- Use skeletons when the final content structure is known.
- Use progress indicators for operations without a predictable content layout.
- Avoid blank screens during application initialization.
- Do not display fabricated campaign data, statistics, or transaction records as placeholders.

The loading presentation should resemble the expected content structure without implying that placeholder information is real.

### 3.2 Skeleton Loading

Skeletons are appropriate for:

- Campaign listings.
- Campaign details.
- Dashboard data sections.
- Transaction lists.
- Profile and account information.

Requirements:

- Approximate the dimensions and hierarchy of the expected content.
- Avoid excessive animation.
- Respect reduced-motion preferences.
- Do not use skeletons for very short operations where they would create unnecessary visual movement.
- Replace placeholders with actual content as soon as it becomes available.

Skeletons must not contain invented values, names, images, or progress figures.

### 3.3 Progress Indicators

Use progress indicators when the interface needs to communicate that an operation is continuing but a skeleton is not appropriate.

Examples:

- Form submission.
- Uploading a document.
- Loading additional records.
- Application-level initialization.

Use determinate progress only when reliable progress information is available. Otherwise, use an indeterminate indicator.

Do not display invented percentages or completion estimates.

### 3.4 Refreshing Existing Content

When refreshing data:

- Keep previously loaded content visible where it remains valid.
- Indicate that an update is in progress.
- Avoid unnecessarily replacing the entire screen with a loading state.
- Update content when the new response is available.
- Communicate a refresh failure without automatically discarding valid existing content.

### 3.5 Loading Additional Content

For paginated or incrementally loaded content:

- Preserve already displayed records.
- Show progress near the loading boundary or triggering control.
- Prevent unintended duplicate requests.
- Avoid resetting the user's current scroll position.
- Provide a retry mechanism if loading additional content fails.

Infinite scrolling should not be introduced automatically. Use it only when it supports the actual browsing task and does not compromise navigation or accessibility.

## 4. Empty States

### 4.1 General Requirements

An empty state appears when a successful request returns no relevant content.

Every meaningful empty state should communicate:

1. **What is absent:** Identify the missing content or records.
2. **Why it may be absent:** Explain the context when it is known.
3. **What happens next:** Offer an appropriate action when one exists.

Keep the presentation concise. Avoid decorative illustrations that do not improve understanding.

### 4.2 Empty State Categories

| Category             | Example                                           | Appropriate response                                      |
| -------------------- | ------------------------------------------------- | --------------------------------------------------------- |
| First-use empty      | A new donor has no donation history.              | Explain what will appear after the first donation.        |
| No records           | A transaction list contains no records.           | State that no transactions are available.                 |
| No search results    | A campaign search returns no matches.             | Explain that nothing matches and allow query adjustment.  |
| No filtered results  | Selected filters exclude all records.             | Offer to clear or modify filters.                         |
| No assigned work     | A frontline user has no assigned cases.           | Explain that no work is currently assigned.               |
| No available content | A campaign category contains no active campaigns. | Explain the absence without implying a technical failure. |

### 4.3 Empty State Actions

An action must be directly relevant to the empty state.

Examples:

- Browse campaigns.
- Clear filters.
- Modify search terms.
- View another section.
- Create a permitted record.

Do not display actions the current user is not authorized to perform.

Do not force an action when no meaningful next step exists.

## 5. Search and Filter Empty States

Search and filter results require different messages from first-use empty states.

**No search results**

- Preserve the user's search query.
- Explain that no matching results were found.
- Allow the user to edit or clear the query.

**No filtered results**

- Preserve the selected filters.
- Explain that the current combination produces no results.
- Provide a clear way to remove or adjust filters.

Do not silently reset user selections to make results appear.

## 6. Partial Content and Independent Loading

Where a screen contains independent data sections, each section should manage its own loading and availability state when practical.

Requirements:

- Display available sections without waiting unnecessarily for unrelated requests.
- Identify unavailable sections clearly.
- Avoid treating a partially loaded screen as fully loaded.
- Keep the layout stable as content appears.
- Provide section-level retry when a request can be retried independently.

For example, a campaign page may display its verified campaign information while a separate related-campaign section is still loading.

Only display information that has actually been retrieved and validated.

## 7. Network and Recovery Behavior

When a request cannot complete because of connectivity or service availability:

- Preserve previously loaded content where safe.
- Communicate the interruption.
- Provide retry when the operation is safe to repeat.
- Preserve non-sensitive user input during recoverable failures.
- Avoid repeated automatic requests that overload the service.
- Do not imply that an operation succeeded without confirmation.

For operations that may have reached the server before the connection failed, the interface must avoid blindly repeating the action.

Financial operations must follow the authoritative payment status and idempotency rules defined in `user-flows/payment-processing.md`.

Offline behavior must not imply that data has been synchronized or saved remotely when it has not.

## 8. Platform Behavior

### 8.1 Web

- Preserve page structure during loading where practical.
- Use skeletons for predictable content layouts.
- Keep loading feedback near the affected section.
- Preserve browser navigation and scroll context during refreshes.
- Avoid blocking the entire page when only one section requires data.

### 8.2 Native Mobile

- Use platform-appropriate progress indicators and loading placeholders.
- Preserve visible content during refresh operations.
- Avoid disruptive full-screen loading states for small updates.
- Respect reduced-motion and system accessibility settings.
- Provide appropriate feedback when network interruptions affect an active task.
- Avoid unnecessary loading animations that consume battery or distract users.

The same state definitions must apply on both platforms, even when their visual representations differ.

## 9. Accessibility

Loading and empty states must:

- Communicate their purpose through meaningful text or accessible labels.
- Provide screen-reader announcements for important asynchronous changes.
- Avoid announcing every minor loading event.
- Maintain logical reading and focus order.
- Respect text scaling and contrast requirements.
- Avoid relying exclusively on animation or color.
- Ensure retry and navigation actions are keyboard- and screen-reader-accessible.

Do not repeatedly move focus when background content refreshes.

## 10. Acceptance Criteria

A loading or empty-state implementation is acceptable when:

- Initial loading is distinguishable from empty and error states.
- Loading indicators accurately represent the operation.
- Skeletons do not present fabricated information.
- Existing content is preserved during appropriate refresh operations.
- Empty states explain the absence of content.
- Search and filter states preserve user selections.
- Partial content remains usable where possible.
- Recoverable failures provide a safe retry path.
- Financial operations are not blindly repeated after uncertain outcomes.
- Web and mobile implementations follow their respective platform conventions.
- All user-facing messages support French and English.
- Loading and empty states meet accessibility requirements.

## 11. Open Implementation Decisions

| ID       | Decision required                                                          |
| -------- | -------------------------------------------------------------------------- |
| LOAD-001 | Loading thresholds and when skeletons should appear.                       |
| LOAD-002 | Pagination versus infinite scrolling for each major listing.               |
| LOAD-003 | Whether selected non-sensitive data should be cached for offline viewing.  |
| LOAD-004 | Retry and refresh policies for individual data sections.                   |
| LOAD-005 | Offline capabilities and synchronization behavior for frontline workflows. |

These decisions must be resolved at the relevant feature or implementation level. This document does not authorize offline writes or automatic synchronization without an approved data and security strategy.

## 12. Maintenance

Update this document when shared loading behavior, empty-state conventions, data retrieval patterns, or platform requirements change.

Visual specifications belong in the relevant component documentation under `06-components/feedback/`. Feature-specific loading and empty states belong in their corresponding screen specifications.

**End of document.**
