# Donor Account Settings

**Document ID:** `JF-DAC-009` / `JF-MDO-010`  
**Version:** `1.0.0`  
**Status:** Draft for Review  
**Classification:** PAGE  
**Access:** Authenticated Donor  
**Platforms:** Web and Native Mobile  
**Languages:** French and English

---

## 1. Purpose and Scope

Account Settings provides donors with one place to manage their personal profile, application language, notification preferences, and essential account security settings.

The same functional scope applies to both platforms:

- **Account Settings (`JF-DAC-009`)** — Web.
- **Account Settings (`JF-MDO-010`)** — Native Mobile.

The page contains four sections:

1. Profile.
2. Language.
3. Notifications.
4. Account Security.

The sections share functional rules but use platform-appropriate layouts and interactions.

### Out of Scope

- Donation and recurring contribution management.
- Payment methods and billing information.
- Appearance preferences and Dark Mode.
- Advanced session management and device revocation.
- Authentication methods not yet confirmed as supported.
- Account deletion or deactivation, pending a separate product decision.

---

## 2. Entry and Access

Account Settings is accessible from the authenticated Donor Workspace navigation and relevant account entry points.

Access requires a valid authenticated donor session.

The backend must authorize access to the donor's own account information and settings. Client-side role selection or navigation visibility must never be treated as authorization.

If the session expires, use the shared authentication and session-expiration patterns.

---

## 3. Information Architecture

Account Settings remains one destination. Its four sections are not independent pages or primary navigation entries.

| Section          | Purpose                                      |
| ---------------- | -------------------------------------------- |
| Profile          | View and edit supported personal information |
| Language         | Set the application-wide language preference |
| Notifications    | Manage supported notification preferences    |
| Account Security | Change account password                      |

The Web experience may present the sections as a structured settings page with secondary navigation or clearly separated content areas.

The Native Mobile experience should use native settings navigation conventions, with a dedicated section view where appropriate.

---

## 4. Profile

Donors can view and edit the personal profile information supported by the account system.

Requirements:

- Display available profile information using clear, localized labels.
- Allow editing of supported fields.
- Do not introduce fields or profile attributes that are not confirmed by the product and backend.
- Validate editable values before submission.
- Clearly distinguish saved values from unsaved changes.
- Confirm successful updates only after the backend accepts them.
- Preserve existing information when an update fails.

If a field is not editable, present it as read-only without suggesting that it can be changed.

Profile editing must follow the shared form, validation, and feedback patterns.

---

## 5. Language Preference

The donor can choose between the two supported application languages: French and English.

The preference is global, not limited to the Donor Workspace.

Requirements:

- Display the available languages using their recognizable names.
- Apply the selected language consistently across the application.
- Persist the preference for subsequent sessions.
- Update relevant interface labels and accessibility text.
- Preserve the current page and workflow context when switching languages where possible.
- Use the approved localization fallback behavior when translated content is unavailable.

The language preference must remain consistent with the shared Language Selection control defined in the application shell.

---

## 6. Notification Preferences

Donors can enable or disable the notification categories supported by JoyFund.

The initial experience uses simple category-level preferences rather than a separate configuration matrix for delivery channels.

Requirements:

- Display only notification categories confirmed by the product.
- Provide a clear enabled or disabled control for each available category.
- Explain the purpose of a category when its label alone is insufficient.
- Save preference changes through the backend.
- Reflect the confirmed saved state in the interface.
- Provide feedback when an update succeeds or fails.
- Avoid presenting unavailable notification channels as configurable options.

Notification delivery, channel availability, event eligibility, and permission handling remain responsibilities of the notification system and platform integration.

Disabling a preference must not be represented as deleting notification history or reversing an event that has already occurred.

---

## 7. Account Security

The initial Account Security section supports changing the donor's password.

Requirements:

- Provide the current password and new password inputs as required by the authentication implementation.
- Include password confirmation where required.
- Apply the shared password validation and feedback rules.
- Never display or persist passwords in plain text.
- Submit password changes through the established authentication service.
- Confirm success only after the operation is accepted.
- Provide clear feedback for invalid credentials, validation errors, and unsuccessful updates.

Password recovery remains part of the shared Password Recovery workflow. It must not be duplicated inside Account Settings.

Advanced session management, device revocation, and additional authentication mechanisms are outside the initial scope.

---

## 8. States and Feedback

Each section must handle its own loading, saving, success, and failure states where appropriate.

The page must also support the relevant shared application states:

- Loading account settings.
- Settings unavailable.
- Empty or incomplete profile information.
- Unsaved changes.
- Update in progress.
- Update successful.
- Update failed.
- Session expired.
- Network unavailable.

A failure in one section should not unnecessarily prevent access to unrelated sections.

Use shared loading, validation, alert, toast, and confirmation components rather than defining new feedback patterns.

---

## 9. Platform and Accessibility Requirements

### Web

- Keep the four sections easy to identify and navigate.
- Support keyboard navigation and visible focus.
- Use appropriate form layouts and clear save or update actions.
- Preserve the user's context when moving between sections.

### Native Mobile

- Follow native navigation and settings interaction conventions.
- Use accessible touch targets and native input behavior.
- Avoid reproducing the Web layout as a compressed settings page.
- Preserve navigation context when opening and leaving a section.

### Shared

- All labels, descriptions, validation messages, and feedback must support French and English.
- Controls must expose meaningful accessible names and states.
- Status must never rely on color alone.
- Respect platform accessibility settings.

---

## 10. Privacy and Security

- Only the authenticated donor may access their own settings.
- Sensitive account information must not be exposed in URLs, logs, or notification previews.
- Passwords and authentication credentials must never be stored in client-side settings state beyond what is strictly required for the active operation.
- Profile and preference updates must be authorized and validated by the backend.
- The interface must not imply that a setting has been saved before confirmation from the relevant service.

---

## 11. Acceptance Criteria

The specification is satisfied when:

1. Donors can access one Account Settings destination on Web and Native Mobile.
2. Profile information can be viewed and supported fields edited.
3. Language changes apply globally and persist across sessions.
4. Supported notification categories can be enabled or disabled.
5. Donors can change their password through the established authentication service.
6. Each section provides appropriate loading, success, and failure feedback.
7. The experience preserves privacy and follows backend authorization.
8. Web and Native Mobile use appropriate platform-specific navigation and interaction patterns.
9. No unsupported settings or capabilities are presented as available.

---

## 12. Dependencies and Validation Boundaries

The following must be confirmed before implementation:

- Editable profile fields and their validation rules.
- Available notification categories and preference persistence behavior.
- Password-change requirements of the authentication service.
- Language preference persistence and synchronization across sessions and devices.

This specification does not establish new backend capabilities or notification delivery guarantees.

---

## 13. Related References

- `02-information-architecture/screen-inventory.md`
- `02-information-architecture/navigation-model.md`
- `07-patterns-and-templates/application-shells.md`
- `07-patterns-and-templates/authentication-patterns.md`
- `06-components/inputs-and-forms/`
- `06-components/feedback/`
- `09-content-and-localization/`
- `11-security-and-trust/`
- `08-screen-specifications/donor/donor-overview.md`
- `08-screen-specifications/donor/my-donations.md`
- `08-screen-specifications/donor/recurring-contributions.md`
