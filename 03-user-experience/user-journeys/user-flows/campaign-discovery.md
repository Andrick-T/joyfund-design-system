# Campaign Discovery — User Flow

**Document ID:** JF-UX-FLOW-001  
**Document Type:** User Flow Specification  
**Product:** JoyFund  
**Scope:** Web Application and Native Mobile Application  
**Status:** Proposed  
**Version:** 1.0.0  
**Last Updated:** December 2026

---

## 1. Purpose

This document defines the interaction flows through which users discover, search for, access, and explore fundraising campaigns on JoyFund.

It translates the public discovery experience into concrete navigation paths, user actions, system decisions, screen transitions, and recovery behaviors.

The specification covers:

- Entry into the campaign discovery experience.
- Navigation from the homepage to campaign listings.
- Direct campaign access through URLs, shared links, and QR codes.
- Campaign search and filtering, where supported.
- Campaign detail access and content presentation.
- Campaign availability and publication states.
- Transitions from campaign discovery to donation.
- Loading, empty, error, and recovery states.
- Differences between web and native mobile interactions.

This document defines the intended user-facing behavior. It does not assert that all described capabilities already exist in the current backend.

## 2. Scope and Boundaries

### 2.1 In Scope

Campaign discovery includes:

1. Entering JoyFund through a public entry point.
2. Navigating to the campaign listing.
3. Searching or filtering campaigns when the corresponding backend capabilities are available.
4. Selecting a campaign.
5. Accessing its public detail page.
6. Understanding its purpose, status, and available information.
7. Sharing the campaign or copying its public link.
8. Initiating a donation from an eligible campaign.
9. Recovering from unavailable content or connectivity problems.

### 2.2 Out of Scope

The following are specified in separate documents:

- The complete donor experience: `donor-journey.md`.
- Public access experience: `public-access.md`.
- Donation transaction steps: `guest-one-time-donation.md` and `guest-recurring-donation.md`.
- Detailed campaign content governance and structure: `content-architecture.md`.
- Visual design and component specifications.
- Backend campaign publication and moderation workflows.
- Administrative campaign creation and management.

## 3. Flow Principles

Campaign discovery must follow these principles:

**Public accessibility:** Users must be able to browse public campaigns without creating an account or signing in.

**Direct access:** A valid public campaign URL or QR code must lead directly to the relevant campaign whenever the campaign is publicly accessible.

**Clear campaign status:** The interface must communicate whether a campaign is active, closed, unavailable, or otherwise restricted.

**Information before action:** Users must have enough reliable information to understand a campaign before deciding to contribute.

**No invented information:** Campaign progress, financial targets, beneficiary information, dates, and organizational claims must only be displayed when supported by authoritative data.

**Transparent localization:** The interface must distinguish translated campaign content from content displayed in its original language.

**Recoverable navigation:** Temporary loading failures, network interruptions, and unavailable results must not unnecessarily interrupt the user's ability to continue.

**Platform-appropriate interaction:** Web and native mobile must implement the same essential discovery logic while respecting their respective navigation conventions.

## 4. Actors and Entry Conditions

### 4.1 Primary Actor

**Public Visitor**

A person accessing JoyFund without authentication.

The visitor may be:

- A first-time visitor.
- A returning visitor.
- A donor exploring campaigns before contributing.
- A person following a shared campaign link.
- A person accessing a campaign through a QR code.

### 4.2 Secondary Actors

- Authenticated donor.
- External sharing platform.
- Mobile operating system and deep-link handler.
- JoyFund campaign service.
- Localization and content delivery services.

### 4.3 Preconditions

- JoyFund public pages are accessible.
- The user has an internet connection, although temporary interruptions are possible.
- Campaign data is retrieved from an authoritative application service.
- Campaign visibility and availability are determined by the backend.
- The user's preferred interface language can be identified or selected.

No authentication is required to enter or browse public campaigns.

## 5. Discovery Entry Points

Users may enter campaign discovery through several possible entry points.

| Entry point             | Expected behavior                                                        |
| ----------------------- | ------------------------------------------------------------------------ |
| Homepage                | User selects a campaign or navigates to all campaigns                    |
| Featured campaign       | User opens the selected campaign directly                                |
| Campaign listing        | User browses available public campaigns                                  |
| Search                  | User searches for a campaign using supported search capabilities         |
| Category or filter      | User narrows campaign results when supported                             |
| Direct URL              | User opens the corresponding public campaign page                        |
| Shared link             | User follows a campaign link received from another person                |
| QR code                 | User scans a QR code and reaches the associated public campaign          |
| Native mobile deep link | User opens a campaign in the installed mobile application when supported |

These entry points must converge on a consistent campaign detail experience.

The availability of search, category navigation, and filtering depends on validation of the existing backend capabilities.

## 6. Primary User Flow

### 6.1 Flow Overview

The standard discovery flow is:

1. User opens JoyFund.
2. User enters the public discovery experience.
3. User browses featured campaigns or opens the campaign listing.
4. User optionally searches or filters campaigns.
5. User selects a campaign.
6. JoyFund retrieves the campaign details.
7. The system evaluates the campaign's publication and availability state.
8. The campaign detail page is displayed when public access is permitted.
9. The user reviews the campaign information.
10. The user may share the campaign, return to discovery, or initiate a donation.

### 6.2 Main Flow Diagram

```mermaid
flowchart TD
    A([User opens JoyFund]) --> B[Display public homepage]
    B --> C{How does the user proceed?}

    C -->|Featured campaign| D[Open selected campaign]
    C -->|Browse campaigns| E[Open campaign listing]
    C -->|Direct link or QR| F[Resolve campaign reference]
    C -->|Search| G[Open campaign search]

    E --> G
    G --> H[Submit search or select supported filters]
    H --> I{Results available?}

    I -->|Yes| J[Display campaign results]
    I -->|No| K[Display empty state]
    K --> G

    J --> L[Select campaign]
    D --> M[Retrieve campaign details]
    F --> M
    L --> M

    M --> N{Campaign publicly accessible?}

    N -->|Yes| O[Display campaign details]
    N -->|Closed| P[Display closed campaign state]
    N -->|Unpublished or suspended| Q[Display unavailable state]
    N -->|Not found| R[Display not found state]
    N -->|Temporary error| S[Display recoverable error]

    O --> T{User action}
    T -->|Donate| U[Start donation flow]
    T -->|Share| V[Share or copy campaign link]
    T -->|Browse more| E
    T -->|Back| B

    P --> W{Available alternative action?}
    W -->|Browse other campaigns| E
    W -->|Return| B

    Q --> E
    R --> E
    S --> X[Retry request]
    X --> M
```

## 7. Detailed Flow Specifications

### 7.1 Homepage Entry

**Starting point:** Public homepage.

**User action:** The user selects a featured campaign, opens the campaign listing, or uses another available discovery entry point.

**System behavior:**

- Load the public homepage.
- Retrieve the content required for campaign discovery.
- Display featured campaigns only when their public visibility and availability are confirmed.
- Provide a clear route to browse campaigns.
- Preserve the selected interface language.
- Avoid displaying unpublished or restricted campaigns.

**Possible outcomes:**

- Homepage successfully loaded.
- Homepage loaded with limited campaign content.
- No featured campaigns available.
- Temporary service or network failure.

The absence of featured campaigns must not prevent access to the general campaign listing when that listing is available.

### 7.2 Campaign Listing

**Starting point:** Campaign listing page.

**User action:** The visitor browses available campaigns.

**System behavior:**

- Retrieve campaigns eligible for public discovery.
- Display campaign information using a consistent content hierarchy.
- Distinguish active campaigns from other publicly accessible campaign states.
- Provide campaign detail navigation.
- Present search or filtering controls only when supported.

The listing should prioritize information that helps users identify and evaluate campaigns.

Potential information includes:

- Campaign title.
- Campaign image or representative media.
- Short description.
- Campaign purpose.
- Organization or responsible institution, when publicly available.
- Fundraising target and progress, when reliable.
- Campaign status.
- Relevant dates, when meaningful and available.

No sensitive beneficiary information may be exposed through public campaign listings.

### 7.3 Campaign Search

**Starting point:** Campaign listing or dedicated search interface.

**User action:**

1. User opens the search interface.
2. User enters a search query.
3. User submits the query.
4. JoyFund retrieves matching public campaigns.
5. Results are displayed.

**System behavior:**

- Accept the search input.
- Validate the input according to the supported search contract.
- Prevent unnecessary duplicate requests.
- Preserve the search query when navigating between results and campaign details where practical.
- Display results based on authoritative campaign data.
- Clearly communicate when no results match.

**Decision branches:**

| Condition             | Expected behavior                                   |
| --------------------- | --------------------------------------------------- |
| Query returns results | Display matching campaigns                          |
| No matching campaigns | Display a useful empty state                        |
| Query is empty        | Show the listing or the appropriate search guidance |
| Invalid query         | Explain the input problem                           |
| Search request fails  | Display a recoverable error                         |
| Network unavailable   | Preserve the query and offer retry                  |

Search relevance, supported searchable fields, pagination, and sorting must be validated before implementation.

### 7.4 Campaign Filtering

Filtering is conditional on available backend functionality.

Potential filters may include:

- Campaign category.
- Campaign status.
- Organization.
- Location, where appropriate and supported.

These are candidate capabilities, not confirmed product requirements.

When filtering is available:

1. User opens the filter controls.
2. User selects one or more supported filter values.
3. User applies the selection.
4. JoyFund retrieves the matching campaign results.
5. The interface communicates active filters.
6. The user may modify or clear the selection.

The application must not present filter controls that do not correspond to actual supported functionality.

If filtering produces no results, the interface should explain the outcome and provide a clear way to remove or modify the filters.

### 7.5 Campaign Selection

**Starting point:** Campaign listing or search results.

**User action:** User selects a campaign.

**System behavior:**

- Resolve the campaign identifier.
- Navigate to the campaign detail route.
- Retrieve the latest publicly available campaign information.
- Evaluate the campaign's visibility and publication state.
- Display the appropriate result.

The application must not assume that a campaign remains available simply because it appeared in previously loaded search results.

Campaign availability must be checked when the detail resource is requested.

### 7.6 Direct Campaign Access

Direct access is an important JoyFund discovery mechanism.

Users may arrive through:

- A manually entered URL.
- A shared link.
- A QR code.
- An external website.
- A messaging application.
- A native mobile deep link.

**Expected flow:**

1. User opens the campaign URL or scans the QR code.
2. The system resolves the campaign identifier.
3. The application retrieves the campaign.
4. The backend determines whether the campaign is publicly accessible.
5. The application displays the campaign detail page or an appropriate unavailable state.

The user must not be redirected to registration or authentication simply because they entered through a direct link.

For native mobile:

- If the application is installed and the deep link is supported, open the corresponding campaign screen.
- If the application is not installed, provide a functional web destination.
- If the application cannot resolve the link, provide a safe fallback rather than a blank screen.
- Preserve the campaign reference through the handoff whenever possible.

The implementation must validate the actual URL and deep-link infrastructure before finalizing these behaviors.

## 8. Campaign Detail Experience

### 8.1 Purpose

The campaign detail page is the primary decision-making interface in the discovery experience.

Its purpose is to help the visitor understand:

- What the campaign is about.
- Why support is needed.
- Who or what the campaign supports.
- Which organization or institution is responsible, where applicable.
- What contribution options are available.
- Whether the campaign is currently accepting donations.

The page must support informed decisions without overwhelming the visitor.

### 8.2 Information Hierarchy

The recommended information hierarchy is:

1. Campaign identity and title.
2. Campaign status.
3. Primary campaign image or media.
4. Concise campaign summary.
5. Purpose and background.
6. Fundraising target and progress, if verified.
7. Responsible organization or institution, if available.
8. Additional campaign details.
9. Transparency and relevant contextual information.
10. Primary donation action, when available.
11. Sharing action.
12. Related campaigns, if supported.

This is a content hierarchy, not a requirement to place every item inside a separate card.

### 8.3 Campaign Status Evaluation

The campaign service must provide an authoritative state that the interface can interpret.

| Campaign state          | Expected public experience                                                             |
| ----------------------- | -------------------------------------------------------------------------------------- |
| Published and active    | Display campaign details and donation action when eligible                             |
| Published and closed    | Display campaign information and communicate that contributions are no longer accepted |
| Unpublished             | Do not expose campaign content through public discovery                                |
| Suspended               | Do not expose restricted campaign content; provide a neutral unavailable state         |
| Not found               | Display a not-found experience                                                         |
| Temporarily unavailable | Display a recoverable service error                                                    |

The frontend must not infer campaign availability from missing fields, expired-looking dates, or previously cached information.

The exact campaign status model must be reconciled with backend implementation.

### 8.4 Donation Eligibility

The presence of a campaign detail page does not automatically mean that the campaign accepts donations.

Before displaying or enabling the donation action, the application must rely on an authoritative eligibility state.

If the campaign does not accept donations:

- Explain that contributions are unavailable.
- Do not initiate the donation flow.
- Preserve access to public information when permitted.
- Offer navigation to other campaigns where appropriate.

Donation eligibility must be distinct from campaign publication visibility.

## 9. Campaign Content Localization

JoyFund launches with French and English support.

Campaign discovery must respect the user's selected interface language.

### 9.1 Interface Localization

All system-controlled elements must use the selected language, including:

- Navigation labels.
- Search controls.
- Filter labels.
- Campaign status labels.
- Loading messages.
- Empty states.
- Error messages.
- Action labels.
- Accessibility labels.

### 9.2 Campaign Content Language

Campaign content may have a different translation state from the interface.

The application must distinguish:

- Content available in the selected language.
- Content available only in another language.
- Content with an approved translation.
- Content with no available translation.

When fallback is necessary:

- The interface must clearly identify the language of the campaign content.
- The application must not imply that the content has been translated.
- The fallback behavior must be consistent across web and mobile.
- Language selection must not silently modify the underlying campaign information.

The campaign translation model and fallback rules require confirmation against the backend content structure.

## 10. Sharing and Campaign Distribution

### 10.1 Share Action

When the visitor selects Share:

1. The application resolves the campaign's canonical public URL.
2. The native sharing interface is invoked where supported.
3. The visitor may share the link through an available application.
4. The visitor may copy the link as an alternative.

If native sharing is unavailable or cancelled, the user should remain on the campaign page.

### 10.2 Link Requirements

Campaign links should:

- Resolve to the correct public campaign.
- Avoid containing sensitive personal information.
- Remain stable when campaign content is updated.
- Support web access.
- Support native deep linking where configured.
- Avoid requiring authentication for public campaign viewing.

### 10.3 QR Code Access

A campaign QR code should resolve to the same canonical public campaign destination.

The QR code itself must not contain private beneficiary data or sensitive operational information.

The exact QR code generation and distribution workflow is subject to implementation validation.

## 11. Platform-Specific Behavior

### 11.1 Web Application

The web experience should support:

- Homepage-to-listing navigation.
- Search and supported filters.
- Direct campaign URLs.
- Browser history and back navigation.
- Shareable campaign pages.
- Responsive layouts.
- Campaign detail access without authentication.

Browser navigation must preserve a predictable experience when users return from a campaign detail page to a previous listing or search result.

### 11.2 Native Mobile Application

The mobile experience should support:

- Campaign discovery optimized for smaller screens.
- Direct campaign deep links.
- Native sharing capabilities.
- Native navigation conventions.
- Campaign browsing without authentication.
- Clear transitions between public discovery and donation.
- Graceful handling of connectivity interruptions.

Mobile discovery should not reproduce the web page layout mechanically.

The mobile application should prioritize immediate comprehension and access to meaningful actions.

### 11.3 Cross-Platform Continuity

The following must remain consistent:

- Campaign identity.
- Campaign publication state.
- Donation eligibility.
- Campaign information accuracy.
- Localization behavior.
- Public accessibility.
- Shareable destination.

Visual presentation and navigation mechanics may differ between platforms.

## 12. Loading, Empty, and Error States

Campaign discovery must explicitly define its system states.

| State                | User-facing behavior                                                              |
| -------------------- | --------------------------------------------------------------------------------- |
| Initial loading      | Display an appropriate loading indication                                         |
| Listing loaded       | Display eligible public campaigns                                                 |
| No campaigns         | Explain that no campaigns are currently available                                 |
| No search results    | Explain that no matching campaigns were found                                     |
| Filtered empty state | Explain that current filters return no results                                    |
| Campaign loading     | Indicate that campaign details are being retrieved                                |
| Campaign not found   | Display a clear not-found experience                                              |
| Campaign unavailable | Explain that the campaign cannot currently be accessed                            |
| Campaign closed      | Display its closed status                                                         |
| Network interruption | Preserve useful context and offer retry                                           |
| Service error        | Display a neutral, recoverable error                                              |
| Partial content      | Display only reliable information and explain unavailable sections when necessary |

The interface must not display fabricated campaign information as a fallback.

Where possible, search queries and filter selections should remain available after recoverable errors.

## 13. Navigation and State Preservation

The discovery experience should preserve relevant navigation context.

Examples:

- Returning from a campaign detail page should restore the previous listing where practical.
- Returning from search results should preserve the submitted query.
- Returning from filtered results should preserve the selected filters.
- Switching language should preserve the current campaign reference.
- Opening a direct campaign link should not require navigating through the homepage first.

Campaign identifiers must be stable and must not expose internal database details unnecessarily.

Sensitive information must never be placed in route parameters or query strings.

## 14. Accessibility Requirements

Campaign discovery must support:

- Keyboard navigation on the web.
- Screen-reader-compatible campaign titles and actions.
- Clear focus indicators.
- Meaningful labels for search and filtering controls.
- Sufficient text and interface contrast.
- Accessible campaign status communication.
- Descriptive alternative text for meaningful campaign imagery.
- Accessible loading and error announcements.
- Touch targets appropriate for native mobile.
- Text resizing without loss of essential content.

Campaign status must never be communicated through color alone.

The implementation must follow the accessibility requirements documented in the `10-accessibility/` directory.

## 15. Privacy and Security Considerations

Campaign discovery is public, but public accessibility does not authorize exposure of private beneficiary information.

The application must:

- Display only approved public campaign content.
- Avoid exposing private beneficiary identities or records.
- Avoid exposing internal operational identifiers.
- Enforce public campaign visibility through backend authorization.
- Treat campaign identifiers as references, not authorization credentials.
- Avoid placing personal data in URLs.
- Prevent restricted campaigns from appearing in public search results.
- Avoid exposing sensitive information through error messages or analytics.

Frontend visibility controls must never replace backend access enforcement.

## 16. Analytics and Measurement

Discovery analytics may be used to understand whether users can find and evaluate campaigns effectively.

Potential events include:

| Event                            | Purpose                         |
| -------------------------------- | ------------------------------- |
| `campaign_listing_viewed`        | Measure campaign listing access |
| `campaign_search_submitted`      | Understand search usage         |
| `campaign_search_results_viewed` | Evaluate search effectiveness   |
| `campaign_filter_applied`        | Understand filtering behavior   |
| `campaign_detail_viewed`         | Measure campaign interest       |
| `campaign_shared`                | Measure sharing interactions    |
| `campaign_link_copied`           | Measure link distribution       |
| `campaign_donation_started`      | Measure transition to donation  |

Analytics must:

- Follow applicable privacy and consent requirements.
- Avoid recording sensitive beneficiary information.
- Avoid capturing raw personal information in search or campaign events.
- Distinguish technical failures from genuine user abandonment.
- Use consistent event definitions across platforms.

The analytics implementation and consent model require product and privacy review.

## 17. Edge Cases and Recovery Scenarios

The following cases must be considered during implementation and testing:

1. A campaign is unpublished after appearing in a previously loaded listing.
2. A campaign is closed between listing retrieval and detail access.
3. A user opens an outdated shared campaign URL.
4. A QR code points to a campaign that no longer exists.
5. A campaign is publicly visible but no longer accepts donations.
6. A campaign has incomplete or missing optional content.
7. Campaign translation is unavailable in the selected language.
8. Search returns no results.
9. Search fails while the user is entering a query.
10. A user loses connectivity while opening a campaign.
11. A user switches languages while viewing campaign details.
12. A mobile deep link is opened without the application installed.
13. A campaign is temporarily unavailable because of a backend failure.
14. A campaign image cannot be loaded.
15. A visitor returns to search results after viewing campaign details.

In all cases, the application should preserve clarity, avoid exposing restricted content, and provide an appropriate next action.

## 18. Acceptance Criteria

Campaign discovery is considered ready for implementation acceptance when:

- [ ] Users can access public campaign discovery without authentication.
- [ ] Users can navigate from the homepage to the campaign listing.
- [ ] Public campaign URLs resolve to the correct campaign.
- [ ] QR-based access resolves to the correct public destination when supported.
- [ ] Campaign details are retrieved from an authoritative source.
- [ ] Campaign publication and availability states are handled correctly.
- [ ] Closed campaigns cannot initiate new donations.
- [ ] Search behavior matches the confirmed backend capabilities.
- [ ] Filtering controls are displayed only when supported.
- [ ] Empty search and listing states are understandable.
- [ ] Recoverable errors provide appropriate retry behavior.
- [ ] Campaign content respects the selected language and explicit fallback rules.
- [ ] The application does not expose private beneficiary information.
- [ ] Sharing uses the canonical public campaign URL.
- [ ] Web navigation preserves relevant discovery context.
- [ ] Native mobile deep links have an appropriate fallback.
- [ ] Accessibility requirements are covered.
- [ ] Analytics events comply with privacy requirements.

## 19. Open Validation Register

The following items require confirmation before the flow is treated as implementation-ready.

| ID             | Validation item                                                   | Priority |
| -------------- | ----------------------------------------------------------------- | -------- |
| JF-FLOW-CD-001 | Confirm campaign publication and visibility states in the backend | Critical |
| JF-FLOW-CD-002 | Confirm authoritative campaign donation eligibility rules         | Critical |
| JF-FLOW-CD-003 | Validate campaign listing API and pagination                      | High     |
| JF-FLOW-CD-004 | Confirm whether campaign search exists                            | High     |
| JF-FLOW-CD-005 | Confirm searchable campaign fields                                | Medium   |
| JF-FLOW-CD-006 | Validate supported campaign categories and filters                | Medium   |
| JF-FLOW-CD-007 | Confirm campaign sorting and relevance behavior                   | Medium   |
| JF-FLOW-CD-008 | Validate canonical campaign URL structure                         | High     |
| JF-FLOW-CD-009 | Confirm QR code generation and destination rules                  | Medium   |
| JF-FLOW-CD-010 | Validate mobile deep-link configuration and web fallback          | High     |
| JF-FLOW-CD-011 | Confirm campaign content translation structure                    | High     |
| JF-FLOW-CD-012 | Confirm translation fallback and source-language metadata         | High     |
| JF-FLOW-CD-013 | Validate public campaign content fields                           | High     |
| JF-FLOW-CD-014 | Confirm campaign progress and fundraising target data reliability | High     |
| JF-FLOW-CD-015 | Validate campaign organization attribution                        | Medium   |
| JF-FLOW-CD-016 | Confirm campaign media and image delivery behavior                | Medium   |
| JF-FLOW-CD-017 | Validate campaign closure and suspension behavior                 | High     |
| JF-FLOW-CD-018 | Define public discovery analytics and consent requirements        | Medium   |
| JF-FLOW-CD-019 | Confirm cached campaign data invalidation behavior                | Medium   |
| JF-FLOW-CD-020 | Validate web and mobile offline/error recovery expectations       | Medium   |

## 20. Related Documentation

This document must be read alongside:

- `01-product-foundations/product-vision.md`
- `01-product-foundations/ux-vision.md`
- `01-product-foundations/experience-principles.md`
- `01-product-foundations/localization-strategy.md`
- `02-information-architecture/application-architecture.md`
- `02-information-architecture/navigation-model.md`
- `02-information-architecture/sitemap.md`
- `02-information-architecture/screen-inventory.md`
- `02-information-architecture/route-structure.md`
- `02-information-architecture/content-architecture.md`
- `03-user-experience/user-journeys/public-access.md`
- `03-user-experience/user-journeys/donor-journey.md`
- `03-user-experience/user-flows/guest-one-time-donation.md`
- `03-user-experience/interaction-patterns/navigation-interactions.md`
- `03-user-experience/interaction-patterns/loading-and-empty-states.md`
- `03-user-experience/interaction-patterns/error-recovery.md`
- `11-security-and-trust/privacy-by-design.md`
- `10-accessibility/accessibility-principles.md`

## 21. Maintenance

This document must be reviewed whenever changes affect:

- Campaign publication or visibility rules.
- Public campaign access.
- Campaign listing and search capabilities.
- Campaign detail content.
- Donation eligibility.
- Localization and translation behavior.
- Web or native mobile navigation.
- Deep links and campaign sharing.
- Privacy and public data exposure.

Changes must follow the governance and versioning rules defined in `00-governance/`.

---

**End of Document**

**Document Status:** Proposed  
**Document Version:** 1.0.0  
**Next Review:** Following campaign API, publication-state, search, and deep-link validation.
