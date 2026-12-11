# Authentication Patterns

## 1. Purpose

This document defines reusable authentication and access patterns for the JoyFund Web and native mobile applications.

It describes how users enter protected areas, authenticate their identity, recover access, manage sessions, and transition between public and authenticated experiences.

Authentication must provide appropriate security without introducing unnecessary barriers to public campaign discovery or donation.

## 2. Core Principles

All authentication experiences must follow these principles:

- **Minimal friction:** request authentication only when a feature requires it.
- **Clear purpose:** explain why authentication is required.
- **Privacy:** collect and expose only necessary personal information.
- **Security by default:** protect credentials, verification codes, and sessions.
- **Consistent experience:** maintain predictable behavior across Web and mobile.
- **Role awareness:** distinguish identity verification from workspace access.
- **Recoverability:** provide safe paths for interrupted or unsuccessful authentication.
- **Localization:** support French and English throughout the authentication journey.

Authentication verifies identity. Authorization determines what an authenticated user is allowed to access. These responsibilities must remain distinct.

## 3. Public Access Without Authentication

JoyFund must not require an account for basic public access.

Visitors must be able to:

- Open the public website.
- Browse and search campaigns.
- View public campaign details.
- Access campaigns through direct URLs and QR codes.
- Initiate and complete an eligible donation.
- Access the donation confirmation and receipt without creating an account.

Do not interrupt these experiences with mandatory registration, login, or onboarding.

If a visitor attempts to access a protected feature, explain the authentication requirement at the point where it becomes relevant.

## 4. Authentication Entry Points

Authentication should be initiated through an explicit user action or a legitimate protected-resource requirement.

Typical entry points include:

- Selecting Sign In.
- Choosing to create an account.
- Opening a protected donor feature.
- Accessing the Frontline workspace.
- Following a protected administrative destination.
- Continuing an existing authenticated session.

### Context Preservation

When authentication interrupts access to a protected destination:

- Preserve the intended destination where safe.
- Explain why authentication is required.
- Return the user to the intended destination after successful authentication, if access is authorized.
- Avoid redirecting users to unrelated dashboards.
- Revalidate authorization before displaying protected content.

Do not preserve sensitive form data or confidential information in insecure navigation parameters.

## 5. Sign-In Pattern

### Purpose

Allow existing users to authenticate and enter their authorized workspace.

### Structure

A typical sign-in experience contains:

1. JoyFund identity and a clear page title.
2. Relevant identifier field, such as email or telephone number.
3. Password or supported authentication method.
4. Primary sign-in action.
5. Password recovery access, where applicable.
6. Account creation access, where registration is available.
7. Concise supporting information when necessary.

### Behavior

- Identify the accepted sign-in identifier clearly.
- Support appropriate input and autofill behavior.
- Keep passwords masked by default.
- Provide a visibility control without losing input or focus.
- Prevent duplicate submissions while authentication is processing.
- Preserve recoverable input after non-security-related failures.
- Communicate authentication errors without exposing sensitive account information.

Do not reveal whether an account exists through overly specific error messages.

### Platform Adaptation

On Web, use a dedicated authentication page or a clearly focused authentication layout.

On mobile, use a native screen with appropriate keyboard behavior, safe areas, and platform input assistance.

## 6. Account Registration Pattern

### Purpose

Allow eligible users to create a JoyFund account.

Registration should collect only the information necessary to establish the account and support its intended use.

### Structure

A typical registration experience may include:

1. Account creation introduction.
2. Required identity and contact information.
3. Credential setup or supported authentication method.
4. Required terms and privacy acknowledgements.
5. Verification, when required.
6. Completion feedback.

### Behavior

- Clearly distinguish required and optional fields.
- Explain why sensitive information is requested.
- Avoid collecting information unrelated to the account's purpose.
- Validate input and provide localized feedback.
- Preserve recoverable information during the registration process.
- Do not treat successful registration as proof of eligibility for every workspace.

Account creation must remain optional after a public donation.

## 7. OTP Verification Pattern

### Purpose

Verify control of an eligible contact channel using a one-time password.

OTP may be used for supported account verification, access recovery, or secure management of recurring donations without an account.

### Structure

The verification experience should communicate:

- Why verification is required.
- Where the code was sent, using a safely masked destination.
- The expected code format.
- The verification input.
- The verification action.
- The option to request another code when permitted.
- Any relevant expiration or retry guidance.

### Behavior

- Accept codes using an appropriate numeric input when applicable.
- Support system autofill where available.
- Provide clear invalid, expired, and successfully verified states.
- Prevent unlimited resend or verification attempts.
- Communicate resend availability accurately.
- Avoid exposing the complete destination address or telephone number unnecessarily.
- Never treat a code as reusable authentication evidence beyond its intended purpose.

### Failed Verification

If verification fails:

- Explain whether the code is invalid or expired when safe to do so.
- Allow correction or a new code request according to system rules.
- Preserve the surrounding workflow where possible.
- Avoid revealing account existence or protected information.

The server must validate OTP generation, expiration, attempt limits, and successful verification.

## 8. Password Recovery Pattern

### Purpose

Help users regain access when they cannot authenticate with their existing password.

### Structure

A typical recovery journey includes:

1. Recovery entry point.
2. Account identifier input.
3. Recovery instruction or verification delivery.
4. Identity verification.
5. New password setup.
6. Completion confirmation.

### Behavior

- Explain the recovery process before users begin.
- Use the approved verification channel.
- Avoid confirming whether an account exists through public responses.
- Keep recovery tokens and codes confidential.
- Provide clear expiration and retry guidance.
- Do not expose existing passwords.
- Confirm completion without revealing sensitive account details.

After a successful reset, apply the appropriate session security policy, including invalidating existing sessions when required.

## 9. Password Creation and Update

Password creation and update interfaces must support secure credential management.

### New Password

- Clearly communicate the applicable password requirements.
- Allow users to reveal or hide the password.
- Provide appropriate confirmation where required.
- Prevent accidental loss of entered values during ordinary validation.
- Avoid copying or displaying credentials in confirmation messages.

### Password Update

When changing an existing password, request the verification required by the applicable security policy.

Distinguish password update from password recovery. They are separate workflows with different starting conditions.

Password validation, hashing, storage, and security enforcement remain backend responsibilities.

## 10. Authenticated Workspace Entry

Successful authentication does not automatically authorize access to every JoyFund workspace.

After identity verification:

1. Retrieve the user's authorized workspace context.
2. Determine the available destinations.
3. Enter the appropriate workspace or request a selection when multiple authorized workspaces exist.
4. Validate access again before loading protected resources.

### Donor Access

Authenticated donors may access their own eligible account features, such as donation history, receipts, profile information, and recurring donation management.

### Frontline Access

Frontline access requires authentication and an authorized operational role.

Access to beneficiaries, documents, assignments, and case activities must follow the applicable RBAC and ABAC policies.

### Administrative Access

Administrative workspaces require explicit authorization for the relevant administrative capabilities.

Do not assume that an authenticated user is an administrator or that every administrator has identical permissions.

## 11. Authentication Without an Account

Some JoyFund workflows must support secure access without requiring account creation.

A key example is recurring donation management for donors who completed their donation as guests.

### Pattern

1. The donor opens the recurring donation management entry point.
2. The application requests the required identifying information.
3. The donor verifies control through the approved OTP or secure temporary-link mechanism.
4. The server validates the verification and the donor's right to access the relevant commitment.
5. The application presents only the authorized recurring donation information.
6. The donor can perform eligible management actions.

### Security Requirements

- Verification must be bound to the intended resource and purpose.
- Temporary links must be protected against unauthorized reuse.
- OTP and temporary-link mechanisms must have appropriate expiration and attempt limits.
- Do not expose recurring donation details before verification.
- Revalidate authorization for every consequential action.

This pattern provides controlled access to a specific resource. It must not silently create an account or grant general access to a donor workspace.

## 12. Session Management

The application must maintain authenticated sessions securely and predictably.

### Session Continuity

- Preserve valid sessions according to the security policy.
- Communicate expiration when it affects the user's work.
- Avoid unnecessary repeated authentication.
- Revalidate access to protected resources.
- Handle revoked or expired sessions consistently.

### Session Expiration

When a session expires:

- Explain that authentication is required again.
- Preserve safe, recoverable work where possible.
- Do not expose protected content while reauthentication is pending.
- Return users to their intended destination after successful reauthentication, when appropriate.

### Logout

Provide an accessible logout action.

After logout:

- End the authenticated session through the appropriate server mechanism.
- Clear sensitive client-side state.
- Remove access to protected screens.
- Return the user to an appropriate public or unauthenticated state.
- Avoid leaving confidential information visible through navigation history or cached views.

The application must not rely solely on hiding authenticated content in the interface to protect session data.

## 13. Authentication States and Feedback

Authentication experiences must account for the following states:

| State                  | Expected behavior                                                       |
| ---------------------- | ----------------------------------------------------------------------- |
| Idle                   | Display the appropriate authentication interface.                       |
| Submitting             | Prevent duplicate submission and communicate progress.                  |
| Verification required  | Explain the next verification action.                                   |
| Authenticated          | Continue to the authorized destination.                                 |
| Invalid credentials    | Present a safe and understandable error.                                |
| Invalid or expired OTP | Allow correction or an eligible resend.                                 |
| Rate limited           | Explain when another attempt may be available, where appropriate.       |
| Network failure        | Preserve recoverable input and provide retry guidance.                  |
| Session expired        | Request reauthentication without exposing protected data.               |
| Access denied          | Explain that the requested resource is unavailable to the current user. |

Do not confuse authentication failure with authorization failure.

## 14. Security and Privacy Requirements

All authentication patterns must follow these requirements:

- Never store passwords or OTP values in plaintext.
- Never expose authentication tokens in visible URLs or logs.
- Use secure transport for authentication requests.
- Apply server-side validation and authorization.
- Enforce appropriate rate limits and abuse protections.
- Use secure session and token handling.
- Avoid account enumeration through public responses.
- Protect recovery and verification mechanisms against replay and unauthorized reuse.
- Clear sensitive authentication data when no longer needed.
- Avoid exposing sensitive details in notifications or error messages.

Client-side validation improves usability but does not replace server-side security enforcement.

## 15. Localization and Accessibility

Authentication must be fully usable in French and English.

- Localize labels, instructions, validation messages, and security feedback.
- Use accessible field labels and input semantics.
- Provide visible focus states on Web.
- Support VoiceOver and TalkBack on mobile.
- Respect password managers and appropriate autofill behavior.
- Ensure verification inputs work with assistive technologies.
- Avoid relying on color alone to communicate errors.
- Allow translated content to wrap naturally.
- Preserve keyboard and focus behavior during errors and state changes.

Security messages must remain understandable without revealing information that could compromise account privacy.

## 16. Platform Adaptation

### Web

- Use clear authentication routes and predictable redirects.
- Support browser password managers and appropriate autofill.
- Preserve the intended destination safely.
- Ensure authentication forms work with keyboard navigation.
- Avoid exposing tokens or sensitive data through URLs.

### Native Mobile

- Use native navigation and input conventions.
- Support secure platform autofill where appropriate.
- Respect safe areas and keyboard behavior.
- Handle interrupted verification and application backgrounding.
- Clear sensitive temporary state when necessary.
- Use secure platform storage for session credentials according to the implementation's security architecture.

The underlying authentication rules must remain consistent across platforms.

## 17. Reuse and Selection Guidance

| Situation                                  | Pattern                         |
| ------------------------------------------ | ------------------------------- |
| Existing user entering an account          | Sign-in                         |
| Eligible visitor creating an account       | Registration                    |
| User verifying contact ownership           | OTP verification                |
| User unable to access an existing password | Password recovery               |
| Authenticated user changing credentials    | Password update                 |
| User entering a protected workspace        | Authorized workspace entry      |
| Guest managing a recurring donation        | Accountless secure verification |
| User ending authenticated access           | Logout and session termination  |
| User returning after session expiration    | Reauthentication                |

Choose the smallest appropriate authentication experience. Do not introduce additional authentication steps when the current operation does not require them.

## 18. Boundaries

This document defines reusable authentication and access experience patterns.

It does not define:

- Backend authentication architecture.
- Password hashing or credential storage implementation.
- Token formats or session infrastructure.
- Exact password policies or OTP expiration values.
- Authorization policy definitions or permission matrices.
- Identity-provider selection.
- Individual screen specifications.
- Payment-provider authentication behavior.

Security implementation and authorization rules must be defined and enforced by the appropriate backend and security specifications.

## 19. Static Prototype Authentication Boundaries

The JoyFund static prototype may demonstrate authentication navigation and workspace states, but it does not authenticate identities or authorize access to real platform data.

- A local account profile may be saved in the current browser to demonstrate registration and organizer setup. Passwords and recovery values must never be stored.
- A prototype sign-in may create a temporary local session for a previously registered local profile. The interface must disclose that credentials are not verified by a server.
- The System Administrator preview entry must be explicit and visibly identified as a prototype-only role preview. It must not be presented as an administrative credential or a production access method.
- Google sign-in may show an explanatory prototype state only. It must not imply that OAuth is connected.
- Password recovery may demonstrate the requested steps, but must not claim that an email was sent or that a real password was changed.
- Local session flags and frontend route guards exist only to demonstrate navigation. They are user-editable and must never be treated as authentication or authorization controls.
- Prototype account and campaign data remain in the current browser and are not sent to JoyFund.

Any production implementation must replace these demonstrations with server-backed identity verification, authorization, secure session management, recovery delivery, and audit behavior. Public campaign access and guest donation must remain independent of mandatory registration.
