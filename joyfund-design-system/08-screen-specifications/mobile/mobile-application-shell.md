# JF-MOB-001 — Mobile Application Shell

## 1. Document Information

| Property            | Value                                 |
| ------------------- | ------------------------------------- |
| Screen ID           | JF-MOB-001                            |
| Screen Name         | Mobile Application Shell              |
| Platform            | Native Mobile Application             |
| Supported Platforms | iOS and Android                       |
| Application Scope   | Public, Guest and Authenticated Donor |
| Screen Type         | Application Shell                     |
| Status              | Confirmed                             |
| Version             | 1.0.0                                 |

---

## 2. Purpose

The Mobile Application Shell defines the common structural and navigational framework of the JoyFund mobile application.

It provides a consistent application experience across public, guest and authenticated donor contexts while adapting navigation and available actions to the user's authentication state.

The shell must support two primary experiences:

- **Public and Guest Experience:** Enables users to discover campaigns, view campaign details, initiate donations and complete donations without mandatory registration.
- **Authenticated Donor Experience:** Provides donors with direct access to their dashboard, donation history, recurring contributions and account settings.

The mobile application must prioritize frequent donor actions, clear navigation, short interaction paths and native mobile interaction patterns.

The shell must not reproduce the web application's navigation structure. It shares the same product identity and functional rules while using a navigation model specifically designed for mobile devices.

---

## 3. Scope

### 3.1 In Scope

The Mobile Application Shell includes:

- Application-level layout and structural regions.
- Public and authenticated navigation contexts.
- Donor bottom navigation.
- Public navigation header.
- Authentication entry points.
- Language selection entry points.
- Authentication-aware landing behavior.
- Navigation between primary destinations.
- Navigation behavior during donation workflows.
- Shared application-level loading, error and unavailable states.
- Session-aware navigation transitions.
- Consistent screen headers and navigation controls.

### 3.2 Out of Scope

The following are not implemented as part of this screen specification:

- Campaign discovery content and filtering behavior.
- Campaign details content and donation eligibility rules.
- Donation form and payment processing.
- Donor dashboard content.
- Donation history management.
- Recurring contribution management.
- Profile editing and account security workflows.
- Authentication form behavior.
- Push notification preferences and delivery.
- Frontline user workflows.
- System Admin workflows.
- Web application navigation.

These features are specified in their respective screen and workflow documents.

### 3.3 V1 User Scope

The mobile application V1 supports:

| User Context         | Supported |
| -------------------- | --------- |
| Public visitor       | Yes       |
| Guest donor          | Yes       |
| Authenticated donor  | Yes       |
| Frontline user       | No        |
| System Administrator | No        |

Frontline and System Admin experiences are excluded from the mobile V1 release.

---

## 4. Application Structure

The application shell adapts to the user's current authentication context.

### 4.1 Public and Guest Structure

The public application experience provides access to:

- Campaign Discovery (`JF-MOB-002`)
- Campaign Details (`JF-MOB-003`)
- Guest Donation Workflow (`JF-DON-001`)
- Sign In
- Registration
- Language Selection

Campaign discovery is the primary public destination.

Users must be able to browse campaigns and access campaign details without creating an account or signing in.

The public shell must provide a clear entry point to authentication without making authentication a prerequisite for campaign discovery or donations.

### 4.2 Authenticated Donor Structure

The authenticated donor experience provides access to five primary destinations:

| Navigation Destination | Screen ID  | Purpose                                                      |
| ---------------------- | ---------- | ------------------------------------------------------------ |
| Home                   | JF-MDO-001 | Donor overview and important account information             |
| Explore                | JF-MOB-002 | Discover and browse campaigns                                |
| My Donations           | JF-MDO-004 | Review donation transactions and related information         |
| Recurring              | JF-MDO-006 | Review and manage recurring contributions                    |
| Account                | JF-MDO-010 | Access profile, language, notification and security settings |

All five destinations must be directly accessible through the donor's primary navigation.

Campaign Details (`JF-MOB-003`) is accessed from Campaign Discovery or another relevant campaign entry point. It is not a primary bottom navigation destination.

Individual recurring contribution details and modification or cancellation workflows remain contextual destinations within the Recurring Contributions experience.

---

## 5. Navigation Design

### 5.1 Donor Bottom Navigation

Authenticated donors must have a persistent bottom navigation bar containing exactly five destinations:

1. Home
2. Explore
3. My Donations
4. Recurring
5. Account

The bottom navigation is the primary navigation mechanism for authenticated donors.

Each destination must have:

- A recognizable icon.
- A concise text label.
- A clear active state.
- A sufficiently large touch target.
- Consistent visual alignment.

The active destination must be visually distinguishable from inactive destinations without relying exclusively on color.

The bottom navigation must remain available when navigating between the five primary destinations.

It must not be duplicated inside individual screen content.

### 5.2 Public Navigation

The public and guest experience uses a lightweight navigation structure.

The public navigation header must provide:

- JoyFund brand identity.
- Access to language selection.
- A Sign In action.

Campaign Discovery remains the primary public destination.

The public experience must not display authenticated donor destinations such as My Donations, Recurring or Account as if they were available to unauthenticated users.

Registration remains accessible through the authentication experience rather than being presented as a primary navigation destination.

### 5.3 Campaign Navigation

Campaign Discovery and Campaign Details are part of the same public and authenticated campaign exploration experience.

Navigation must support the following path:

`Campaign Discovery → Campaign Details`

Users must also be able to open Campaign Details directly through a valid campaign link, QR code or shared campaign link.

Returning from Campaign Details must take the user back to the previous navigation context.

When returning to Campaign Discovery, the application should preserve the previous browsing context, including search terms, selected filters, sorting and scroll position, where technically supported by the navigation implementation.

### 5.4 Navigation Patterns

The application must use native mobile navigation patterns appropriate to each interaction.

| Pattern               | Usage                                                                           |
| --------------------- | ------------------------------------------------------------------------------- |
| Bottom Navigation     | Switching between the five primary authenticated donor destinations             |
| Stack Navigation      | Moving from a listing to details or progressing through a multi-step experience |
| Screen Header         | Displaying the current screen title and relevant navigation actions             |
| Modal or Native Sheet | Temporary selections and focused contextual interactions                        |
| Contextual Workflow   | Managing recurring contributions or completing a donation                       |

A bottom navigation bar must not be used to expose every application feature.

Secondary actions and contextual workflows must remain accessible from their relevant parent screens.

---

## 6. Landing and Authentication Behavior

### 6.1 Initial Application Launch

The initial destination must depend on the user's authentication state.

| User State              | Initial Destination               |
| ----------------------- | --------------------------------- |
| Unauthenticated visitor | Campaign Discovery (`JF-MOB-002`) |
| Authenticated donor     | Donor Home (`JF-MDO-001`)         |

The application must not require authentication before presenting the public campaign discovery experience.

### 6.2 Successful Sign In

After successful authentication, the user must be redirected to Donor Home (`JF-MDO-001`).

The authenticated donor shell must become active and display the five-destination bottom navigation.

### 6.3 Sign Out

After a successful logout, the application must return the user to Campaign Discovery (`JF-MOB-002`).

The authenticated donor navigation must no longer be displayed.

Protected donor destinations must not remain accessible through the previous authenticated navigation state.

### 6.4 Session Expiration

If the donor's session expires while using the application:

- The application must stop presenting authenticated content as accessible.
- Protected destinations must require authentication again.
- The user must be redirected to the appropriate authentication experience.
- The public campaign discovery experience must remain accessible.
- The application must avoid presenting stale account information as current.

The exact session validation and renewal mechanisms belong to the authentication and backend implementation.

---

## 7. Authentication Entry Points

### 7.1 Sign In

Sign In must be accessible from the public navigation header.

It must also remain accessible from relevant authentication prompts within the application.

### 7.2 Registration

Registration must be accessible from the authentication experience.

It must not be a mandatory step before:

- Browsing campaigns.
- Viewing campaign details.
- Starting a donation.
- Completing a guest donation.

### 7.3 Guest Donation

Guest users must be able to complete the donation workflow without creating an account.

After a successful donation, the application may present an optional account creation opportunity.

This opportunity must not prevent the user from completing the donation or accessing the donation confirmation.

The optional account creation behavior is defined in `JF-DON-001 — Guest Donation Workflow`.

---

## 8. Donation Workflow Navigation

The donation workflow is a dedicated navigation experience.

When a user starts a donation:

- The application must transition from the campaign browsing context into the donation workflow.
- The donor bottom navigation must not be displayed during the donation and payment experience.
- The donation workflow must provide its own navigation controls.
- The user must be able to understand their current progress.
- Navigation back to previous steps must be available when doing so does not create a payment or transaction risk.

The application must prevent accidental navigation away from critical payment interactions where possible.

Payment-related transitions must respect the actual transaction state.

The interface must never assume that a payment has failed or succeeded merely because the user navigated away, closed a screen or experienced a temporary network interruption.

The donation workflow must handle payment outcomes and recovery according to the payment integration's confirmed transaction status.

The detailed donation and payment interaction rules are defined in `JF-DON-001 — Guest Donation Workflow`.

---

## 9. Language Selection

### 9.1 Supported Languages

The mobile application must support:

- French
- English

### 9.2 Language Selection Entry Points

Language selection must be accessible from:

- The public navigation header.
- Account Settings (`JF-MDO-010`) for authenticated donors.

### 9.3 Language Persistence

The user's selected language must be preserved between application sessions.

The selected language must be applied consistently across:

- Application navigation.
- Screen titles and labels.
- System-level application messages.
- Authentication interfaces.
- Campaign browsing interfaces.
- Donation workflow interfaces.
- Donor account interfaces.

Language selection must not reset the user's current navigation context unnecessarily.

The implementation must use the application's established localization architecture.

---

## 10. Screen-Level Shell Elements

### 10.1 Public Header

The public header must contain:

- JoyFund brand identity.
- Language selection access.
- Sign In action.

The header must remain visually lightweight and must not compete with campaign content for attention.

### 10.2 Authenticated Donor Navigation

The authenticated donor shell must contain:

- The current screen content.
- The five-destination bottom navigation.
- Contextual screen headers and actions where required.

Each destination is responsible for its own content hierarchy and screen-specific interactions.

### 10.3 Screen Headers

Screen headers must:

- Clearly identify the current destination.
- Provide a back action when the screen belongs to a navigation stack.
- Display relevant contextual actions when required.
- Respect native platform conventions.
- Avoid unnecessary actions that duplicate primary navigation.

The header must not force every screen into an identical layout when its content or workflow requires a different structure.

### 10.4 Safe Areas

The shell must respect iOS and Android safe areas.

Content must not overlap:

- Device status areas.
- System navigation areas.
- Camera and sensor cutouts.
- Bottom navigation controls.
- Keyboard interaction areas.

The layout must remain usable across different device sizes and orientations supported by the application.

---

## 11. Interaction and Navigation States

The shell must account for the following application-level states.

### 11.1 Initial Loading

When the application is initializing or resolving the user's authentication state:

- Display an appropriate application loading state.
- Avoid briefly exposing authenticated content to an unauthenticated user.
- Avoid displaying the wrong navigation context before authentication resolution.

### 11.2 Navigation Loading

When navigation requires data or session validation:

- Provide appropriate visual feedback.
- Prevent repeated actions that could cause duplicate navigation.
- Preserve the user's current context where possible.

### 11.3 Authentication Error

When authentication cannot be established:

- Do not activate the authenticated donor shell.
- Keep public campaign discovery accessible.
- Provide an appropriate route to Sign In when necessary.

### 11.4 Unavailable Destination

If a destination cannot be opened because of a session or access restriction:

- Explain the issue clearly.
- Provide an appropriate recovery action.
- Avoid leaving the user on a blank or broken screen.

### 11.5 Offline or Network Interruption

If network connectivity is unavailable:

- Preserve the application shell.
- Avoid presenting incomplete navigation as a successful operation.
- Provide feedback appropriate to the affected screen.
- Allow retry when the operation can safely be repeated.

The handling of offline data and transaction recovery must follow the relevant feature specifications.

---

## 12. Accessibility and Usability Requirements

The application shell must follow native mobile accessibility principles.

Requirements include:

- Clear and readable navigation labels.
- Accessible names for navigation icons.
- Sufficient touch target sizes.
- Visible active and selected states.
- Appropriate text contrast.
- Compatibility with supported screen readers.
- Respect for device text scaling where technically supported.
- No reliance on color alone to communicate navigation state.
- Predictable navigation behavior.
- Clear feedback for important navigation and authentication transitions.

The bottom navigation must remain understandable without requiring users to interpret icons alone.

---

## 13. Responsive and Platform Behavior

The application must be implemented as a native mobile experience for iOS and Android.

The shell must adapt to:

- Different screen dimensions.
- Different screen densities.
- iOS and Android system insets.
- Native keyboard behavior.
- Platform-specific navigation conventions.
- Device orientation where supported.

The application must maintain a coherent visual identity across both platforms while respecting their respective interaction conventions.

The shell must not attempt to reproduce the responsive web navigation as a mobile layout.

---

## 14. Functional Requirements

| ID         | Requirement                                                                                     | Priority |
| ---------- | ----------------------------------------------------------------------------------------------- | -------- |
| MOB-SH-001 | The application must support public, guest and authenticated donor contexts.                    | Must     |
| MOB-SH-002 | Unauthenticated users must land on Campaign Discovery.                                          | Must     |
| MOB-SH-003 | Authenticated donors must land on Donor Home.                                                   | Must     |
| MOB-SH-004 | Authenticated donors must have five primary bottom navigation destinations.                     | Must     |
| MOB-SH-005 | The donor bottom navigation must provide Home, Explore, My Donations, Recurring and Account.    | Must     |
| MOB-SH-006 | Public navigation must provide access to language selection and Sign In.                        | Must     |
| MOB-SH-007 | Public campaign discovery and campaign details must be accessible without authentication.       | Must     |
| MOB-SH-008 | Guest users must be able to complete donations without mandatory registration.                  | Must     |
| MOB-SH-009 | Registration must remain accessible through the authentication experience.                      | Must     |
| MOB-SH-010 | Successful sign-in must redirect the user to Donor Home.                                        | Must     |
| MOB-SH-011 | Successful logout must redirect the user to Campaign Discovery.                                 | Must     |
| MOB-SH-012 | Authenticated donor destinations must not remain accessible after logout or session expiration. | Must     |
| MOB-SH-013 | The donation workflow must use dedicated navigation without the donor bottom navigation.        | Must     |
| MOB-SH-014 | Donation navigation must respect transaction and payment states.                                | Must     |
| MOB-SH-015 | French and English must be available as application languages.                                  | Must     |
| MOB-SH-016 | The selected language must persist between application sessions.                                | Must     |
| MOB-SH-017 | The shell must respect iOS and Android safe areas.                                              | Must     |
| MOB-SH-018 | The shell must provide appropriate loading, authentication and navigation error states.         | Must     |
| MOB-SH-019 | The application must support native mobile accessibility conventions.                           | Must     |
| MOB-SH-020 | Frontline and System Admin experiences must remain outside the mobile V1 scope.                 | Must     |

---

## 15. Acceptance Criteria

The Mobile Application Shell is considered complete when all the following conditions are satisfied:

1. An unauthenticated user can launch the application and access Campaign Discovery without signing in.
2. A public user can access Campaign Details without authentication.
3. A guest user can enter and complete the donation workflow without mandatory registration.
4. Public navigation provides access to Sign In and language selection.
5. A successfully authenticated donor is redirected to Donor Home.
6. An authenticated donor can navigate directly between Home, Explore, My Donations, Recurring and Account.
7. The donor bottom navigation displays exactly five primary destinations.
8. Campaign Details is accessible from campaign browsing without being added to the bottom navigation.
9. A donor can sign out and return to Campaign Discovery.
10. Authenticated destinations are no longer accessible after logout or session expiration.
11. The donation workflow does not display the donor bottom navigation.
12. Donation navigation respects payment and transaction states.
13. Users can switch between French and English.
14. The selected language remains available after closing and reopening the application.
15. The shell behaves correctly with supported iOS and Android safe areas.
16. Loading, unavailable and authentication error states do not leave users with a broken navigation experience.
17. Frontline and System Admin interfaces are not exposed as mobile V1 destinations.

---

## 16. Dependencies and Related Specifications

The Mobile Application Shell depends on the following specifications:

| Document                               | Relationship                                                                      |
| -------------------------------------- | --------------------------------------------------------------------------------- |
| `JF-MOB-002 — Campaign Discovery`      | Primary public destination and authenticated Explore destination                  |
| `JF-MOB-003 — Campaign Details`        | Campaign navigation destination                                                   |
| `JF-DON-001 — Guest Donation Workflow` | Dedicated donation navigation experience                                          |
| `JF-MDO-001 — Donor Home`              | Authenticated landing destination                                                 |
| `JF-MDO-004 — My Donations`            | Primary donor navigation destination                                              |
| `JF-MDO-006 — Recurring Contributions` | Primary donor navigation destination                                              |
| `JF-MDO-010 — Account Settings`        | Account and language settings destination                                         |
| Authentication Specifications          | Sign In, Registration, session resolution and logout behavior                     |
| Mobile Design System                   | Native visual foundations, typography, colors, spacing and interaction components |

---

## 17. Implementation Notes

The Mobile Application Shell defines the expected user-facing behavior and navigation structure. It does not prescribe a specific navigation library, state management solution or authentication implementation.

The implementation must:

- Reuse the established JoyFund design tokens and shared visual foundations.
- Keep mobile navigation independent from web navigation.
- Use a consistent authentication state to determine the active shell.
- Avoid duplicating business logic already defined in feature specifications.
- Keep contextual workflows separate from primary navigation.
- Preserve navigation context when returning from campaign details where technically supported.
- Ensure payment-related navigation does not create ambiguity about transaction status.

No new backend capability is implied by this specification.

Any behavior requiring backend support must rely on the existing confirmed API and authentication capabilities.

---

## 18. Final Scope Summary

The JoyFund mobile V1 shell supports two user experiences:

**Public and Guest**

- Campaign Discovery
- Campaign Details
- Guest Donation Workflow
- Sign In
- Registration
- Language Selection

**Authenticated Donor**

- Donor Home
- Explore
- My Donations
- Recurring Contributions
- Account Settings

The authenticated donor experience uses a five-destination bottom navigation.

Public users can discover campaigns and donate without registration. Authentication is optional until the user chooses to access donor-specific features.

Donation workflows use dedicated navigation, while language selection remains available from both public navigation and Account Settings.

Frontline and System Admin mobile experiences are excluded from V1.
