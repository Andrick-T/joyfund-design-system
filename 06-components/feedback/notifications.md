# Notifications

## 1. Purpose

Notifications inform users about relevant events, updates, and activities related to their JoyFund account, donations, campaigns, or assigned responsibilities.

They provide a persistent, reviewable communication channel for information that may remain relevant beyond the current screen or session.

Notifications must be timely, relevant, understandable, and appropriate to the recipient's role.

## 2. Notification Scope

Notifications may communicate:

- Donation confirmations and relevant payment updates.
- Recurring donation activity and commitment changes.
- Campaign updates and important milestones.
- Account and security events.
- Frontline assignments and operational updates.
- Administrative events requiring attention.
- Relevant platform announcements.

The events that generate notifications are defined by product and business rules, not by the presentation component.

## 3. Anatomy

A Notification Item may include:

1. **Icon or visual marker:** Identifies the event category.
2. **Title:** A concise description of the event.
3. **Message:** Brief contextual information.
4. **Timestamp:** When the event occurred or was recorded.
5. **Read state:** Indicates whether the notification has been read.
6. **Optional destination:** Opens the relevant authorized screen.
7. **Optional action:** Provides a contextual action when appropriate.

The title and message must communicate the essential information without requiring the user to open the notification.

## 4. Notification Categories

| Category           | Purpose                                           |
| ------------------ | ------------------------------------------------- |
| Donation           | Communicates relevant donation and payment events |
| Campaign           | Reports campaign updates and milestones           |
| Recurring Donation | Communicates commitment and installment updates   |
| Account            | Reports account-related information               |
| Security           | Communicates important security events            |
| Frontline          | Reports assignments and operational updates       |
| Administrative     | Communicates relevant administrative events       |
| System             | Reports important platform-wide information       |

Categories must remain consistent across Web and mobile interfaces.

## 5. Variants

| Variant           | Usage                                                       |
| ----------------- | ----------------------------------------------------------- |
| Notification Item | Standard entry in a notification list                       |
| Compact           | Minimal presentation in a dropdown or limited space         |
| Grouped           | Groups related notifications when this improves readability |
| Highlighted       | Emphasizes an unread or particularly relevant notification  |

A notification list may visually distinguish unread items, but read state must never be communicated through color alone.

## 6. Read and Unread States

Notifications support two primary presentation states:

- **Unread:** The notification has not been marked as read.
- **Read:** The notification has already been marked as read.

The interface may provide controls to:

- Mark an individual notification as read.
- Mark all notifications as read.
- Open the relevant destination.
- Dismiss or archive a notification when supported.

Opening a notification may mark it as read according to the application's interaction rules.

Read state must not be confused with notification delivery, acknowledgement of a task, or completion of an underlying business operation.

## 7. Notification Center

The Notification Center provides access to the user's notification history.

It may include:

- A list of recent notifications.
- Unread indicators or counts.
- Category filters when useful.
- Read and unread grouping.
- Navigation to relevant destinations.
- An appropriate empty state.

Notifications must be ordered consistently, normally by their occurrence or creation time.

Pagination or incremental loading should be used when the notification history is large.

The interface must distinguish an empty notification history from a loading or retrieval failure.

## 8. Delivery Channels

JoyFund may use different delivery channels depending on the event and user preferences.

### In-App

- Notifications remain available in the authenticated application.
- The notification center provides access to relevant history.
- Read state and unread counts reflect authoritative application data.

### Push Notifications

- Used for timely events when push delivery is enabled.
- Must respect device permissions and user preferences.
- Must not contain sensitive beneficiary, medical, financial, or authentication information.
- Must use concise, context-appropriate content.

### Email

- Used for events that justify communication outside the application.
- Must use approved transactional or notification templates.
- Must preserve French and English localization.
- Must avoid unnecessary disclosure of personal or sensitive information.

Channel availability and delivery rules are controlled by the notification system, not the display component.

## 9. Role and Privacy Rules

Notifications must be relevant to the recipient's authorized role and responsibilities.

- Donors receive information related to their own donations, commitments, accounts, and followed campaigns.
- Frontline users receive operational information relevant to their assignments and authorized scope.
- Administrative users receive information appropriate to their responsibilities.
- Sensitive beneficiary information must not appear in notification previews or push payloads.
- Notifications must not grant access to protected records.
- Opening a notification must trigger normal backend authorization checks.
- A notification referencing a restricted or unavailable resource must not expose its contents.

Notification visibility does not imply permission to access the underlying resource.

## 10. Interaction and Behavior

- Make the primary destination clear when a notification is interactive.
- Preserve the notification's context when navigating to its destination.
- Avoid making unrelated parts of a notification item interactive.
- Ensure read-state updates are reliable and recoverable.
- Prevent duplicate visual entries when the same event is delivered more than once.
- Do not interpret notification delivery as proof that the user has read or acted on it.
- Do not mark an underlying task or transaction as complete merely because its notification was opened.

If an action requires confirmation, use the appropriate confirmation pattern rather than executing a consequential operation from an ambiguous notification interaction.

## 11. Loading, Empty, and Error States

The Notification Center must support:

- **Loading:** Notifications are being retrieved.
- **Loaded:** Notifications are available.
- **Empty:** No notifications are available.
- **Error:** Notifications could not be retrieved.
- **Refreshing:** Existing content is being updated.
- **Partial:** Some notifications are available while additional content remains unavailable or is still loading.

Use the corresponding shared loading, empty-state, and error components.

Do not display a zero unread count when the unread state has not yet been retrieved successfully.

## 12. Responsive Behavior

### Web

- Support a notification dropdown or dedicated notification page.
- Use compact entries in dropdowns and richer layouts in the full notification center.
- Keep timestamps, read states, and destinations easy to scan.
- Avoid dropdowns that become difficult to navigate with long histories.

### Mobile

- Provide access through an appropriate navigation entry or header action.
- Use native list interaction conventions.
- Support accessible touch targets and clear unread indicators.
- Respect notification permissions and platform settings.
- Keep push previews concise and privacy-safe.

The notification experience must remain consistent in meaning while adapting to each platform.

## 13. Accessibility

- Use semantic list structures for notification collections.
- Provide meaningful accessible names for interactive items.
- Communicate read and unread states through text or accessible state information.
- Ensure notification counts are announced meaningfully.
- Support keyboard navigation on Web.
- Maintain visible focus indicators.
- Announce important dynamically received notifications appropriately.
- Avoid repeatedly interrupting assistive technology with routine updates.
- Do not rely on color, icons, or position alone to communicate notification status.

## 14. Localization

All notification titles, messages, timestamps, category labels, actions, and accessibility descriptions must support French and English.

- Use JoyFund's localization system.
- Keep event identifiers separate from localized content.
- Format dates and relative times according to the active locale.
- Allow translated messages to expand naturally.
- Preserve the original meaning of transactional and security messages.
- Use explicit fallback behavior for unavailable translations.

Push and email content must follow the same localization requirements.

## 15. Conceptual API

| Property       | Purpose                                        |
| -------------- | ---------------------------------------------- |
| `notification` | Notification data supplied by the parent       |
| `title`        | Localized notification title                   |
| `message`      | Localized notification message                 |
| `category`     | Notification category                          |
| `timestamp`    | Event or notification creation time            |
| `read`         | Current read state                             |
| `destination`  | Optional authorized navigation destination     |
| `actions`      | Optional contextual actions                    |
| `variant`      | Standard, compact, grouped, or highlighted     |
| `onOpen`       | Optional callback for opening the notification |
| `onMarkRead`   | Optional callback for updating read state      |
| `onAction`     | Optional callback for a supported action       |

The parent application supplies notification data and handles retrieval, delivery, persistence, authorization, and read-state updates.

## 16. Boundaries

Notifications do not:

- Generate or determine business events.
- Guarantee delivery or user acknowledgement.
- Replace alerts, toasts, or confirmation dialogs.
- Grant access to protected resources.
- Execute financial or operational workflows.
- Determine notification preferences or delivery eligibility.
- Store the authoritative history independently of the notification system.
- Expose sensitive personal or beneficiary information.
