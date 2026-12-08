# Route Structure

**Document ID:** JF-IA-005  
**Repository Path:** `02-information-architecture/route-structure.md`  
**Status:** Proposed  
**Version:** 1.0.0  
**Last Updated:** December 2026  
**Scope:** Web Application, Native Mobile Application

---

## 1. Purpose

This document defines the route architecture and URL conventions for JoyFund across its web and native mobile applications.

It establishes how product destinations are represented, accessed, protected, and connected through internal navigation, direct URLs, and cross-platform deep links.

The route structure translates the approved information architecture into a consistent addressing model that can guide frontend implementation.

Its objectives are to:

- Define a predictable URL hierarchy.
- Establish route naming and path conventions.
- Separate public, guest, and authenticated destinations.
- Organize routes by product area and user role.
- Define dynamic route parameters.
- Establish authentication and authorization boundaries.
- Support direct campaign access and sharing.
- Define deep linking and fallback behavior.
- Standardize navigation redirects and invalid route handling.
- Preserve consistency across French and English interfaces.

This document defines the intended route architecture. It does not prescribe backend API endpoints or replace the frontend routing configuration.

## 2. Route Architecture Principles

### 2.1 Readable and Predictable URLs

Routes should communicate their destination through clear, meaningful, and consistent path segments.

A user should be able to understand the general purpose of a URL without needing to inspect its implementation.

### 2.2 Public Access by Default Where Appropriate

Public campaign pages and guest donation workflows must remain accessible without authentication.

Protected routes must explicitly require the appropriate authenticated context.

### 2.3 Separation of Product Areas

Public, donor, frontline, institutional administration, and platform administration routes must have clear structural boundaries.

This separation improves maintainability and supports role-aware navigation.

### 2.4 Consistent Naming

Route segments must use consistent naming conventions across the application.

The same product concept should not be represented by unrelated path names in different parts of the application.

### 2.5 Stable Resource Identification

Dynamic routes must use stable resource identifiers rather than display labels or mutable user-generated content.

### 2.6 Security Through Backend Authorization

Frontend route protection improves the user experience but does not establish security by itself.

Every protected resource and operation must be authorized by the backend.

### 2.7 Platform-Aware Routing

The web application uses browser URLs and web routing conventions.

The native mobile application uses native navigation and deep linking conventions while maintaining compatible public destination identifiers.

### 2.8 Maintainability

Routes should remain simple, discoverable, and aligned with the product sitemap.

Unnecessary route nesting, duplicate destinations, and speculative route structures must be avoided.

## 3. Route Naming Conventions

### 3.1 General Rules

The following conventions apply to web routes:

- Use lowercase path segments.
- Separate words using hyphens.
- Use nouns for resource destinations.
- Use consistent terminology across related routes.
- Use plural nouns for resource collections where appropriate.
- Use stable identifiers for individual records.
- Avoid exposing internal implementation details.
- Avoid including sensitive personal information in URLs.
- Keep query parameters limited to contextual or navigational information.

Examples:

```text
/campaigns
/campaigns/abc123
/donations
/donations/txn123
/recurring-contributions
/recurring-contributions/sub123
```

### 3.2 Route Segment Naming

Route segments should describe the product domain rather than the frontend component or backend model.

Preferred:

```text
/recurring-contributions
```

Avoid:

```text
/recurring-donation-component
/api/recurring-donation-model
```

### 3.3 Resource Identifiers

Dynamic resource identifiers must:

- Be stable.
- Be unique within their relevant domain.
- Be validated by the application.
- Be checked against the authenticated user's permissions when protected.
- Avoid revealing sensitive information.

The actual identifier format must follow the existing backend and frontend implementation.

### 3.4 Trailing Slash Policy

The web application must adopt one consistent trailing slash policy.

The preferred convention is to use routes without trailing slashes, unless the existing application framework or deployment architecture establishes a different standard.

Canonical redirects should prevent duplicate URLs from representing the same destination unnecessarily.

## 4. Web Route Architecture

The proposed web route structure is organized into six primary areas:

1. Public.
2. Donation.
3. Donor.
4. Frontline.
5. Institutional administration.
6. Platform administration.

Authentication and shared system routes support these areas.

The following structure is the target route proposal, not a declaration that all routes currently exist.

## 5. Public Routes

Public routes must be accessible without authentication.

| Route                     | Purpose                                           | Access |
| ------------------------- | ------------------------------------------------- | ------ |
| `/`                       | Public home                                       | Public |
| `/campaigns`              | Campaign discovery                                | Public |
| `/campaigns/[campaignId]` | Campaign details                                  | Public |
| `/about`                  | About JoyFund, if approved                        | Public |
| `/help`                   | Public help information, if approved              | Public |
| `/contact`                | Public contact information, if approved           | Public |
| `/privacy`                | Privacy information, subject to approved content  | Public |
| `/terms`                  | Terms and conditions, subject to approved content | Public |

### 5.1 Campaign Routes

The campaign route is one of the most important public entry points.

Proposed structure:

```text
/campaigns
/campaigns/[campaignId]
```

Examples:

```text
/campaigns
/campaigns/65f2a91
```

Campaign detail URLs must:

- Be shareable.
- Work without authentication.
- Resolve directly to the intended campaign.
- Support entry through QR codes.
- Remain independent of donor account status.
- Provide a clear donation action.

Campaign identifiers must be based on stable backend identifiers.

Human-readable campaign slugs may be introduced later if required, but they must not compromise identifier stability or create ambiguous resource resolution.

### 5.2 Unavailable Campaigns

A campaign that cannot be found, has been removed, or is unavailable must resolve to an appropriate state.

The application must distinguish between:

- Invalid campaign identifier.
- Nonexistent campaign.
- Unavailable or unpublished campaign.
- Temporarily inaccessible campaign.

Public errors must not disclose internal administrative or beneficiary information.

## 6. Donation Routes

Donation routes must remain publicly accessible.

The donation journey must not require authentication or registration.

Proposed structure:

```text
/donate/[campaignId]
```

The donation workflow may use nested routes or a shared route with internally managed steps.

The preferred initial model is to keep the workflow under one donation context.

Proposed logical stages:

```text
/donate/[campaignId]
    Contribution Selection

/donate/[campaignId]/details
    Donor Information

/donate/[campaignId]/payment
    Payment

/donate/[campaignId]/confirmation
    Confirmation
```

The exact implementation may use nested routes, client-side state, or another framework-supported approach.

The chosen implementation must preserve the four principal donation stages:

1. Contribution selection.
2. Donor information.
3. Payment.
4. Confirmation.

Payment processing, pending, failure, and recovery states may be represented through dedicated subroutes or contextual screen states.

They must not become unnecessary additional mandatory stages.

### 6.1 Payment Routes

Possible logical routes include:

| Route                                  | Purpose                                          |
| -------------------------------------- | ------------------------------------------------ |
| `/donate/[campaignId]/payment`         | Payment initiation and available payment methods |
| `/donate/[campaignId]/payment/pending` | Unconfirmed payment state                        |
| `/donate/[campaignId]/payment/failed`  | Confirmed payment failure                        |
| `/donate/[campaignId]/confirmation`    | Successful donation confirmation                 |

A separate uncertain-outcome state must be supported where the provider response does not establish whether a transaction succeeded.

The application must not treat a browser redirect alone as authoritative proof of payment.

Transaction status must be verified against trusted backend and payment-provider information.

### 6.2 Donation Confirmation Access

Confirmation routes must not expose sensitive transaction information to unauthorized users.

The application must use an appropriate verification mechanism when retrieving a donation confirmation through a URL.

Payment references, verification tokens, and sensitive donor information must not be exposed in ordinary public query parameters.

Receipt access must follow the same privacy and verification requirements.

## 7. Authentication Routes

Authentication routes are available independently of donor registration requirements.

Proposed structure:

```text
/auth/sign-in
/auth/register
/auth/forgot-password
/auth/reset-password
/auth/verify
```

| Route                   | Purpose                                   | Access                                  |
| ----------------------- | ----------------------------------------- | --------------------------------------- |
| `/auth/sign-in`         | Authenticate an existing account          | Public                                  |
| `/auth/register`        | Create an account where supported         | Public                                  |
| `/auth/forgot-password` | Initiate password recovery                | Public                                  |
| `/auth/reset-password`  | Complete password recovery                | Public, with valid recovery context     |
| `/auth/verify`          | Complete an approved verification process | Public, with valid verification context |

Authentication routes must not be mandatory entry points for public campaign access or guest donations.

### 7.1 Authentication Redirects

When an unauthenticated user attempts to access a protected destination, the application may redirect them to the sign-in route.

Where appropriate, the intended destination may be preserved through a safe internal redirect parameter.

Example:

```text
/auth/sign-in?next=/donor/donations
```

Redirect parameters must:

- Accept only valid internal destinations.
- Reject arbitrary external URLs.
- Avoid redirect loops.
- Preserve only necessary non-sensitive context.
- Be validated before navigation.

Authentication redirects must not expose protected content before successful authorization.

## 8. Donor Routes

Donor routes require authentication and the appropriate donor permissions.

Proposed structure:

```text
/donor
│
├── /donations
│   └── /[donationId]
│
├── /recurring-contributions
│   └── /[contributionId]
│       ├── /edit
│       └── /cancel
│
└── /account
    ├── /profile
    ├── /language
    ├── /notifications
    └── /security
```

Detailed route register:

| Route                                                    | Purpose                               | Access              |
| -------------------------------------------------------- | ------------------------------------- | ------------------- |
| `/donor`                                                 | Donor overview                        | Authenticated donor |
| `/donor/donations`                                       | Donation history                      | Authenticated donor |
| `/donor/donations/[donationId]`                          | Donation details                      | Authorized donor    |
| `/donor/recurring-contributions`                         | Recurring contribution overview       | Authenticated donor |
| `/donor/recurring-contributions/[contributionId]`        | Recurring contribution details        | Authorized donor    |
| `/donor/recurring-contributions/[contributionId]/edit`   | Modify a recurring contribution       | Authorized donor    |
| `/donor/recurring-contributions/[contributionId]/cancel` | Cancel future recurring contributions | Authorized donor    |
| `/donor/account`                                         | Account overview, if required         | Authenticated donor |
| `/donor/account/profile`                                 | Profile management                    | Authenticated donor |
| `/donor/account/language`                                | Language preference                   | Authenticated donor |
| `/donor/account/notifications`                           | Notification preferences              | Authenticated donor |
| `/donor/account/security`                                | Security settings                     | Authenticated donor |

### 8.1 Donor Route Protection

Donor routes must verify:

- An active authenticated session.
- An appropriate donor authorization context.
- Ownership or other explicitly authorized access to the requested resource.

A valid donation identifier must not grant access to another donor's donation details.

The backend must enforce resource-level authorization independently of frontend route protection.

### 8.2 Recurring Contribution Modification

Modification and cancellation routes must respect the financial state of the contribution.

The application must:

- Verify that the contribution is eligible for modification.
- Communicate the current terms.
- Clearly display the consequences of changes.
- Confirm cancellation before executing the operation.
- Reflect the resulting state returned by the backend.

Cancellation applies to future scheduled contributions according to the confirmed product behavior.

It must not be interpreted as an automatic refund of previously executed transactions.

## 9. Frontline Routes

Frontline routes are protected and require an authenticated user with the appropriate operational permissions.

Proposed structure:

```text
/frontline
│
├── /assigned-work
│   └── /[recordId]
│
├── /beneficiaries
│   └── /[beneficiaryId]
│
└── /account
    ├── /profile
    └── /security
```

| Route                                      | Purpose                            | Access                       |
| ------------------------------------------ | ---------------------------------- | ---------------------------- |
| `/frontline`                               | Frontline overview                 | Authorized frontline user    |
| `/frontline/assigned-work`                 | Assigned operational records       | Authorized Social Worker     |
| `/frontline/assigned-work/[recordId]`      | Operational record details         | Authorized Social Worker     |
| `/frontline/beneficiaries/[beneficiaryId]` | Authorized beneficiary information | Explicitly authorized user   |
| `/frontline/account/profile`               | Profile information                | Authenticated frontline user |
| `/frontline/account/security`              | Security settings                  | Authenticated frontline user |

The proposed beneficiary route is a protected operational destination, not a public beneficiary profile.

Its exact availability and path must be validated against the backend's actual data model and workflow structure.

### 9.1 Frontline Route Restrictions

Every frontline route must enforce the relevant access context, including:

- User identity.
- Assigned responsibilities.
- Institutional membership.
- Record ownership or assignment.
- Relevant action permissions.
- Data sensitivity.

The application must not assume that every Social Worker can access every beneficiary or operational record.

## 10. Receptionist Routes

The Receptionist role requires a dedicated logical route namespace.

Proposed structure:

```text
/reception
│
├── /operations
│   └── /[recordId]
│
└── /account
    ├── /profile
    └── /security
```

| Route                              | Purpose                                     | Access                     |
| ---------------------------------- | ------------------------------------------- | -------------------------- |
| `/reception`                       | Receptionist overview                       | Authorized Receptionist    |
| `/reception/operations`            | Authorized operational tasks                | Authorized Receptionist    |
| `/reception/operations/[recordId]` | Details of an authorized operational record | Authorized Receptionist    |
| `/reception/account/profile`       | Profile information                         | Authenticated Receptionist |
| `/reception/account/security`      | Security settings                           | Authenticated Receptionist |

These routes are proposed pending validation of the actual receptionist responsibilities and backend permissions.

The namespace must not imply access to Social Worker or Hospital Administrator functionality.

## 11. Hospital Administrator Routes

Institutional administration uses a separate namespace.

Proposed structure:

```text
/institution
│
├── /overview
│
├── /operations
│
├── /records
│   └── /[recordId]
│
└── /account
    ├── /profile
    └── /security
```

| Route                             | Purpose                             | Access                               |
| --------------------------------- | ----------------------------------- | ------------------------------------ |
| `/institution/overview`           | Institutional overview              | Authorized Hospital Administrator    |
| `/institution/operations`         | Authorized institutional operations | Authorized Hospital Administrator    |
| `/institution/records`            | Authorized institutional records    | Authorized Hospital Administrator    |
| `/institution/records/[recordId]` | Institutional record details        | Authorized Hospital Administrator    |
| `/institution/account/profile`    | Administrator profile               | Authenticated Hospital Administrator |
| `/institution/account/security`   | Security settings                   | Authenticated Hospital Administrator |

The final route structure must be validated against actual institutional workflows.

Institutional access must be restricted to the relevant institution and authorized records.

## 12. Platform Administrator Routes

Platform administration is primarily web-based.

Proposed structure:

```text
/system
│
├── /overview
│
├── /management
│
├── /records
│
├── /configuration
│
├── /audit
│
└── /account
    ├── /profile
    └── /security
```

| Route                      | Purpose                                | Access                                     |
| -------------------------- | -------------------------------------- | ------------------------------------------ |
| `/system/overview`         | Platform administration overview       | Authorized System Administrator            |
| `/system/management`       | Approved platform management functions | Authorized System Administrator            |
| `/system/records`          | Authorized administrative records      | Authorized System Administrator            |
| `/system/configuration`    | Platform configuration, if supported   | Explicitly authorized System Administrator |
| `/system/audit`            | Audit and oversight, if supported      | Explicitly authorized System Administrator |
| `/system/account/profile`  | Administrator profile                  | Authenticated System Administrator         |
| `/system/account/security` | Security settings                      | Authenticated System Administrator         |

The exact route list must follow validated system administration capabilities.

The `/system` namespace does not grant unrestricted access to sensitive beneficiary or institutional data.

Privileged routes must use explicit permission checks and appropriate audit controls.

## 13. Shared Route Behavior

### 13.1 Unknown Routes

Unknown routes must resolve to a controlled not-found experience.

The application must not expose internal implementation details, stack traces, database identifiers beyond the intended public resource identifier, or sensitive data.

### 13.2 Unauthorized Routes

A user who lacks permission to access a route must receive an appropriate access-denied experience or safe redirect.

The application must not reveal whether a protected record exists when such information is not authorized for the user.

### 13.3 Expired Sessions

When an authenticated session expires:

- Protected routes must become inaccessible.
- Public routes must remain available.
- The user must receive a clear authentication message where appropriate.
- A safe internal return destination may be preserved.
- Sensitive cached content must not remain accessible.

### 13.4 Logout

Logout must terminate the authenticated context and return the user to an appropriate public destination.

Previously accessible protected routes must not remain usable simply through browser history or cached frontend state.

### 13.5 Canonical Routes

The application should avoid multiple URLs representing the same resource without a functional reason.

Where aliases are required, canonical navigation or redirects should be defined.

## 14. Query Parameter Conventions

Query parameters should be used for temporary navigation context rather than permanent resource identity.

Appropriate examples include:

```text
/campaigns?status=active
/campaigns?page=2
/donor/donations?status=completed
/auth/sign-in?next=/donor/donations
```

Common use cases include:

- Pagination.
- Sorting.
- Filtering.
- Search queries.
- Safe internal redirects.
- Non-sensitive interface context.

Query parameters must not be used to expose:

- Passwords.
- Payment credentials.
- Authentication tokens.
- Sensitive beneficiary information.
- Private donor information.
- Unprotected access credentials.

Financial references and verification mechanisms must follow approved security requirements.

### 14.1 Query Parameter Standards

Parameter names should remain consistent throughout the application.

Examples:

| Parameter | Purpose                     |
| --------- | --------------------------- |
| `page`    | Pagination                  |
| `limit`   | Page size, where supported  |
| `sort`    | Sorting                     |
| `status`  | Non-sensitive filtering     |
| `search`  | Search query                |
| `next`    | Validated internal redirect |

The actual parameters supported by each route must be defined by its implementation contract.

## 15. Dynamic Route Parameters

Dynamic routes identify individual product resources.

Examples:

```text
/campaigns/[campaignId]
/donor/donations/[donationId]
/donor/recurring-contributions/[contributionId]
/frontline/assigned-work/[recordId]
```

Dynamic parameters must:

- Be validated before use.
- Follow the identifier format established by the backend.
- Resolve to the correct resource type.
- Be checked against the user's permissions.
- Avoid exposing sensitive information.
- Produce appropriate not-found or access-denied states.

A frontend route parameter is never proof of ownership or authorization.

## 16. Localization and Route Language Strategy

JoyFund supports French and English from launch.

The initial web route strategy should keep language selection independent from the resource path unless a formal localization architecture requires locale-prefixed URLs.

For example:

```text
/campaigns
/campaigns/abc123
/donor/donations
```

The active language may be determined by:

1. Explicit user selection.
2. Saved user preference.
3. Browser or device language.
4. French as the initial default.

The route architecture must not force users to navigate to unrelated destinations when changing language.

### 16.1 Locale-Prefixed Routes

If the existing Next.js internationalization implementation or SEO strategy requires locale-prefixed routes, the application may adopt:

```text
/fr/campaigns
/en/campaigns
/fr/campaigns/abc123
/en/campaigns/abc123
```

This is an alternative routing strategy, not a requirement to introduce locale prefixes independently of the existing implementation.

The final decision must be consistent with the actual i18n library, middleware configuration, canonical URL strategy, and deployment architecture.

### 16.2 Localized Content and Identifiers

Resource identifiers must remain stable across languages.

Changing the interface language must not change the identity of a campaign, donation, or operational record.

Translated content must follow the localization and fallback rules defined in `localization-strategy.md`.

## 17. Native Mobile Deep Link Structure

The native mobile application must support deep linking for approved public and authenticated destinations.

The deep-link structure should be compatible with the web application's canonical resource model.

Proposed logical patterns:

```text
https://[approved-domain]/campaigns/[campaignId]
https://[approved-domain]/donate/[campaignId]
```

These are logical URL patterns. The production domain and native application association must be confirmed before implementation.

Where universal links or Android app links are configured, supported links should open the corresponding mobile destination when the application is installed and eligible to handle the route.

### 17.1 Public Deep Links

Public campaign deep links must:

- Open the corresponding campaign.
- Work without authentication.
- Preserve the campaign identifier.
- Support guest donation entry.
- Fall back to the web campaign page if the mobile application cannot handle the link.

### 17.2 Protected Deep Links

Protected deep links may point to donor or frontline destinations.

However:

- Authentication must be verified.
- Required role permissions must be evaluated.
- Expired sessions must be handled safely.
- Unauthorized users must not receive protected information.
- Sensitive identifiers must not be treated as access credentials.

### 17.3 Deep Link Recovery

When a deep link cannot be resolved, the application must provide an appropriate fallback.

Examples include:

- Campaign unavailable.
- Destination unsupported by the current application version.
- Authentication required.
- Access denied.
- Invalid link.
- Temporary service unavailability.

The fallback should preserve the user's original intent whenever possible.

## 18. Cross-Platform Route Consistency

Web and mobile routes do not need identical path hierarchies.

They must, however, share consistent product identifiers and destination meaning.

For example:

| Product destination            | Web                                               | Mobile                                 |
| ------------------------------ | ------------------------------------------------- | -------------------------------------- |
| Campaign details               | `/campaigns/[campaignId]`                         | Campaign detail navigation destination |
| Guest donation                 | `/donate/[campaignId]`                            | Guest donation navigation flow         |
| Donation history               | `/donor/donations`                                | Donor donation history screen          |
| Recurring contribution details | `/donor/recurring-contributions/[contributionId]` | Recurring contribution detail screen   |
| Frontline operational record   | `/frontline/assigned-work/[recordId]`             | Authorized operational detail screen   |

Mobile navigation identifiers and route mappings must remain stable enough to support deep links and navigation restoration.

The web route structure must not be copied mechanically into the native navigation stack.

## 19. Frontend Implementation Considerations

The route structure must be implemented in alignment with the actual frontend architecture.

The current JoyFund frontend uses Next.js App Router, so the proposed route namespaces should be mapped to the existing application directory structure rather than implemented as an independent routing system.

Potential implementation concepts include:

- Route groups for logical organization.
- Dynamic route segments for resource identifiers.
- Shared layouts for consistent product areas.
- Middleware or equivalent session-aware routing where appropriate.
- Server-side authorization checks for protected data.
- Client-side navigation for interactive transitions.
- Explicit not-found and error handling.

Route groups may organize code without changing the public URL.

For example, a logical public route group may contain campaign pages while keeping the URL `/campaigns`.

The final implementation must inspect the existing frontend route tree, authentication configuration, middleware, internationalization setup, and deployment behavior before introducing structural changes.

This document does not require a complete rewrite of the current routing implementation.

## 20. Route Security Requirements

The route architecture must follow these mandatory rules:

1. Public routes must not expose protected information.
2. Guest donation routes must not require account authentication.
3. Protected routes must verify the authenticated user context.
4. Backend authorization must be enforced independently of frontend routing.
5. Resource-level access must be checked for dynamic routes.
6. Role-based route visibility must not replace backend permission checks.
7. Redirect parameters must be validated against open-redirect attacks.
8. Authentication tokens and secrets must never be placed in ordinary URLs.
9. Sensitive beneficiary information must not be included in route paths or query parameters.
10. Deep links must not bypass authorization.
11. Logout and session expiration must invalidate protected access.
12. Payment confirmation must rely on trusted transaction state rather than URL parameters alone.

Payment-related routes must also follow the idempotency and transaction integrity requirements of the payment architecture.

## 21. Route Validation Register

The following items must be validated before the route structure is considered final.

| ID      | Validation item               | Expected outcome                                            |
| ------- | ----------------------------- | ----------------------------------------------------------- |
| RTE-001 | Existing Next.js route tree   | Confirm compatibility with proposed namespaces              |
| RTE-002 | Production domain             | Confirm canonical web domain                                |
| RTE-003 | Authentication implementation | Confirm actual session and redirect behavior                |
| RTE-004 | Authorization implementation  | Confirm backend-enforced role and resource access           |
| RTE-005 | Campaign identifiers          | Confirm stable identifier format                            |
| RTE-006 | Donation confirmation access  | Define secure confirmation retrieval                        |
| RTE-007 | Payment callback behavior     | Validate trusted payment status resolution                  |
| RTE-008 | Donor route permissions       | Confirm ownership and access rules                          |
| RTE-009 | Frontline route permissions   | Confirm operational assignment and institution boundaries   |
| RTE-010 | Receptionist routes           | Validate actual authorized capabilities                     |
| RTE-011 | Hospital Administrator routes | Validate institutional administration scope                 |
| RTE-012 | System Administrator routes   | Validate platform management scope                          |
| RTE-013 | Localization routing          | Confirm compatibility with the existing i18n implementation |
| RTE-014 | Mobile application links      | Confirm application identifiers and link associations       |
| RTE-015 | Guest recurring access        | Define secure verification and management routes            |
| RTE-016 | Canonical URL behavior        | Confirm redirects and trailing slash policy                 |

All validated route changes must be reflected in the screen inventory and sitemap where relevant.

## 22. Relationship With Other Documents

This document belongs to the Information Architecture domain.

It must be read alongside:

- `application-architecture.md`
- `navigation-model.md`
- `sitemap.md`
- `screen-inventory.md`
- `content-architecture.md`

It also depends on:

- `user-roles-and-permissions.md`
- `platform-strategy.md`
- `localization-strategy.md`
- `privacy-by-design.md`
- `authentication-and-authorization.md`
- `guest-access.md`
- `payment-experience.md`

The route structure translates the information architecture into an addressing convention that can guide frontend implementation.

It does not replace backend authorization, API contracts, or detailed screen specifications.

## 23. Maintenance

This document must be reviewed whenever:

- A product area is introduced or removed.
- A route namespace changes.
- A protected resource changes its access requirements.
- The authentication architecture changes.
- A platform gains new deep-link capabilities.
- The internationalization architecture changes.
- A frontend routing framework or deployment configuration changes.
- A security review identifies route-related vulnerabilities.

Breaking route changes must include appropriate migration and redirect considerations.

All significant changes must follow the design system's governance and versioning procedures.

---

## Final Statement

The JoyFund route structure establishes a predictable and secure addressing model for the platform's public, donor, frontline, and administrative experiences.

It preserves public campaign access and guest donations while maintaining clear boundaries around authenticated and role-restricted destinations.

The web and native mobile applications must share consistent resource identity and destination meaning without being forced into identical navigation implementations.

The route architecture must remain aligned with the actual frontend, backend authorization model, payment workflows, and localization implementation.
