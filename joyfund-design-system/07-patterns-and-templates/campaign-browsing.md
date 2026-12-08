# Campaign Browsing

## 1. Purpose

This document defines the reusable user experience patterns for discovering, exploring, and viewing campaigns on JoyFund.

Campaign browsing is a core public experience. It must help visitors understand the causes supported by the platform, find campaigns relevant to their interests, and access campaign information without unnecessary friction.

The experience must work for unauthenticated visitors and authenticated users across the Web and native mobile applications.

## 2. Core Principles

Campaign browsing must follow these principles:

- **Open access:** public campaigns must be discoverable without authentication.
- **Clarity:** visitors should quickly understand what a campaign supports.
- **Trust:** campaign information must be presented transparently and responsibly.
- **Discoverability:** users should have useful ways to explore and find campaigns.
- **Privacy:** beneficiary information must respect its authorized disclosure level.
- **Action orientation:** the donation action must be easy to identify and access.
- **Consistency:** campaign information must remain coherent across platforms.
- **Localization:** campaign content and interface elements must support French and English.

Browsing should inform and guide visitors, not pressure them into donating.

## 3. Campaign Discovery Entry Points

Users may discover campaigns through several entry points:

- JoyFund homepage.
- Campaign listing pages.
- Search results.
- Categories or thematic collections.
- Featured campaigns.
- Shared campaign links.
- QR codes.
- Links from external communication channels.
- Relevant recommendations within the application.

All entry points should lead to the same authoritative campaign information.

### Direct Access

A direct campaign URL or QR code must open the corresponding public campaign experience.

Do not require users to:

- Create an account.
- Sign in.
- Complete onboarding.
- Navigate through the homepage first.

If a campaign is unavailable, communicate its actual availability state and provide an appropriate alternative where possible.

## 4. Campaign Listing Pattern

### Purpose

Allow visitors to scan and compare multiple campaigns before choosing one to explore.

### Structure

A campaign listing may contain:

1. Page title and concise introduction.
2. Search field, where relevant.
3. Category or thematic filters.
4. Sorting controls, when useful.
5. Campaign collection.
6. Pagination or progressive loading.
7. Empty, loading, and error feedback.

Not every listing requires every element. Keep the experience focused on campaign discovery.

### Campaign Preview

Each campaign preview should communicate the information needed to decide whether to open it.

Depending on available and authorized data, this may include:

- Campaign image or representative media.
- Campaign title.
- Short description or purpose.
- Relevant category.
- Beneficiary or institution information, where public.
- Fundraising goal and current progress.
- Campaign status.
- A clear route to campaign details.

Avoid overcrowding previews with secondary metadata.

### Interaction

- Make the primary campaign destination clear.
- Keep supporting actions visually secondary.
- Ensure the entire preview does not become an ambiguous collection of competing click targets.
- Preserve relevant search and filter context when returning from a campaign detail page.

## 5. Campaign Search and Filtering

Search and filters should help users narrow down campaigns without creating unnecessary complexity.

### Search

Allow visitors to search using relevant campaign information, such as titles, descriptions, or supported thematic terms.

The interface should:

- Communicate what can be searched.
- Present a clear search action or appropriate live-search behavior.
- Allow users to clear the query.
- Preserve the current query when navigating between results and details.
- Distinguish no results from loading or service failure.

### Filters

Use filters only when they help users make meaningful distinctions.

Potential filter dimensions include:

- Campaign category.
- Campaign status.
- Relevant location or geographic area.
- Other product-approved campaign attributes.

Filter availability must reflect the actual data and product requirements.

### Sorting

Provide sorting only when the ordering has a meaningful interpretation.

If sorting by progress, date, or relevance, make the selected ordering clear and avoid implying that one campaign is more legitimate or important than another.

### Filter State

- Display active filters clearly.
- Allow individual filters to be removed.
- Provide an appropriate reset action.
- Avoid losing filter context unnecessarily.
- Ensure filter combinations produce understandable results.

Detailed search and filter interaction rules remain in `search-and-filtering.md`.

## 6. Campaign Categories and Collections

Categories and collections provide an additional way to explore campaigns.

### Categories

Use categories to group campaigns according to meaningful, product-defined themes.

Category labels must:

- Be understandable to the intended audience.
- Remain consistent across Web and mobile.
- Support French and English.
- Avoid ambiguous or overlapping classifications where possible.

Do not create categories merely to fill visual space.

### Featured Collections

Featured campaigns may appear in selected areas of the application.

Their presentation should:

- Make their featured status understandable.
- Preserve the same factual information as ordinary campaign listings.
- Avoid suggesting that featured placement guarantees legitimacy, urgency, or effectiveness.
- Avoid obscuring access to other campaigns.

Featured placement is a content and product decision, not an independent trust signal.

## 7. Campaign Detail Pattern

### Purpose

Give visitors enough information to understand a campaign and make an informed decision about whether to contribute.

### Recommended Information Hierarchy

A campaign detail experience should organize information in the following order:

1. **Campaign identity:** title, image, and relevant status.
2. **Purpose:** concise explanation of the need being addressed.
3. **Beneficiary context:** relevant information that may be publicly disclosed.
4. **Fundraising information:** target, amount raised, and progress.
5. **Campaign story:** detailed context, objectives, and supporting information.
6. **Supporting media:** photographs, videos, or documents approved for public presentation.
7. **Donation action:** clear access to the contribution journey.
8. **Additional information:** updates, organizers, methodology, or other relevant details when available.

The order may adapt to campaign type and platform, but essential information must remain easy to find.

### Campaign Story

Campaign descriptions should explain:

- What the campaign seeks to address.
- Why support is needed.
- Who or what will benefit.
- What the intended use of contributions is.
- Any relevant limitations or context.

Avoid unsupported claims, exaggerated urgency, or language that compromises beneficiary dignity.

### Fundraising Information

Clearly distinguish:

- Fundraising target.
- Amount raised.
- Remaining amount, if displayed.
- Campaign progress.
- Campaign status.

Progress values must come from authoritative campaign data. The interface must not calculate or invent fundraising figures independently.

When data is unavailable or not yet updated, communicate that accurately rather than presenting misleading values.

## 8. Campaign Status and Availability

Campaigns may have different operational states, including:

- Upcoming.
- Active.
- Completed.
- Paused.
- Closed.
- Unavailable.

The exact status vocabulary and business transitions must come from the product and backend specifications.

### Presentation Rules

- Display status clearly and consistently.
- Do not infer status from fundraising progress alone.
- Distinguish a completed fundraising goal from formal campaign closure.
- Explain when a campaign can no longer accept donations.
- Do not display an active donation action when the campaign is not eligible to receive contributions.
- Preserve public campaign information when it remains appropriate to do so.

A campaign's visibility and its donation eligibility are separate concepts.

## 9. Donation Entry from Campaign Browsing

Campaign browsing must provide a natural transition into the donation experience.

### Entry Points

The donation action may appear:

- On campaign previews, where appropriate.
- In the campaign detail's primary action area.
- In a contextual action area on mobile.

### Transition

When a user chooses to donate:

1. Identify the intended campaign.
2. Open the donation experience for that campaign.
3. Preserve the campaign context.
4. Display the correct campaign identity and relevant contribution information.
5. Allow the user to proceed without mandatory authentication.

Do not require visitors to repeat campaign selection or navigate through unrelated pages.

The complete contribution and payment workflow is defined in `donation-experience.md`.

## 10. Web Experience

The Web application supports richer campaign exploration and more detailed content presentation.

### Listing

- Use a clear page hierarchy.
- Provide sufficient room for campaign imagery and descriptions.
- Support useful filtering and sorting.
- Allow visitors to scan multiple campaigns efficiently.
- Use pagination or progressive loading according to content volume and performance needs.

### Detail

- Provide space for campaign storytelling and supporting information.
- Keep fundraising information visible and understandable.
- Place donation access where it is easy to identify.
- Use supplementary navigation or section links when long-form content justifies them.

On wide screens, a supporting donation area may remain visible alongside campaign information when it improves usability. It must not obscure the story or compete excessively with the primary content.

On narrower screens, reorganize the content into a natural reading sequence.

## 11. Native Mobile Experience

Mobile browsing should prioritize quick discovery and convenient campaign access.

### Listing

- Use a vertically scannable campaign feed.
- Keep previews concise.
- Prioritize campaign identity, purpose, imagery, and progress.
- Make search and filters accessible without consuming excessive screen space.
- Preserve the user's position and relevant search context when returning from a detail screen.

### Detail

- Present campaign information in a logical vertical sequence.
- Keep the donation action easy to reach.
- Use native navigation and scrolling behavior.
- Avoid unnecessary overlays for content that belongs on the campaign detail screen.
- Ensure the primary action remains accessible without obscuring important information.

The mobile experience should not simply reproduce the Web page at a narrower width.

## 12. Loading, Empty, and Error States

Campaign browsing must account for changing data and unreliable network conditions.

### Loading

- Use appropriate loading placeholders for campaign previews and detail sections.
- Preserve page structure where possible.
- Avoid presenting incomplete fundraising information as final.

### Empty

When no campaigns are available for the current view:

- Explain that no matching campaigns were found.
- Suggest adjusting or clearing filters when relevant.
- Provide an appropriate route back to broader campaign discovery.

### Error

Distinguish between:

- Temporary network failure.
- Campaign information unavailable.
- Invalid or expired campaign link.
- Campaign no longer publicly accessible.
- Access restrictions for non-public information.

Provide retry or navigation options when appropriate.

### Stale Information

When displayed campaign data may be outdated:

- Avoid presenting it as a newly confirmed value.
- Refresh when appropriate.
- Communicate uncertainty if the information materially affects the user's decision.

## 13. Privacy and Trust

Campaign browsing must respect the dignity and privacy of beneficiaries.

- Display only information approved for public disclosure.
- Do not expose private beneficiary records or operational case details.
- Use approved images and supporting media.
- Avoid publishing sensitive personal details in campaign descriptions.
- Do not treat public campaign visibility as permission to disclose all beneficiary information.
- Ensure public links do not expose confidential data.

Campaign content should communicate needs responsibly without exploiting vulnerable people or using manipulative presentation.

## 14. Localization

Campaign browsing must support French and English from launch.

- Localize all interface elements, filters, statuses, and feedback.
- Present campaign content in its available language.
- Use the explicitly configured fallback language when a translation is unavailable.
- Never silently substitute unrelated or machine-generated content as an approved translation.
- Format monetary values and dates according to the selected locale.
- Allow campaign titles and descriptions to expand naturally.
- Preserve campaign identity and data consistency across language versions.

Campaign content translation and fallback rules are further defined in the content and localization documentation.

## 15. Accessibility

Campaign discovery and detail experiences must remain accessible.

- Provide meaningful alternative text for informative images.
- Treat decorative imagery appropriately.
- Maintain readable contrast and text hierarchy.
- Provide accessible names for campaign actions.
- Ensure filters, search, and navigation work with assistive technologies.
- Do not communicate campaign status or progress through color alone.
- Provide textual information for progress indicators.
- Respect text scaling and reduced-motion preferences.
- Ensure the donation action is accessible through keyboard and screen-reader navigation.

## 16. Reuse and Selection Guidance

| User need                     | Pattern                   |
| ----------------------------- | ------------------------- |
| Explore available campaigns   | Campaign listing          |
| Find a campaign by keyword    | Campaign search           |
| Narrow campaign results       | Filtering                 |
| Explore a thematic collection | Category or collection    |
| View a selected campaign      | Campaign detail           |
| Open a shared campaign        | Direct campaign access    |
| Start a contribution          | Donation entry point      |
| Return to discovery           | Preserved listing context |

Use the simplest discovery pattern that meets the user's need. Do not introduce additional navigation layers when direct access is clearer.

## 17. Boundaries

This document defines reusable campaign browsing and discovery experiences.

It does not define:

- Individual screen specifications.
- Campaign creation or administration workflows.
- Campaign eligibility and approval rules.
- Fundraising calculations.
- Search ranking algorithms.
- Donation processing or payment integration.
- Beneficiary authorization policies.
- Exact component APIs or design token values.

Campaign administration belongs in the relevant operational and data management patterns. Donation processing is defined in `donation-experience.md`. Individual page structures belong in the screen specifications.
