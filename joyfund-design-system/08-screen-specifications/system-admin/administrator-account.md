# JF-SAD-006 — Administrator Account

## 1. Screen Overview

**Screen ID:** JF-SAD-006  
**Screen Name:** Administrator Account  
**Module:** System Administration  
**User Role:** System Administrator  
**Platform:** Web Application  
**Priority:** V1  
**Status:** Final — Product decisions validated

### Purpose

The Administrator Account screen allows authenticated System Administrators to manage their personal account information, protect their account, review active sessions, and configure individual interface and notification preferences.

The screen is strictly personal. It does not provide access to platform-wide administrator management, role assignment, permission management, or other administrators' account settings.

### Primary Objectives

- Maintain personal profile information.
- Manage account credentials and email address.
- Monitor and control active account sessions.
- Configure language and regional preferences.
- Manage personal email and in-app notification preferences.
- Provide clear feedback for account changes and security actions.

---

## 2. Information Architecture

The Administrator Account screen is organized into four main sections:

1. Personal Information
2. Account Security
3. Preferences
4. Notifications

Each section must be accessible from the account screen without requiring the administrator to navigate through unrelated platform modules.

The interface should use a clear section hierarchy and compact settings layouts. Related fields and actions should be grouped together rather than displayed as a collection of unrelated cards.

---

## 3. Personal Information

### 3.1 Purpose

Allow administrators to review and update their personal profile information while keeping system-controlled account attributes read-only.

### 3.2 Profile Information

| Field                 | Behavior                                 | Access                                         |
| --------------------- | ---------------------------------------- | ---------------------------------------------- |
| First Name            | Editable text field                      | Editable                                       |
| Last Name             | Editable text field                      | Editable                                       |
| Profile Photo         | Upload, replace, or remove profile image | Editable                                       |
| Email Address         | Display current verified email address   | Managed through dedicated email-change process |
| Administrator Role    | Display assigned role                    | Read-only                                      |
| Account Status        | Display current account status           | Read-only                                      |
| Account Creation Date | Display account creation date            | Read-only                                      |

Phone number is not included in V1.

### 3.3 Profile Photo

The administrator can:

- Upload a profile photo.
- Replace the existing photo.
- Remove the current photo.
- Preview the selected photo before saving.

The interface must provide feedback when an image cannot be accepted or uploaded.

Removing a profile photo restores the default profile avatar.

### 3.4 Editing Personal Information

The administrator can update their first name, last name, and profile photo.

**Interaction requirements:**

- Changes remain local to the editing form until explicitly saved.
- A `Save Changes` action submits the updated information.
- A `Cancel` action discards unsaved changes.
- The interface indicates when there are unsaved changes.
- Successful updates display a confirmation message.
- Failed updates preserve the administrator's entered values and display an appropriate error message.

The administrator role, account status, and account creation date must never be editable from this screen.

---

## 4. Email Address Management

### 4.1 Purpose

Provide a secure process for changing the email address associated with an administrator account.

Email address changes must use a dedicated verification workflow rather than being saved as an ordinary profile-field update.

### 4.2 Current Email Address

The current verified email address is displayed in the Personal Information section.

A dedicated `Change Email Address` action starts the email-change process.

### 4.3 Email Change Workflow

The workflow consists of the following steps:

**Step 1 — Enter New Email Address**

- The administrator enters the new email address.
- The interface validates the email format.
- The administrator submits the change request.

**Step 2 — Verify New Email Address**

- A verification message is sent to the new email address.
- The administrator must complete the verification process.
- The current email address remains active while verification is pending.

**Step 3 — Confirm Email Address Change**

- Once verification succeeds, the new email address becomes the account's verified email address.
- The updated address is reflected in the Personal Information section.
- A security notification is sent to the previous email address.

### 4.4 Email Change States

| State                          | Expected Interface Behavior                                                         |
| ------------------------------ | ----------------------------------------------------------------------------------- |
| No Pending Change              | Display current verified email address                                              |
| Verification Pending           | Indicate that verification is required                                              |
| Verification Successful        | Display the new verified email address                                              |
| Verification Failed or Expired | Explain that verification was unsuccessful and provide a way to restart the process |

The administrator must not be presented with the new address as verified before verification succeeds.

---

## 5. Account Security

### 5.1 Purpose

Allow administrators to maintain account security through password management and active-session monitoring.

The Account Security section contains:

1. Password Management
2. Active Sessions

Two-factor authentication (2FA) is excluded from V1.

### 5.2 Change Password

The administrator can change their password through a dedicated form.

**Required fields:**

| Field                | Behavior                |
| -------------------- | ----------------------- |
| Current Password     | Required password input |
| New Password         | Required password input |
| Confirm New Password | Required password input |

**Interaction requirements:**

- Password fields provide show/hide controls.
- The new password must satisfy the platform's configured password policy.
- Password requirements must be communicated to the administrator while entering the new password.
- The confirmation field must match the new password.
- The current password must be validated before the change is accepted.
- A successful password change displays a confirmation message.
- A failed password change displays an appropriate error without clearing the administrator's input unnecessarily.

Password changes must use the platform's existing authentication and password-management rules.

### 5.3 Password Recovery

The `Forgot Password` action is not implemented as a separate workflow inside Administrator Account.

It must use the platform's existing authentication password-recovery process.

### 5.4 Active Sessions

The administrator can review active sessions associated with their account.

Each session entry displays the following information when available:

| Information          | Description                                          |
| -------------------- | ---------------------------------------------------- |
| Device               | Device or device type associated with the session    |
| Browser              | Browser used for the session                         |
| Approximate Location | Approximate session location, when available         |
| Last Activity        | Most recent recorded session activity                |
| Session Status       | Indicates whether the session is the current session |

The current session must be clearly identified.

Unavailable session information must not be fabricated or presented as verified information.

### 5.5 Session Management Actions

The administrator can:

- Revoke an individual session.
- Revoke all other active sessions.
- Identify the session currently being used.

**Revoke Individual Session**

1. The administrator selects the revoke action for a session.
2. The interface requests confirmation.
3. Once confirmed, the selected session is revoked.
4. The active-session list is refreshed.
5. A confirmation message is displayed.

**Revoke All Other Sessions**

1. The administrator selects `Sign Out Other Sessions`.
2. The interface explains that all other active sessions will be terminated.
3. The administrator confirms the action.
4. All other sessions are revoked.
5. The current session remains active.
6. A confirmation message is displayed.

The administrator must not accidentally revoke the current session through either action.

### 5.6 Security Event Recording

Security-sensitive actions initiated from this screen must be recorded in the platform audit log.

These include:

- Password changes.
- Email address change requests and successful verification.
- Individual session revocations.
- Revocation of all other sessions.

---

## 6. Preferences

### 6.1 Purpose

Allow administrators to configure personal interface and regional preferences.

The Preferences section contains:

1. Interface Language
2. Time Zone
3. Theme

### 6.2 Interface Language

The administrator can select between:

- English
- French

The selected language determines the language used by the administrative interface.

Language selection is a personal preference and must not affect other administrators.

### 6.3 Time Zone

The administrator can configure the time zone used to display dates and times throughout the platform interface.

**Default time zone:** `Africa/Douala`

The time zone can be changed through a selection control.

Dates and times displayed in the administrative interface must respect the administrator's saved time-zone preference wherever localized display is applicable.

### 6.4 Theme

V1 supports Light Mode only.

Theme switching and dark mode are excluded from this version.

### 6.5 Saving Preferences

- Preference changes remain unsaved until the administrator selects `Save Changes`.
- `Cancel` restores the previously saved values.
- Successful updates display a confirmation message.
- Failed updates preserve the current form values and display an error message.

---

## 7. Notifications

### 7.1 Purpose

Allow administrators to manage their personal notification preferences independently for email and in-app notifications.

Critical security notifications remain mandatory.

### 7.2 Notification Channels

The following notification channels are supported:

| Channel              | Availability |
| -------------------- | ------------ |
| Email Notifications  | Configurable |
| In-App Notifications | Configurable |

Each channel has a general enable/disable setting.

### 7.3 Notification Categories

The administrator can configure notification preferences for the following categories:

| Category          | Description                                                |
| ----------------- | ---------------------------------------------------------- |
| Security Alerts   | Account security events and security-related notifications |
| Campaign Activity | Notifications concerning campaign activity                 |
| Donation Activity | Notifications concerning donation activity                 |
| Platform Updates  | Administrative platform announcements and updates          |

### 7.4 Preference Configuration

Notification preferences are managed independently for each channel.

For example, an administrator may:

- Receive campaign activity notifications by email but not in-app.
- Receive donation activity notifications in-app but not by email.
- Disable non-critical platform updates on both channels.
- Keep security notifications enabled.

### 7.5 Mandatory Security Notifications

Critical security alerts cannot be disabled.

The interface must clearly distinguish mandatory security notifications from configurable notification preferences.

Disabling a notification channel or category must never suppress mandatory critical security alerts.

### 7.6 General Channel Controls

Each channel has a general enable/disable control.

When a channel is disabled:

- Its configurable notification categories are inactive for that channel.
- The administrator's saved category preferences are retained.
- Re-enabling the channel restores the previously saved category preferences.
- Mandatory critical security notifications remain enabled.

### 7.7 Saving Notification Preferences

- Notification settings are saved through an explicit `Save Changes` action.
- The interface indicates when unsaved changes exist.
- Successful updates display a confirmation message.
- Failed updates preserve the administrator's current selections and display an appropriate error.

Notification preferences are personal and do not modify settings belonging to other administrators.

---

## 8. General Interaction Requirements

### 8.1 Save and Cancel Behavior

For editable profile information and preferences:

- `Save Changes` submits the current form values.
- `Cancel` discards unsaved changes.
- The interface must clearly communicate whether changes are saved or pending.
- Successful submissions display confirmation feedback.
- Failed submissions display actionable error feedback.

Password changes and email address changes use their dedicated workflows and must not be treated as ordinary profile saves.

### 8.2 Confirmation Dialogs

Confirmation is required before:

- Revoking an individual active session.
- Revoking all other active sessions.

Confirmation dialogs must explain the consequence of the action and provide a clear way to cancel.

### 8.3 Error Handling

The screen must handle, at minimum:

- Invalid form values.
- Failed profile updates.
- Failed photo uploads.
- Invalid current password.
- Password-policy violations.
- Mismatched password confirmation.
- Failed email verification.
- Expired email verification.
- Failed session revocation.
- Failed preference updates.
- Failed notification preference updates.
- Temporary service or network errors.

Errors must be communicated close to the relevant section or field whenever possible.

### 8.4 Loading and Feedback States

The interface must provide appropriate feedback for:

- Initial account information loading.
- Active-session loading.
- Profile updates.
- Photo uploads.
- Password changes.
- Email verification requests.
- Session revocation.
- Preference updates.
- Notification preference updates.

Actions must prevent accidental duplicate submissions while a request is being processed.

---

## 9. Navigation and Access

The Administrator Account screen is accessible from the authenticated System Administrator interface through the administrator profile or account menu.

The screen must remain separate from platform-wide administration functions.

### Navigation Requirements

- Provide a clear page title: `Administrator Account`.
- Provide access to the four main sections.
- Maintain the global System Admin navigation.
- Provide a clear way to return to the previous administrative context.
- Keep the account menu accessible throughout the authenticated experience.

The screen must not expose navigation or controls for managing other administrators' accounts.

---

## 10. Responsive Behavior

The Administrator Account screen must adapt to desktop, tablet, and mobile browser widths.

### Desktop

- Use a structured settings layout.
- Keep section navigation and section content visually distinct.
- Group related fields and controls.
- Avoid excessive empty space or unnecessary card-based layouts.

### Tablet

- Preserve the section hierarchy.
- Adapt section navigation and form layouts to the available width.
- Keep all controls usable without horizontal scrolling.

### Mobile Web

- Present settings sections in a vertically accessible layout.
- Use full-width form controls where appropriate.
- Keep primary actions easy to reach.
- Ensure confirmation dialogs and session-management actions remain usable.

Responsive behavior must preserve all functionality available on desktop.

---

## 11. Accessibility and Usability

The screen must follow the platform's accessibility standards.

Requirements include:

- Explicit labels for all form fields.
- Keyboard-accessible controls and navigation.
- Visible focus indicators.
- Accessible show/hide password controls.
- Clear validation messages.
- Sufficient contrast between text and backgrounds.
- Status feedback that is not communicated through color alone.
- Accessible confirmation dialogs.
- Meaningful labels for profile-photo actions.
- Clear identification of the current active session.

---

## 12. V1 Scope Boundaries

The following table defines the definitive scope of this screen.

| Feature                                 | V1 Status                        |
| --------------------------------------- | -------------------------------- |
| Edit first name                         | Included                         |
| Edit last name                          | Included                         |
| Upload profile photo                    | Included                         |
| Replace profile photo                   | Included                         |
| Remove profile photo                    | Included                         |
| View verified email address             | Included                         |
| Change email with verification          | Included                         |
| View administrator role                 | Included — read-only             |
| View account status                     | Included — read-only             |
| View account creation date              | Included — read-only             |
| Edit phone number                       | Excluded                         |
| Change password                         | Included                         |
| Password recovery                       | Existing authentication workflow |
| Two-factor authentication               | Excluded                         |
| View active sessions                    | Included                         |
| Revoke individual sessions              | Included                         |
| Revoke all other sessions               | Included                         |
| Configure interface language            | Included                         |
| Configure time zone                     | Included                         |
| Dark mode                               | Excluded                         |
| Configure email notifications           | Included                         |
| Configure in-app notifications          | Included                         |
| Configure notification categories       | Included                         |
| Disable critical security notifications | Excluded                         |
| Customize dashboard layout              | Excluded                         |
| Manage other administrator accounts     | Excluded                         |

---

## 13. Acceptance Criteria

The Administrator Account screen is considered complete for V1 when all the following conditions are satisfied.

### Personal Information

- [ ] The administrator can view their personal account information.
- [ ] The administrator can update their first and last names.
- [ ] The administrator can upload, replace, and remove their profile photo.
- [ ] The administrator role, account status, and account creation date are read-only.
- [ ] Unsaved changes can be discarded.
- [ ] Successful and failed updates provide clear feedback.

### Email Address Management

- [ ] The administrator can initiate an email address change.
- [ ] The new address must pass email-format validation.
- [ ] Verification is required before the new address becomes active.
- [ ] The existing address remains active while verification is pending.
- [ ] The previous address receives a security notification after a successful change.
- [ ] Pending, successful, failed, and expired verification states are handled.

### Account Security

- [ ] The administrator can change their password.
- [ ] Current password validation is required.
- [ ] New password requirements are communicated.
- [ ] Password confirmation is validated.
- [ ] Password visibility can be toggled.
- [ ] The administrator can view active sessions.
- [ ] The current session is clearly identified.
- [ ] Individual sessions can be revoked after confirmation.
- [ ] All other sessions can be revoked while preserving the current session.
- [ ] Security-sensitive actions are recorded in the audit log.
- [ ] 2FA is not presented as an available V1 feature.

### Preferences

- [ ] English and French are available as interface languages.
- [ ] The administrator can change their interface language.
- [ ] The default time zone is `Africa/Douala`.
- [ ] The administrator can change their time zone.
- [ ] Light Mode is the only available theme in V1.
- [ ] Preference changes require explicit saving.
- [ ] Saved preferences remain personal to the administrator.

### Notifications

- [ ] Email notifications can be enabled or disabled.
- [ ] In-app notifications can be enabled or disabled.
- [ ] Notification categories can be configured independently for each channel.
- [ ] General channel controls preserve saved category preferences.
- [ ] Critical security notifications cannot be disabled.
- [ ] Notification preferences are saved explicitly.
- [ ] Notification settings remain personal to the administrator.

### General Experience

- [ ] All four sections are accessible from the Administrator Account screen.
- [ ] Loading, success, error, and confirmation states are implemented.
- [ ] The screen is responsive across desktop, tablet, and mobile web.
- [ ] All controls are keyboard accessible.
- [ ] The screen does not expose controls for managing other administrators.
- [ ] The screen follows the established JoyFund design system.

---

## 14. Dependencies and Integration Boundaries

The Administrator Account screen relies on the platform's existing account and authentication capabilities.

The following integrations must be respected:

- **Authentication:** Existing authentication and password-recovery workflows.
- **Email Verification:** The platform's email delivery and verification process.
- **Session Management:** The platform's authenticated-session management capabilities.
- **Audit Log:** Existing platform audit and security-event recording.
- **Notification System:** Existing email and in-app notification delivery.
- **Localization:** The platform's English and French interface translations.
- **Regional Formatting:** Time-zone-aware date and time presentation.

This specification defines the expected user experience and functional behavior. It does not prescribe a particular backend architecture, authentication implementation, database schema, or third-party service.

---

## 15. Final V1 Definition

JF-SAD-006 — Administrator Account provides System Administrators with a dedicated space to manage their personal identity, account credentials, active sessions, interface preferences, and notification settings.

The V1 implementation includes all four functional sections and their validated behaviors.

The screen does not include administrator privilege management, account administration for other users, two-factor authentication, dark mode, or dashboard customization.

**Specification status: Final — All product decisions validated.**
