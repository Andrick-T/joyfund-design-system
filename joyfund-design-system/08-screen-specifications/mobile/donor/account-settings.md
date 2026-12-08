# JF-MDO-010 — Account Settings

## 1. Purpose

The Account Settings screen allows authenticated donors to review and manage their personal information, language preference, notification preferences, and account security.

The mobile experience must provide a straightforward native settings interface, organized into clearly separated sections. It must prioritize clarity, predictable interactions, and immediate feedback without introducing settings or account-management capabilities outside the V1 scope.

**Screen ID:** `JF-MDO-010`  
**Screen Name:** Account Settings  
**Platform:** Native Mobile (iOS and Android)  
**User Role:** Donor  
**Authentication Required:** Yes  
**Priority:** V1

## 2. Entry Points

The screen is accessible through:

- The Account destination in the authenticated donor bottom navigation.
- Any explicitly defined in-app navigation entry that leads to donor account settings.

Unauthenticated users must not access this screen.

If the donor session is no longer valid, the application must follow the authentication flow and return the user to the appropriate public destination.

## 3. Screen Structure

The screen uses a single vertically scrollable page organized into the following sections:

1. Profile
2. Language
3. Notifications
4. Account Security
5. Sign Out

Each section must have a clear heading and consistent spacing.

Settings must be presented as native mobile interface elements rather than decorative cards. Section separation should rely primarily on typography, spacing, and subtle dividers where appropriate.

The Sign Out action must be visually separated from the settings sections.

## 4. Screen Header

The header contains:

- A screen title: **Account Settings**.
- Standard navigation behavior consistent with the authenticated donor application shell.

The header must remain visually consistent with the other donor screens.

## 5. Profile

### 5.1 Purpose

The Profile section allows donors to review and update their personal information.

### 5.2 Display

The section displays the personal information currently available for the authenticated donor.

Only fields supported by the existing donor profile and backend data model must be displayed.

### 5.3 Editing

Selecting the profile section opens a dedicated profile-editing screen.

The editing screen must:

- Prepopulate fields with the donor's existing information.
- Allow modification of supported profile fields.
- Validate user input before submission.
- Display validation errors next to the relevant fields.
- Provide an explicit save action.
- Provide a clear way to return without saving.

After a successful update, the application must reflect the updated information in the Account Settings screen and other relevant authenticated screens.

The application must not introduce new profile fields or personal-information requirements beyond the existing functional specifications and data model.

### 5.4 States

The Profile section must support:

- Loading existing profile information.
- Displaying successfully loaded information.
- Displaying an error if profile information cannot be retrieved.
- Reflecting updated information after a successful save.

## 6. Language

### 6.1 Purpose

The Language section allows donors to select their preferred application language.

### 6.2 Supported Languages

The application supports:

- English
- Français

### 6.3 Interaction

The section displays the currently selected language.

Selecting it opens a native selection interface presenting the supported languages.

The currently active language must be clearly identifiable.

Selecting a language applies the change immediately.

### 6.4 Persistence

The selected language preference must be preserved across application sessions.

The application must restore the donor's saved language preference when the application is reopened.

The language preference must remain consistent across the public and authenticated mobile experiences.

Changing the language must not require an application restart.

## 7. Notifications

### 7.1 Purpose

The Notifications section allows donors to manage the notification preferences supported by the platform.

### 7.2 Display

Notification preferences must be presented as native setting rows with labels and toggle controls.

Only notification categories explicitly supported by the existing platform functionality may be displayed.

The screen must not introduce notification categories, delivery channels, or behavioral rules that have not been established by the backend and product specifications.

### 7.3 Interaction

Each available preference must:

- Display its current saved state.
- Allow the donor to enable or disable it.
- Reflect the actual state returned by the system.
- Provide feedback when a change is successfully saved.
- Display an error when a change cannot be saved.

The application must not present a preference as successfully updated before the corresponding operation succeeds.

If saving fails, the displayed state must remain consistent with the last confirmed saved value.

### 7.4 Device Permissions

Application notification preferences and operating-system notification permissions must not be treated as interchangeable.

The interface must not assume that notifications can be delivered simply because a platform preference is enabled.

Any device-permission behavior must follow the capabilities and requirements of the implemented notification system.

## 8. Account Security

### 8.1 Purpose

The Account Security section provides access to the supported password-management functionality.

### 8.2 Change Password

The section contains a **Change Password** entry.

Selecting it opens a dedicated password-change screen.

The password-change interface must:

- Display the fields required by the authentication service.
- Mask password input by default.
- Provide an appropriate password visibility control.
- Validate required input.
- Display authentication and validation errors clearly.
- Provide an explicit submission action.
- Display confirmation after a successful password change.

Password-change requirements, validation rules, and authentication behavior must follow the existing authentication specifications and backend implementation.

The mobile interface must not independently define password policies or bypass authentication-service validation.

### 8.3 Functional Boundaries

The V1 Account Security section does not include:

- Advanced session management.
- A list of authenticated devices.
- Remote device or session revocation.
- Account deletion.

## 9. Sign Out

### 9.1 Placement

The Sign Out action appears at the bottom of the Account Settings screen, visually separated from the four settings sections.

It must remain easy to identify without competing with the primary settings interactions.

### 9.2 Confirmation

Selecting Sign Out opens a native confirmation dialog.

The dialog must:

- Clearly explain that the donor is about to sign out.
- Provide a confirmation action.
- Provide a cancellation action.

Cancelling the dialog leaves the donor authenticated and returns them to the Account Settings screen.

### 9.3 Successful Sign Out

After successful sign out:

- The authenticated session must be cleared according to the authentication implementation.
- Authenticated donor screens must no longer be accessible.
- The application must navigate to Campaign Discovery (`JF-MOB-002`).
- The public mobile application shell must be displayed.

The application must not display a successful logout state before the authentication operation has completed.

If sign out fails, the application must display an appropriate error and preserve a state consistent with the authentication service.

## 10. Navigation

| Destination        | Navigation Behavior                         |
| ------------------ | ------------------------------------------- |
| Account Settings   | Accessible through the donor Account tab    |
| Profile Editing    | Opens from the Profile section              |
| Language Selection | Opens a native language selection interface |
| Change Password    | Opens a dedicated password-change screen    |
| Sign Out           | Opens a confirmation dialog                 |
| Campaign Discovery | Destination after successful sign out       |

Returning from a secondary settings screen must restore the Account Settings screen without unnecessarily resetting its scroll position.

The authenticated donor bottom navigation remains available when navigating within the Account section, except where a dedicated interaction or authentication flow requires a different presentation.

## 11. Screen States and Error Handling

The screen must support the following states:

### 11.1 Loading

When account settings data is being retrieved, the application must display an appropriate loading state.

The interface should avoid presenting unconfirmed account information.

### 11.2 Loaded

After successful retrieval, all available settings must display their current saved values.

### 11.3 Partial Data

If some settings are unavailable, the application must display the sections that can be loaded successfully.

An unavailable section must not prevent the rest of the screen from functioning.

### 11.4 Error

If a settings operation fails, the application must:

- Display a clear and understandable error message.
- Preserve the last confirmed saved values.
- Allow the donor to retry when appropriate.
- Avoid presenting unsuccessful changes as completed.

### 11.5 Empty or Unavailable Settings

If a section has no supported settings to display, the application must not fabricate entries or show meaningless placeholder controls.

## 12. Native Mobile Requirements

The implementation must follow native iOS and Android interaction conventions.

- Use native switches for notification preferences.
- Use native selection interfaces for language selection.
- Use native confirmation dialogs for Sign Out.
- Use appropriate secure text-entry controls for password fields.
- Respect platform keyboard behavior and safe areas.
- Ensure touch targets are sufficiently large.
- Provide clear visual feedback for loading, success, and error states.
- Preserve navigation context when returning from secondary settings screens.
- Avoid unnecessary modal layers and decorative containers.

The layout must adapt to different mobile screen sizes without horizontal scrolling.

## 13. Accessibility

The screen must support:

- Screen-reader identification of section headings and controls.
- Accessible labels for all input fields and interactive elements.
- Clear identification of enabled and disabled notification preferences.
- Sufficient text and control contrast.
- Appropriate touch-target dimensions.
- Keyboard and focus behavior consistent with the platform.
- Error messages that are accessible and associated with their relevant controls.

Color must not be the only indicator of a setting's state or an operation's result.

## 14. Functional Boundaries

The V1 Account Settings screen includes:

- Viewing and editing supported donor profile information.
- Selecting English or French.
- Managing notification preferences supported by the platform.
- Changing the account password through the authentication service.
- Signing out with confirmation.

The screen does not introduce:

- Additional profile fields beyond the existing data model.
- Unimplemented notification categories.
- Advanced session or device management.
- Account deletion.
- Additional security features not covered by the authentication specifications.

All displayed account information and preference states must reflect actual backend or authentication-service data.

## 15. Related Specifications

| Specification            | Reference                                  |
| ------------------------ | ------------------------------------------ |
| Mobile Application Shell | `mobile/application-shell.md`              |
| Donor Home               | `mobile/donor/donor-home.md`               |
| Campaign Discovery       | `mobile/public/campaign-discovery.md`      |
| Authentication           | `08-screen-specifications/authentication/` |
| Web Account Settings     | `JF-DAC-009 — Account Settings`            |
