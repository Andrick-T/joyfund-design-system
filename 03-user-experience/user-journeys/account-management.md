# Account Management Journey

**Document ID:** JF-UX-JNY-005  
**Repository Path:** `03-user-experience/user-journeys/account-management.md`  
**Status:** Proposed  
**Version:** 1.0.0  
**Last Updated:** December 2026  
**Scope:** Account-Based Donors, Web Application, Native Mobile Application

---

## 1. Purpose

This document defines the end-to-end account management experience for JoyFund donors.

It describes how donors voluntarily create accounts, authenticate, manage their personal information, access their donation history, review receipts, manage recurring contributions, and control their account preferences.

JoyFund is designed to support donations without mandatory registration. An account is an optional way for donors to maintain a more continuous relationship with the platform.

The account management experience must therefore provide meaningful benefits without introducing unnecessary barriers to public access or donation completion.

This document covers:

- Optional account creation.
- Registration and account activation.
- Sign-in and sign-out.
- Password recovery and account security.
- Profile management.
- Donation history.
- Donation details and receipts.
- Recurring contribution management.
- Language and notification preferences.
- Guest-to-account continuity.
- Account recovery and lifecycle.
- Web and native mobile experiences.

It defines the intended user experience and functional expectations. Actual authentication mechanisms, backend capabilities, and data relationships must be validated against the existing application architecture.

## 2. Product Principles

Account management must follow these principles:

1. **Account creation remains optional.** Donors must be able to discover campaigns and donate without registering.
2. **Registration must provide clear value.** The platform should explain what an account enables.
3. **Existing donations must not be hidden behind registration.** Guest donors must retain access to the information and receipts made available through their transaction.
4. **Donor ownership must be verified.** Personal donation history must never be exposed based only on an unverified email address or phone number.
5. **Account management must be simple.** Common tasks should require minimal effort.
6. **Security must be understandable.** Authentication and recovery processes must communicate what is happening.
7. **Financial information must remain accurate.** Donation history must reflect authoritative transaction records.
8. **Donors must retain control.** They should be able to update eligible information, manage preferences, and request account-related actions.
9. **Web and mobile must remain consistent in business behavior.** Their interaction patterns may differ according to platform conventions.
10. **French and English must be supported from launch.**

## 3. Account Management Scope

### 3.1 Account Purpose

A JoyFund donor account provides a personal space for managing the donor's relationship with the platform.

It may enable:

- Access to a consolidated donation history.
- Review of individual donation details.
- Access to available receipts.
- Management of recurring contributions.
- Maintenance of profile information.
- Management of language preferences.
- Management of notification preferences.
- Access to relevant account security controls.

The availability of each capability depends on verified backend functionality.

### 3.2 Account Is Not a Donation Requirement

The following actions must remain available without an account:

- Opening public campaign pages.
- Reviewing public campaign information.
- Initiating a donation.
- Completing a supported one-time donation.
- Completing a supported guest recurring contribution.
- Accessing a transaction confirmation.
- Accessing a receipt through the supported transaction access mechanism.

The application must never redirect a donor to mandatory registration merely because they want to contribute.

### 3.3 Account-Based Donor

An account-based donor is an individual who voluntarily creates a JoyFund account and authenticates to access personal donor functionality.

An account-based donor may have previously donated as a guest.

Account registration and previous guest donation records must remain conceptually separate until a secure ownership-verification and association process has been completed.

## 4. Journey Participants

| Participant                       | Responsibility                                                         |
| --------------------------------- | ---------------------------------------------------------------------- |
| Donor                             | Creates and manages a personal account                                 |
| JoyFund Web Application           | Provides account-related web experiences                               |
| JoyFund Native Mobile Application | Provides native account experiences                                    |
| Shared Backend                    | Maintains account, authentication, profile, and donation relationships |
| Authentication Services           | Handle identity verification and session management                    |
| Notification Services             | Deliver relevant account and security communications                   |

The backend remains authoritative for identity, authentication, account ownership, authorization, and personal donation data.

## 5. Account Management Entry Points

A donor may enter the account management journey through:

- A voluntary registration action on the public website.
- A registration invitation after a successful donation.
- A sign-in action.
- A native mobile application account entry point.
- A donor dashboard.
- An account-related notification.
- A recurring contribution management action.
- A guest-to-account conversion invitation.

Account-related entry points must not interfere with public campaign discovery or guest donation.

## 6. High-Level Journey

The account management journey is organized into eight stages.

| Stage                  | Donor activity                                                  | Expected experience                    |
| ---------------------- | --------------------------------------------------------------- | -------------------------------------- |
| 1. Account discovery   | Understands the value of an account                             | Clear explanation of benefits          |
| 2. Registration        | Provides required information                                   | Simple and accessible registration     |
| 3. Verification        | Confirms ownership of a contact channel, where required         | Secure and understandable verification |
| 4. Authentication      | Signs in to JoyFund                                             | Reliable access                        |
| 5. Account overview    | Reviews personal donor information                              | Clear account dashboard                |
| 6. Account management  | Updates profile and preferences                                 | Simple controls                        |
| 7. Donation management | Reviews donations, receipts, and recurring contributions        | Transparent financial history          |
| 8. Account lifecycle   | Signs out, recovers access, or requests account-related actions | Secure account control                 |

The donor may enter at different stages depending on whether they are a new user, returning user, or guest donor choosing to create an account.

## 7. Stage 1 — Discovering the Value of an Account

**Donor objective:** Understand why creating an account may be useful.

JoyFund may introduce account creation through:

- Public navigation.
- A voluntary registration page.
- A post-donation invitation.
- A relevant donor engagement message.

### 7.1 Communicating Account Benefits

The interface should explain the practical benefits of registration, including:

- Viewing donation history in one place.
- Accessing available receipts.
- Managing recurring contributions.
- Updating personal information.
- Managing language and notification preferences.
- Maintaining a more continuous relationship with supported campaigns.

### 7.2 Optional Registration

The platform must communicate that account creation is optional.

A guest donor must be able to decline registration and continue using the relevant public or guest functionality.

The interface must not use coercive language, misleading warnings, or unnecessary interruptions to encourage registration.

### 7.3 Post-Donation Invitation

After a successful donation, JoyFund may invite the donor to create an account.

The invitation should explain how an account can improve future donation management.

It must not suggest that the completed donation is invalid, incomplete, or inaccessible because the donor has not registered.

## 8. Stage 2 — Account Registration

**Donor objective:** Create a personal JoyFund account.

### 8.1 Registration Entry

Registration must be accessible through a clear and voluntary action.

The registration experience should not interrupt public campaign browsing or guest donation completion.

### 8.2 Information Collection

Potential registration information includes:

- Full name.
- Email address.
- Phone number.
- Password or another approved authentication credential.
- Required consent and acknowledgement information.

The final required fields must be determined through product, backend, and security validation.

Registration must collect only information necessary for the account's intended purpose.

### 8.3 Form Requirements

Registration forms must:

- Clearly identify required and optional fields.
- Provide appropriate field labels and instructions.
- Validate information before submission where possible.
- Preserve safe user input after recoverable errors.
- Display localized validation messages.
- Avoid unnecessary repetition of information already securely available.
- Communicate password requirements before submission when passwords are used.

### 8.4 Registration Submission

After submission, the interface must communicate the result accurately.

Possible states include:

- Registration successful.
- Verification required.
- Registration pending.
- Registration failed.
- Account already exists.
- Information requires correction.

The interface must not disclose whether another person has an account through overly revealing responses.

### 8.5 Existing Account

If the submitted email address or phone number is already associated with an account, the application should provide a safe sign-in or account recovery route.

The exact response must follow the authentication system's privacy requirements.

## 9. Stage 3 — Account Verification

**Donor objective:** Verify ownership of the required contact channel or complete another approved identity verification step.

Verification requirements depend on the authentication architecture.

### 9.1 Verification Methods

Potential methods include:

- Email verification link.
- Email verification code.
- SMS one-time password.
- Another approved verification mechanism.

The final method must be validated against the existing backend and authentication configuration.

### 9.2 Verification Experience

The interface must:

- Explain why verification is required.
- Identify the destination using privacy-preserving masking where appropriate.
- Communicate code or link expiration.
- Provide a resend mechanism where supported.
- Display verification errors clearly.
- Prevent uncontrolled repeated attempts.

### 9.3 Verification Outcomes

Possible outcomes include:

- Verification successful.
- Verification pending.
- Verification expired.
- Verification failed.
- Verification temporarily unavailable.

The donor must receive a clear next step for recoverable situations.

### 9.4 Account Activation

The application must clearly distinguish account registration from successful activation or verification where these are separate backend operations.

The interface must not indicate that the account is fully ready when a required activation step remains incomplete.

## 10. Stage 4 — Authentication

**Donor objective:** Access an existing JoyFund account.

### 10.1 Sign-In

The sign-in experience should support the authentication methods approved for JoyFund.

Potential credentials include:

- Email address and password.
- Phone number and password.
- Another verified authentication method.

The final sign-in identifier and credential model must be validated.

### 10.2 Sign-In Requirements

The interface must:

- Provide clear identification fields.
- Communicate password requirements where relevant.
- Support password visibility controls where appropriate.
- Provide access to password recovery.
- Display localized error messages.
- Avoid exposing sensitive authentication details.
- Prevent unnecessary information loss after recoverable errors.

### 10.3 Authentication States

Potential states include:

- Signed out.
- Authenticating.
- Authenticated.
- Authentication failed.
- Session expired.
- Account verification required.
- Account temporarily restricted, where supported.

### 10.4 Session Continuity

The application should provide appropriate session continuity while respecting security requirements.

The exact behavior for session expiration, persistent sign-in, device changes, and concurrent sessions must be established through authentication architecture decisions.

### 10.5 Post-Authentication Destination

After successful sign-in, the donor should return to the intended destination where it is safe and valid.

Examples include:

- Donor dashboard.
- Donation history.
- Recurring contribution details.
- Account profile.

Redirect destinations must be validated to prevent unsafe external redirects or unauthorized navigation.

## 11. Stage 5 — Donor Account Overview

**Donor objective:** Understand their relationship with JoyFund from a central account space.

The donor dashboard should provide a clear summary of relevant personal activity.

### 11.1 Overview Content

Potential dashboard information includes:

- Donor profile summary.
- Recent donation activity.
- Total successful contributions, where reliably calculated.
- Active recurring commitments, where supported.
- Recent receipts or transaction references.
- Relevant account notifications.
- Shortcuts to frequently used account functions.

### 11.2 Financial Summary Accuracy

Financial statistics must be based on authoritative records.

The interface must distinguish:

- Successful donations.
- Pending transactions.
- Failed transactions.
- Cancelled transactions.
- Active recurring commitments.
- Historical contribution totals.

Pending or failed payment attempts must not be included in completed donation totals.

### 11.3 Dashboard Prioritization

The dashboard should prioritize:

1. Recent donor activity.
2. Access to donation history.
3. Recurring contribution management.
4. Relevant receipts.
5. Profile and preference management.

The interface must avoid unnecessary statistics, decorative visualizations, or unsupported impact claims.

### 11.4 Empty State

A newly registered donor may have no donation history.

The empty state should:

- Explain that no donations are currently associated with the account.
- Provide a clear route to public campaigns.
- Avoid suggesting that registration was unsuccessful.
- Preserve access to guest donation functionality.

## 12. Stage 6 — Profile Management

**Donor objective:** Review and maintain personal account information.

### 12.1 Profile Information

Potential profile fields include:

- Full name.
- Email address.
- Phone number.
- Profile preferences.
- Other validated account information.

The final profile structure must reflect actual backend capabilities and data requirements.

### 12.2 Editing Profile Information

The donor should be able to update supported profile information.

The interface must:

- Clearly distinguish current values from editable fields.
- Validate changes.
- Communicate successful updates.
- Preserve existing information if an update fails.
- Require additional verification for sensitive contact changes where necessary.

### 12.3 Contact Information Changes

Changing an email address or phone number may affect authentication, notifications, and guest recurring contribution management.

The application must not treat a submitted contact change as verified until the required verification process is complete.

### 12.4 Profile Completion

JoyFund should not require unnecessary profile completion before a donor can access their account or make a donation.

Optional profile information must remain clearly identified as optional.

## 13. Stage 7 — Donation History and Management

**Donor objective:** Review personal contribution activity and access relevant transaction information.

### 13.1 Donation History

The account should provide access to donation records associated with the authenticated donor.

Potential information includes:

- Campaign.
- Contribution amount.
- Currency.
- Donation date.
- Contribution type.
- Transaction reference.
- Payment status.
- Available receipt.

### 13.2 Transaction Status

The interface must distinguish:

- Successful.
- Pending.
- Failed.
- Cancelled.
- Unknown or under verification.

The exact status vocabulary must align with authoritative backend and payment-provider states.

### 13.3 Donation Details

A donor should be able to open an individual donation record and review available information.

The detail view may include:

- Campaign information.
- Amount and currency.
- Transaction reference.
- Payment method, where available.
- Transaction date.
- Payment status.
- Receipt access.
- Relevant support information.

### 13.4 Receipts

Where receipts are generated, donors should be able to access the corresponding receipt through the account.

The interface must distinguish a payment confirmation from a formal receipt where these are different documents.

Receipt availability must not depend exclusively on account creation.

Guest donors must retain an approved method of accessing their transaction confirmation and available receipt.

### 13.5 Donation Record Integrity

The interface must not:

- Invent missing transaction information.
- Present pending payments as successful.
- Treat failed payment attempts as completed donations.
- Modify historical transactions through profile actions.
- Expose records that do not belong to the authenticated donor.

## 14. Stage 8 — Recurring Contribution Management

**Donor objective:** Review and control existing recurring commitments.

The donor account should provide a central location for recurring contribution management.

### 14.1 Recurring Contribution Overview

The interface should display, where supported:

- Campaign.
- Amount.
- Currency.
- Weekly frequency.
- Commitment status.
- Authorization status.
- Next expected contribution date.
- Available management actions.

### 14.2 Individual Recurring Payments

The donor must be able to distinguish an ongoing recurring commitment from individual transactions generated by that commitment.

Each individual payment must have its own authoritative status.

### 14.3 Modification

The donor should be able to modify supported commitment attributes.

Before confirming changes, the interface must explain the current terms, proposed terms, and effective date where available.

### 14.4 Cancellation

The donor must be able to cancel a recurring commitment.

The established product requirement is immediate cancellation of future contributions.

The interface must communicate the authoritative cancellation outcome and distinguish cancellation from refund.

### 14.5 Payment Problems

The donor should be able to review relevant payment problems and access verified recovery actions.

A failed individual payment must not automatically be presented as a cancelled recurring commitment.

### 14.6 Technical Validation

Recurring contribution management must be aligned with:

- CamPay capabilities.
- Backend recurring commitment model.
- Payment scheduling.
- Authorization mechanisms.
- Guest-to-account association rules.
- Transaction history and reconciliation.

Automated weekly collection must not be promised until verified.

## 15. Stage 9 — Account Preferences

**Donor objective:** Control the language and communication experience.

### 15.1 Language Preference

Donors must be able to choose between:

- French.
- English.

The selected preference should be respected across supported authenticated experiences.

Language switching must not:

- Sign the donor out.
- Delete form input.
- Alter financial amounts.
- Change recurring contribution terms.
- Interrupt a payment operation.

### 15.2 Notification Preferences

Where supported, donors may manage optional communication preferences.

Potential categories include:

- Transaction-related communication.
- Recurring contribution updates.
- Account security notifications.
- General product announcements.
- Optional campaign or marketing communication.

The platform must distinguish necessary transactional or security communications from optional promotional communications.

### 15.3 Notification Channels

Potential channels include:

- Email.
- SMS.
- Native push notifications.

The final supported channels and their preference controls must be validated.

### 15.4 Privacy Preferences

The donor should be able to review relevant privacy and consent information.

Optional consent must not be assumed from account creation or donation activity.

## 16. Stage 10 — Account Security

**Donor objective:** Maintain secure access to personal account information.

### 16.1 Password Management

Where password-based authentication is used, donors should have access to:

- Password change.
- Password recovery.
- Clear password requirements.
- Relevant security feedback.

### 16.2 Password Recovery

The recovery journey should:

1. Allow the donor to request account recovery.
2. Provide a privacy-preserving response.
3. Deliver an approved verification mechanism.
4. Validate the recovery request.
5. Allow the donor to establish a new credential.
6. Communicate the result.

Recovery links and codes must expire according to security policy.

### 16.3 Session Management

Where supported, donors should be able to review or terminate active sessions.

The exact session management capabilities must be established through authentication architecture validation.

### 16.4 Sensitive Account Changes

Changes affecting account ownership, verified contact information, or authentication credentials may require additional verification.

The interface must explain these requirements without exposing security-sensitive implementation details.

### 16.5 Security Notifications

Relevant security events may include:

- Password change.
- Contact information change.
- New device or session activity, where supported.
- Account recovery.
- Other validated security events.

Security notifications must avoid including passwords, authentication codes, or sensitive personal data.

## 17. Guest-to-Account Continuity

Guest-to-account continuity is particularly important because JoyFund does not require registration before donation.

A donor may complete one or more donations before deciding to create an account.

### 17.1 Core Requirement

A newly created account must not automatically gain access to historical guest transactions merely because it uses the same email address or phone number.

Ownership must be established through an approved verification process.

### 17.2 Proposed Association Journey

A possible journey is:

1. The donor completes a guest donation.
2. JoyFund offers optional account creation.
3. The donor creates an account.
4. The donor verifies the relevant contact channel.
5. JoyFund identifies eligible guest records through a secure association process.
6. The donor completes any additional required verification.
7. Eligible records become available within the account.

This is a proposed experience, not a confirmed backend capability.

### 17.3 Association Requirements

The process must:

- Verify ownership of relevant guest records.
- Avoid exposing another person's transactions.
- Prevent duplicate financial records.
- Preserve original transaction references.
- Maintain accurate donation history.
- Handle contact information changes safely.
- Provide clear feedback when records cannot be associated.

### 17.4 Recurring Commitments

If a guest donor creates an account, an existing guest recurring commitment may be associated with that account only through an approved ownership-verification process.

The association must not create a second commitment or alter the original payment authorization.

## 18. Account Lifecycle Actions

### 18.1 Sign-Out

The donor must be able to sign out through an accessible account action.

After sign-out:

- Private account information must no longer be accessible through the authenticated interface.
- Protected routes must require authentication.
- Sensitive cached information must be handled according to platform security requirements.
- Public campaign access must remain available.

### 18.2 Account Deactivation

Account deactivation is a product capability that requires further definition.

If introduced, the interface must explain its effects on:

- Account access.
- Personal profile information.
- Donation history.
- Receipts.
- Active recurring commitments.
- Transactional communication.
- Existing legal or operational record-retention obligations.

Deactivation must not silently cancel recurring commitments or imply that financial records have been deleted.

### 18.3 Account Deletion

Account deletion requires a separate product, legal, and technical policy.

The interface must not promise immediate deletion of financial or operational records where retention is required.

Before deletion is confirmed, the donor must understand the consequences and any outstanding actions.

### 18.4 Active Recurring Commitments

If a donor requests account deactivation or deletion while recurring commitments remain active, JoyFund must clearly explain the necessary steps.

Account lifecycle operations must not bypass the established recurring cancellation process.

### 18.5 Account Recovery

The donor should have a clear recovery path when they lose access to their account or verified contact channel.

The recovery process must prioritize identity verification and protection against unauthorized access.

## 19. Web and Native Mobile Experience

### 19.1 Web Application

The web account experience should support:

- Registration and authentication.
- Account overview.
- Profile management.
- Donation history.
- Donation details.
- Receipt access.
- Recurring contribution management.
- Language and notification preferences.
- Security controls.
- Account lifecycle actions where approved.

The web application may present richer financial details, longer transaction histories, and expanded explanatory information.

### 19.2 Native Mobile Application

The native mobile experience should prioritize:

- Quick sign-in.
- Clear account overview.
- Easy access to recent donations.
- Convenient recurring contribution management.
- Focused profile and preference controls.
- Secure native authentication capabilities where approved.
- Clear account security feedback.

Native platform capabilities must be used according to their security and usability benefits.

### 19.3 Cross-Platform Consistency

Web and mobile must share:

- Account ownership rules.
- Authentication requirements.
- Profile data.
- Donation history.
- Transaction status definitions.
- Recurring contribution business rules.
- Language preferences, subject to validated synchronization behavior.
- Privacy and security requirements.

The layouts and navigation patterns may differ according to platform conventions.

## 20. Localization Requirements

All account management experiences must be available in French and English from launch.

Localized content includes:

- Registration instructions.
- Form labels and validation.
- Authentication messages.
- Verification instructions.
- Password recovery.
- Profile management.
- Donation history.
- Receipt descriptions.
- Recurring contribution management.
- Security notifications.
- Privacy and consent information.
- Account lifecycle messages.

Language selection must remain available without requiring the donor to create a new account or repeat an authentication process unnecessarily.

All JoyFund-controlled strings must be managed through the approved localization system.

## 21. Accessibility Requirements

Account management must be usable by donors with different accessibility needs.

The experience must support:

- Clear form labels.
- Keyboard navigation on web.
- Appropriate screen-reader semantics.
- Visible focus indicators.
- Accessible validation feedback.
- Sufficient color contrast.
- Meaningful button and action labels.
- Clear status communication beyond color alone.
- Accessible authentication and recovery interactions.
- Readable financial information.
- Consistent interaction behavior.

Native mobile controls should follow platform accessibility conventions.

## 22. Privacy and Security Requirements

Account management provides access to personal and financial information and must follow privacy-by-design principles.

### 22.1 Data Access

Donors may access only information authorized for their account.

The backend must enforce ownership and object-level authorization for all personal records.

### 22.2 Personal Information

The application must avoid unnecessary exposure of:

- Contact details.
- Authentication information.
- Transaction identifiers.
- Personal account data.
- Sensitive operational information.

### 22.3 Financial Information

Donation history and receipts must be retrieved through authorized backend operations.

Client-side filtering or route visibility must never replace backend access control.

### 22.4 Guest and Account Separation

Guest transaction access and authenticated account access must remain governed by verified ownership.

### 22.5 Beneficiary Privacy

Donor account functionality must not expose confidential beneficiary records or institutional information unless a separate, explicitly authorized product workflow permits it.

### 22.6 Auditability

Relevant account and security actions should be recorded through appropriate backend audit mechanisms.

These may include:

- Account creation.
- Verification.
- Authentication events.
- Profile changes.
- Credential changes.
- Recurring contribution modifications.
- Recurring contribution cancellations.
- Account lifecycle requests.

## 23. Journey States and Recovery

| Situation                          | Expected behavior                                                 |
| ---------------------------------- | ----------------------------------------------------------------- |
| Donor chooses not to register      | Continue public or guest experience                               |
| Registration submitted             | Communicate the authoritative result                              |
| Account already exists             | Offer a safe sign-in or recovery route                            |
| Verification pending               | Explain the remaining verification step                           |
| Verification expired               | Provide a secure recovery or resend option                        |
| Registration failed                | Preserve safe input and provide correction guidance               |
| Authentication successful          | Navigate to the intended authorized destination                   |
| Authentication failed              | Display a clear, privacy-preserving error                         |
| Session expired                    | Protect private content and request reauthentication              |
| No donation history                | Display a useful empty state and public campaign access           |
| Donation record unavailable        | Explain the issue without inventing transaction details           |
| Receipt unavailable                | Explain its current availability and any appropriate next step    |
| Profile update successful          | Display the updated authoritative information                     |
| Profile update failed              | Preserve existing information and explain recovery                |
| Contact change pending             | Clearly distinguish submitted from verified information           |
| Password recovery requested        | Provide privacy-preserving feedback                               |
| Password recovery expired          | Offer a new recovery request                                      |
| Recurring contribution failed      | Preserve the authoritative commitment state                       |
| Guest records cannot be associated | Explain the limitation and provide a support path                 |
| Account deactivation requested     | Explain consequences and required steps                           |
| Account deletion requested         | Apply the approved deletion and retention policy                  |
| Network interruption               | Preserve safe context and prevent unintended duplicate operations |

## 24. Acceptance Criteria

The account management journey is ready for detailed screen design and implementation when the following conditions are satisfied.

### Registration and Authentication

- [ ] Account creation is optional.
- [ ] Public campaign access does not require authentication.
- [ ] Guest donations do not require registration.
- [ ] Registration collects only necessary information.
- [ ] Verification behavior is documented.
- [ ] Sign-in and sign-out are clearly accessible.
- [ ] Password recovery or the approved alternative is defined.
- [ ] Session behavior is documented.

### Profile and Preferences

- [ ] Donors can review their profile.
- [ ] Supported profile fields can be updated.
- [ ] Sensitive contact changes follow appropriate verification.
- [ ] French and English preferences are available.
- [ ] Notification preferences are separated from mandatory transactional communication.
- [ ] Privacy and consent information is accessible.

### Donation Management

- [ ] Account-based donors can review authorized donation records.
- [ ] Transaction states are accurate.
- [ ] Receipts are accessible where available.
- [ ] Donation totals exclude unsuccessful transactions.
- [ ] Recurring commitments are distinct from individual payment transactions.
- [ ] Supported recurring modifications are available.
- [ ] Recurring cancellation stops future contributions immediately according to the product decision.

### Guest-to-Account Continuity

- [ ] Guest donation remains independent of account creation.
- [ ] Historical guest transactions are not automatically exposed through unverified contact matching.
- [ ] Record association requires approved ownership verification.
- [ ] Guest recurring commitments can be associated only through a secure validated process.

### Security and Lifecycle

- [ ] Backend authorization protects all personal records.
- [ ] Account security actions are appropriately protected.
- [ ] Sign-out protects private account information.
- [ ] Deactivation and deletion policies are defined before their UI is introduced.
- [ ] Active recurring commitments are handled explicitly during account lifecycle operations.

### Cross-Platform and Localization

- [ ] Web and native mobile provide consistent account capabilities according to platform scope.
- [ ] French and English are supported throughout.
- [ ] Account workflows meet accessibility requirements.
- [ ] Network and recovery states are covered.

## 25. Open Validation Register

| ID          | Validation item                    | Required outcome                                                |
| ----------- | ---------------------------------- | --------------------------------------------------------------- |
| JNY-ACC-001 | Authentication architecture        | Confirm actual authentication implementation                    |
| JNY-ACC-002 | Registration fields                | Define required and optional fields                             |
| JNY-ACC-003 | Sign-in identifier                 | Confirm email, phone, or another supported identifier           |
| JNY-ACC-004 | Verification method                | Confirm email, SMS, or alternative verification                 |
| JNY-ACC-005 | Password policy                    | Validate password requirements where applicable                 |
| JNY-ACC-006 | Session management                 | Define expiration, persistence, and concurrent session behavior |
| JNY-ACC-007 | Account recovery                   | Confirm recovery process and security requirements              |
| JNY-ACC-008 | Profile data model                 | Validate actual profile fields and update capabilities          |
| JNY-ACC-009 | Contact changes                    | Define verification requirements                                |
| JNY-ACC-010 | Donation ownership                 | Confirm donor-to-transaction data relationships                 |
| JNY-ACC-011 | Guest record association           | Define secure guest-to-account association                      |
| JNY-ACC-012 | Recurring commitment association   | Validate secure migration of guest recurring access             |
| JNY-ACC-013 | Receipt availability               | Confirm receipt generation and retrieval mechanisms             |
| JNY-ACC-014 | Donation summaries                 | Define authoritative calculation rules                          |
| JNY-ACC-015 | Notification preferences           | Confirm supported notification channels and controls            |
| JNY-ACC-016 | Language synchronization           | Define preference behavior across web and mobile                |
| JNY-ACC-017 | Account deactivation               | Determine whether deactivation is supported                     |
| JNY-ACC-018 | Account deletion                   | Define legal, operational, and technical requirements           |
| JNY-ACC-019 | Active commitments during deletion | Define how recurring contributions must be handled              |
| JNY-ACC-020 | Account auditability               | Confirm required audit events and retention                     |
| JNY-ACC-021 | Mobile authentication              | Validate supported native authentication capabilities           |
| JNY-ACC-022 | Multiple devices                   | Define device and session management behavior                   |
| JNY-ACC-023 | Existing account migration         | Validate any existing donor account migration requirements      |

These items must be resolved through product decisions, backend inspection, authentication review, and security validation.

## 26. Related Documents

### User Journeys

- `public-access.md`
- `donor-journey.md`
- `guest-donation.md`
- `recurring-donation.md`
- `frontline-journeys.md`

### User Flows

- `../user-flows/guest-one-time-donation.md`
- `../user-flows/guest-recurring-donation.md`
- `../user-flows/recurring-management.md`
- `../user-flows/payment-processing.md`
- `../user-flows/payment-failure.md`

### Product Foundations

- `01-product-foundations/product-vision.md`
- `01-product-foundations/ux-vision.md`
- `01-product-foundations/user-personas.md`
- `01-product-foundations/user-roles-and-permissions.md`
- `01-product-foundations/platform-strategy.md`
- `01-product-foundations/localization-strategy.md`

### Information Architecture

- `02-information-architecture/application-architecture.md`
- `02-information-architecture/navigation-model.md`
- `02-information-architecture/screen-inventory.md`
- `02-information-architecture/route-structure.md`
- `02-information-architecture/content-architecture.md`

### Security and Trust

- `11-security-and-trust/authentication-and-authorization.md`
- `11-security-and-trust/guest-access.md`
- `11-security-and-trust/privacy-by-design.md`
- `11-security-and-trust/consent-and-transparency.md`

## 27. Maintenance

This document must be reviewed whenever:

- Account registration requirements change.
- Authentication architecture changes.
- Profile information requirements change.
- Guest-to-account association capabilities evolve.
- Donation history or receipt functionality changes.
- Recurring contribution management changes.
- Notification or localization capabilities change.
- Account deactivation or deletion policies are introduced.
- New web or native mobile account capabilities are introduced.
- Security or privacy requirements change.

All significant changes must follow the established design governance and versioning procedures.

---

## Final Statement

A JoyFund account should strengthen the donor relationship by making contribution history, receipts, recurring commitments, and personal preferences easier to manage.

It must never become a barrier to participation.

Donors must remain free to discover campaigns and contribute without registering, while those who voluntarily create accounts should receive a secure, transparent, and useful personal experience.

The account management experience must preserve donor autonomy, protect personal and financial information, and maintain consistency across JoyFund's web and native mobile applications.
