# Public Access Journey

**Document ID:** JF-UX-JNY-001  
**Repository Path:** `03-user-experience/user-journeys/public-access.md`  
**Status:** Proposed  
**Version:** 1.0.0  
**Last Updated:** December 2026  
**Scope:** Public Web Experience, Native Mobile Public Experience

---

## 1. Purpose

This document defines the public access journey for people discovering and exploring JoyFund without authenticating or creating an account.

It describes how a visitor enters the platform, discovers public campaigns, accesses campaign information, evaluates available information, and decides what to do next.

The journey covers both intentional discovery and direct campaign access through shared URLs, QR codes, and other external entry points.

Its primary objective is to make JoyFund accessible, understandable, and trustworthy before asking visitors to make any commitment.

Public access is a fundamental product requirement. Users must be able to discover campaigns and access their publicly available information without creating an account or signing in.

This document establishes the experience requirements that will guide subsequent user flows, screen specifications, interaction patterns, and implementation decisions.

## 2. Journey Overview

### 2.1 Journey Name

Public Access and Campaign Discovery.

### 2.2 Primary Actor

**Public Visitor**

A public visitor is any person accessing JoyFund without an authenticated account.

The visitor may be:

- Discovering JoyFund for the first time.
- Returning to explore another campaign.
- Opening a campaign shared by someone else.
- Scanning a campaign QR code.
- Following a campaign link from social media or another external platform.
- Considering making a donation.
- Exploring the platform without any immediate intention to donate.

A public visitor is not required to identify themselves.

### 2.3 Journey Objective

Enable a visitor to:

1. Access JoyFund without authentication.
2. Understand the platform's purpose.
3. Discover available public campaigns.
4. Open and understand a campaign.
5. Find relevant information without unnecessary friction.
6. Decide whether to contribute, share the campaign, continue browsing, or leave.

### 2.4 Entry Conditions

The journey may begin from any of the following entry points:

- JoyFund homepage.
- Public campaign listing.
- Direct campaign URL.
- QR code linking to a campaign.
- External website or social media link.
- Search engine result.
- Shared campaign link.
- A public link opened from a messaging application.
- A campaign link opened through the native mobile application, when installed.

### 2.5 Exit Conditions

The visitor may:

- Start a one-time donation.
- Start a recurring donation.
- Share the campaign.
- Browse another campaign.
- Return to the homepage.
- Navigate to public informational content.
- Leave the platform.

Authentication is not an exit requirement and must not be imposed during this journey.

## 3. Experience Principles

The public access journey must follow these principles.

### 3.1 Open Access

Public campaign information must be accessible without authentication.

A visitor must not encounter an account creation requirement simply to view a campaign.

### 3.2 Immediate Context

Visitors arriving from an external campaign link or QR code should land directly on the intended campaign rather than being forced through the homepage or a generic onboarding experience.

### 3.3 Clear Campaign Information

The campaign page must communicate its purpose, context, and relevant fundraising information in a clear hierarchy.

Visitors should not have to interpret ambiguous labels or navigate several screens to understand what a campaign is about.

### 3.4 Trust Before Commitment

The interface must provide enough relevant information for visitors to make an informed decision before contributing.

Financial information, campaign status, and available payment options must be represented accurately.

### 3.5 No Forced Registration

Creating an account must remain optional.

Visitors must be able to continue from campaign discovery to the donation experience without registering or signing in.

### 3.6 Language Accessibility

The public experience must be available in French and English from launch.

Language selection must remain accessible throughout the journey.

### 3.7 Respectful Communication

Campaign content must respect the dignity and privacy of beneficiaries.

Emotional storytelling must not rely on manipulative language, unnecessary exposure of personal circumstances, or misleading imagery.

### 3.8 Consistent Platform Behavior

The web and native mobile applications must provide equivalent access to public campaign information while respecting their respective interaction conventions.

## 4. Journey Participants and Responsibilities

| Participant                       | Responsibility                                                     |
| --------------------------------- | ------------------------------------------------------------------ |
| Public Visitor                    | Discovers and evaluates public information                         |
| JoyFund Web Application           | Provides public access through the browser                         |
| JoyFund Native Mobile Application | Provides public access through native mobile screens               |
| Shared Backend                    | Supplies authoritative campaign and public information             |
| Campaign Management Process       | Determines campaign content and publication availability           |
| Localization Resources            | Supply approved French and English interface translations          |
| Payment Integration               | Becomes relevant only when the visitor enters the donation journey |

The visitor must not be required to understand the internal architecture or operational roles of JoyFund.

## 5. High-Level Journey Map

The journey consists of six primary stages.

| Stage          | Visitor activity                                      | Expected experience                           |
| -------------- | ----------------------------------------------------- | --------------------------------------------- |
| 1. Entry       | Opens JoyFund or a campaign link                      | Immediate public access                       |
| 2. Orientation | Understands the platform and available actions        | Clear context                                 |
| 3. Discovery   | Explores available campaigns                          | Relevant and understandable campaign listings |
| 4. Evaluation  | Opens a campaign and reviews its information          | Trustworthy campaign details                  |
| 5. Decision    | Chooses whether to contribute or take another action  | Clear next steps without pressure             |
| 6. Transition  | Starts donation, shares, continues browsing, or exits | Context preserved where appropriate           |

The visitor may enter the journey at any stage through a direct link.

The journey is not strictly linear.

## 6. Detailed Journey Stages

### Stage 1: Entry Into JoyFund

**Visitor objective:** Access JoyFund or a specific campaign quickly.

**Possible triggers:**

- Visiting the JoyFund homepage.
- Clicking a campaign link.
- Scanning a QR code.
- Opening a search engine result.
- Following a shared link.

**Expected system behavior:**

- Resolve the requested public destination.
- Display the appropriate page.
- Apply the selected or default language.
- Load public content without authentication.
- Preserve the requested destination where navigation or application installation requires an intermediate step.
- Communicate loading or availability problems clearly.

**Experience requirements:**

- No mandatory sign-in.
- No mandatory account creation.
- No forced onboarding.
- No unnecessary permission requests.
- No unnecessary redirection through authentication screens.

**Important direct-entry requirement:**

A visitor opening `/campaigns/[campaignId]` must be taken directly to the corresponding public campaign page when the campaign is publicly available.

The same principle applies to campaign URLs opened from QR codes.

If a campaign is unavailable, the visitor must receive an appropriate explanation and a useful route back to public campaign discovery.

### Stage 2: Initial Orientation

**Visitor objective:** Understand what JoyFund is and what can be done on the platform.

This stage is primarily relevant to visitors entering through the homepage.

**Expected information:**

- A concise explanation of JoyFund.
- A clear indication of the platform's purpose.
- An accessible route to explore campaigns.
- Relevant public information.
- A visible language selector.
- Clear navigation to available public sections.

**Primary action:**

Explore campaigns.

**Secondary actions:**

- Learn about JoyFund.
- Access public help information, where available.
- Change the interface language.

**Experience requirements:**

The homepage must prioritize useful information and campaign discovery.

It should not force visitors through promotional content, account registration, or an unnecessary introductory sequence before they can explore campaigns.

Visitors arriving directly on a campaign page should not be forced to visit the homepage first.

### Stage 3: Campaign Discovery

**Visitor objective:** Find a campaign that is relevant to their interests or intentions.

**Expected system behavior:**

- Retrieve campaigns eligible for public presentation.
- Display campaign summaries using authoritative information.
- Provide a clear route to campaign details.
- Support available search and filtering capabilities.
- Handle loading, empty, and error states.

**Campaign summary information may include:**

- Campaign title.
- Main image.
- Short description.
- Fundraising target, where applicable.
- Verified amount raised, where available.
- Campaign status.
- Relevant category, where supported.

**Experience requirements:**

- Campaign information must remain readable.
- Important information must not be hidden behind unnecessary interactions.
- Campaign status must be understandable.
- Financial information must not be fabricated or misleading.
- Images must respect beneficiary dignity.
- The interface must not imply that every campaign accepts donations.

**Discovery controls:**

Search, filters, and sorting may be introduced according to validated backend capabilities.

Potential controls include:

- Text search.
- Campaign categories.
- Campaign availability.
- Relevant sorting options.

The final discovery taxonomy and filtering capabilities remain subject to validation.

### Stage 4: Campaign Evaluation

**Visitor objective:** Understand the campaign before deciding what to do.

The visitor opens a campaign detail page.

**Expected information hierarchy:**

1. Campaign title and identity.
2. Main campaign image or visual.
3. Short introduction.
4. Campaign objective.
5. Fundraising information, where available.
6. Detailed campaign story.
7. Relevant supporting information.
8. Campaign availability or status.
9. Primary donation action, when contributions are available.
10. Relevant sharing action.

**Visitor questions that the page should help answer:**

- What is this campaign about?
- Why does it exist?
- Who or what is intended to benefit?
- What is the campaign trying to achieve?
- What is the fundraising target, if one exists?
- How much has been raised, if verified information is available?
- Is the campaign currently accepting contributions?
- What can I do next?

**Experience requirements:**

The page must provide enough context for an informed decision.

The donation action must be visible and understandable without overwhelming the campaign information.

Where information is unavailable, the interface must avoid inventing explanations or values.

**Privacy requirements:**

Campaign details must not expose confidential beneficiary records.

Public storytelling and operational beneficiary information must remain separate.

### Stage 5: Visitor Decision

After reviewing a campaign, the visitor may choose one of several actions.

| Possible action   | Expected result                                 |
| ----------------- | ----------------------------------------------- |
| Donate once       | Start the one-time donation journey             |
| Donate weekly     | Start the recurring donation journey            |
| Share campaign    | Open an appropriate sharing mechanism           |
| Continue browsing | Return to campaign discovery                    |
| Learn more        | Access relevant public information              |
| Leave             | Exit without being forced to complete an action |

**Critical requirement:**

Starting a donation must not trigger a mandatory authentication step.

The visitor should proceed directly to the appropriate donation experience.

Account creation may be offered after a successful donation where relevant, but it must remain optional.

### Stage 6: Transition to the Next Experience

The public access journey ends when the visitor selects an action or leaves JoyFund.

The destination depends on the selected action.

#### A. Donation

Navigate to the appropriate donation flow.

The visitor's selected campaign context must be preserved.

The donation experience is documented separately in:

- `donor-journey.md`
- `guest-donation.md`
- `../user-flows/guest-one-time-donation.md`
- `../user-flows/guest-recurring-donation.md`

#### B. Campaign Sharing

Provide an appropriate share action.

Where supported, sharing should use the campaign's canonical public URL.

The share experience must not expose private user or beneficiary information.

#### C. Further Discovery

Return the visitor to campaign discovery without requiring authentication.

Where appropriate, preserve useful browsing context, such as search terms or selected filters.

#### D. Exit

The visitor may leave at any point without losing access to public information or being subjected to repeated registration prompts.

## 7. Alternative Entry Journeys

### 7.1 Direct Campaign URL

**Scenario:** A person receives a campaign URL through a messaging application.

Expected behavior:

1. The visitor opens the URL.
2. JoyFund resolves the campaign identifier.
3. The system checks public campaign availability.
4. The campaign detail page is displayed.
5. The visitor reviews campaign information.
6. The visitor may donate, share, or continue browsing.

The homepage is not a mandatory intermediate destination.

### 7.2 QR Code Entry

**Scenario:** A person scans a QR code associated with a campaign.

Expected behavior:

1. The visitor scans the QR code.
2. The device opens the associated campaign URL.
3. JoyFund resolves the destination.
4. The visitor accesses the campaign directly.
5. The visitor may continue to donation without registration.

QR codes must resolve to stable public URLs.

They must not contain private beneficiary information, donor information, payment credentials, or sensitive operational data.

### 7.3 Search Engine Entry

**Scenario:** A visitor discovers JoyFund or a campaign through a search engine.

Expected behavior:

- The visitor reaches the relevant public page.
- The page provides sufficient context without requiring homepage navigation.
- The campaign information is consistent with the authoritative published content.
- Unavailable campaigns are handled appropriately.

Search engine indexing must follow approved publication and privacy rules.

### 7.4 Social Media Entry

**Scenario:** A visitor opens a campaign shared on a social media platform.

Expected behavior:

- The visitor reaches the intended campaign.
- The campaign page remains usable in a mobile browser.
- Sharing previews contain approved public information only.
- The visitor can continue to donate without creating an account.

## 8. Web and Native Mobile Journey Adaptation

The public access journey is shared across platforms, but its presentation must respect platform conventions.

### 8.1 Web Experience

The web experience should support:

- Homepage-based discovery.
- Campaign listing and detailed campaign pages.
- Rich campaign narratives.
- Search and filtering, where supported.
- Direct URL access.
- Responsive layouts.
- Browser navigation and deep linking.
- Shareable campaign URLs.

The web experience may provide more supporting information and broader navigation.

### 8.2 Native Mobile Experience

The native mobile experience should support:

- Direct campaign links.
- QR code entry through supported device capabilities.
- Campaign discovery.
- Campaign details.
- Clear donation actions.
- Native sharing mechanisms.
- Language selection.
- Appropriate network and loading feedback.

The mobile experience should minimize navigation complexity and prioritize the campaign's essential information and next actions.

### 8.3 App Not Installed

When a campaign link is opened on a device without the native application installed:

- The public campaign must remain accessible through the web.
- The visitor must not be forced to install the application.
- The browser experience must preserve the campaign context.
- Any application installation suggestion must remain optional.

### 8.4 Cross-Platform Continuity

Where supported, campaign URLs should resolve consistently across:

- Desktop browsers.
- Mobile browsers.
- Native mobile applications.

If the application cannot resolve a deep link, it must provide a meaningful fallback rather than a blank or inaccessible screen.

## 9. Localization Requirements

The public access journey must support French and English from launch.

### 9.1 Language Selection

The visitor must be able to access the language selector without authentication.

The language selection priority follows the localization strategy:

1. Explicit visitor selection.
2. Previously saved preference, where available.
3. Browser or device language.
4. French as the default language.

### 9.2 Language Consistency

The selected interface language must apply to:

- Navigation.
- Campaign discovery controls.
- Buttons and actions.
- System feedback.
- Forms.
- Public informational content.
- Donation instructions.

### 9.3 Campaign Language Availability

Campaign content may not be available in both languages.

The interface must distinguish the language of the interface from the language of the campaign content.

If campaign content is displayed in a fallback language, the visitor must be informed clearly.

Changing the interface language must not silently alter campaign identity or donation context.

## 10. Journey States and Exception Handling

The public access journey must support predictable behavior when information is unavailable or an operation cannot be completed.

| State                            | Expected behavior                                                      |
| -------------------------------- | ---------------------------------------------------------------------- |
| Initial loading                  | Communicate that content is being retrieved                            |
| Campaign available               | Display public campaign information                                    |
| Campaign not found               | Display a clear not-found state and a route to discovery               |
| Campaign unpublished             | Do not expose unpublished campaign information                         |
| Campaign closed                  | Explain that contributions are no longer accepted                      |
| Campaign suspended               | Display an approved availability message                               |
| Campaign temporarily unavailable | Explain the temporary issue without inventing campaign information     |
| No public campaigns              | Provide an appropriate empty state                                     |
| Search returns no results        | Explain that no matching campaigns were found                          |
| Network unavailable              | Provide clear feedback and a retry path where possible                 |
| Backend error                    | Communicate that the requested information could not be loaded         |
| Translation unavailable          | Apply the approved fallback behavior and identify the content language |
| Invalid campaign link            | Display a useful recovery destination                                  |
| Donation action unavailable      | Explain why the action cannot currently proceed                        |

The final state mapping must align with actual backend campaign states and error responses.

## 11. Trust, Privacy, and Safety Requirements

Public access must not weaken JoyFund's privacy or security requirements.

### 11.1 Public Data Boundaries

Only explicitly approved public campaign content may be displayed without authentication.

The following must remain protected:

- Donor personal information.
- Donation transaction details.
- Private beneficiary records.
- Internal operational notes.
- Sensitive supporting documents.
- Authentication information.
- Administrative information.

### 11.2 Campaign Storytelling

Campaign content must:

- Respect beneficiary dignity.
- Avoid unnecessary personal exposure.
- Use authorized images and descriptions.
- Avoid misleading emotional claims.
- Avoid presenting assumptions as verified facts.

### 11.3 Financial Information

Public fundraising information must come from authoritative sources.

The interface must not:

- Invent amounts raised.
- Display unverified campaign targets.
- Imply payment success from a visitor action.
- Confuse campaign progress with individual donation records.
- Present a closed campaign as accepting contributions.

### 11.4 Public Access and Authentication Boundaries

Public access does not imply access to private application resources.

The visitor may access public campaign content without authentication but must pass through the appropriate authorization process when accessing protected account or operational information.

## 12. Experience Quality and Measurement

The public access journey should be evaluated through usability and product performance indicators.

Potential measurement areas include:

| Measurement area       | Example indicator                                                    |
| ---------------------- | -------------------------------------------------------------------- |
| Public accessibility   | Successful access to published campaign pages                        |
| Entry reliability      | Successful resolution of campaign URLs and QR destinations           |
| Campaign discovery     | Campaign listing engagement                                          |
| Campaign understanding | User ability to identify campaign purpose and status                 |
| Navigation clarity     | Ability to move between listing and campaign details                 |
| Donation transition    | Successful transition from campaign details to donation initiation   |
| Localization           | Availability and correctness of French and English interface content |
| Accessibility          | Compliance with applicable accessibility criteria                    |
| Reliability            | Public page loading and error rates                                  |

Measurement must respect privacy requirements.

Analytics must not collect unnecessary personal information or expose sensitive beneficiary or donor data.

Engagement metrics must not be interpreted as proof of campaign effectiveness or successful fundraising.

## 13. Acceptance Criteria

The public access journey is considered ready for detailed screen design and implementation when the following conditions are satisfied.

### Access

- [ ] Public campaign pages are accessible without authentication.
- [ ] The homepage is not required for direct campaign access.
- [ ] Campaign URLs resolve to their intended public destinations.
- [ ] QR code destinations resolve correctly.
- [ ] Visitors can browse public campaigns without registering.
- [ ] Visitors can start a donation without creating an account.
- [ ] Application installation is not mandatory for public access.

### Campaign Discovery

- [ ] Campaign summaries provide clear and relevant information.
- [ ] Campaign details communicate the campaign's purpose.
- [ ] Campaign availability is represented accurately.
- [ ] Search and filters reflect validated capabilities.
- [ ] Empty, loading, and error states are defined.

### Trust and Privacy

- [ ] Only approved public information is displayed.
- [ ] Sensitive beneficiary information is not exposed.
- [ ] Fundraising information comes from authoritative sources.
- [ ] Campaign imagery and storytelling follow dignity and privacy requirements.
- [ ] Unavailable campaigns are handled appropriately.

### Localization

- [ ] French and English are available.
- [ ] Language selection is accessible without authentication.
- [ ] Interface language and campaign content language are distinguished.
- [ ] Translation fallback is explicit.
- [ ] Public system messages are localized.

### Platform Behavior

- [ ] Web and mobile support the same essential public access capabilities.
- [ ] Mobile web remains functional when the native application is not installed.
- [ ] Deep links preserve campaign context.
- [ ] Platform-specific navigation follows appropriate conventions.

## 14. Open Validation Register

The following questions must be resolved before the journey is considered fully validated.

| ID          | Validation item                | Required outcome                                                        |
| ----------- | ------------------------------ | ----------------------------------------------------------------------- |
| JNY-PUB-001 | Public campaign eligibility    | Confirm the backend rules determining public campaign availability      |
| JNY-PUB-002 | Campaign publication lifecycle | Validate campaign publication, closure, suspension, and archival states |
| JNY-PUB-003 | Campaign URL structure         | Confirm canonical campaign URL behavior                                 |
| JNY-PUB-004 | QR code strategy               | Confirm QR generation, ownership, and destination lifecycle             |
| JNY-PUB-005 | Campaign discovery             | Validate available search, filtering, and sorting capabilities          |
| JNY-PUB-006 | Campaign categories            | Confirm whether an approved campaign taxonomy exists                    |
| JNY-PUB-007 | Campaign translations          | Confirm storage and retrieval of French and English campaign content    |
| JNY-PUB-008 | Translation fallback           | Approve the user-facing fallback behavior                               |
| JNY-PUB-009 | Campaign media                 | Confirm supported media types and authorization requirements            |
| JNY-PUB-010 | Public fundraising information | Validate the source and calculation of campaign progress                |
| JNY-PUB-011 | Native deep links              | Confirm supported iOS and Android deep-link behavior                    |
| JNY-PUB-012 | Web fallback                   | Confirm behavior when the native application is unavailable             |
| JNY-PUB-013 | Public analytics               | Approve privacy-compliant journey measurement                           |
| JNY-PUB-014 | Public informational content   | Confirm approved About, Help, Contact, and legal content                |

Open items must be addressed through product validation, backend inspection, and design governance.

## 15. Related Documents

This journey must be read alongside:

### Product Foundations

- `01-product-foundations/product-vision.md`
- `01-product-foundations/ux-vision.md`
- `01-product-foundations/product-context.md`
- `01-product-foundations/experience-principles.md`
- `01-product-foundations/platform-strategy.md`
- `01-product-foundations/localization-strategy.md`

### Information Architecture

- `02-information-architecture/application-architecture.md`
- `02-information-architecture/navigation-model.md`
- `02-information-architecture/sitemap.md`
- `02-information-architecture/screen-inventory.md`
- `02-information-architecture/route-structure.md`
- `02-information-architecture/content-architecture.md`

### Related User Journeys

- `donor-journey.md`
- `guest-donation.md`

### Related User Flows

- `../user-flows/campaign-discovery.md`
- `../user-flows/guest-one-time-donation.md`
- `../user-flows/guest-recurring-donation.md`

## 16. Maintenance

This document must be reviewed when:

- Public access rules change.
- Campaign discovery capabilities change.
- Campaign publication or availability states change.
- New public entry points are introduced.
- Web or native mobile deep-link behavior changes.
- Localization requirements evolve.
- Public content or privacy policies change.
- Usability testing identifies significant journey friction.

All significant changes must follow the established design governance and versioning procedures.

---

## Final Statement

Public access is one of JoyFund's foundational experience requirements.

A person should be able to discover JoyFund, access a campaign, understand its purpose, and decide whether to contribute without being required to create an account.

The public access journey must therefore prioritize openness, clarity, trust, accessibility, and direct navigation.

By removing unnecessary access barriers while preserving strict privacy and financial integrity, JoyFund can make campaign discovery more inclusive and create a straightforward transition from public information to voluntary participation.
