# Public Home

**Screen ID:** JF-PUB-001  
**Repository Path:** `08-screen-specifications/public/home.md`  
**Area:** Public Experience  
**Platform:** Web  
**Target User:** Public Visitor  
**Authentication:** Not Required  
**Inventory Status:** Proposed  
**Specification Status:** Proposed

---

## 1. Purpose

The Public Home screen introduces JoyFund to visitors and provides a clear starting point for discovering campaigns and accessing relevant public information.

It should communicate the platform's purpose, establish trust, and help visitors understand how to explore available campaigns or proceed to a donation.

The screen is an entry point to the public experience, not a mandatory step in the donation journey.

Visitors must be able to access campaign listings and individual campaign pages directly, including through shared URLs and QR codes, without being redirected through the home screen.

## 2. Users and Access

### Primary User

Unauthenticated public visitors who want to:

- Understand what JoyFund does.
- Discover campaigns.
- Learn how the platform supports donations and social initiatives.
- Access relevant public information.
- Navigate to a campaign and contribute.

### Access Requirements

- No authentication is required.
- No registration prompt may block access to public content.
- The screen must be accessible through the public application entry point.
- Language selection must be available without authentication.
- Public navigation must not expose authenticated workspaces or restricted operational information.

The home screen must remain useful even when the visitor has not previously interacted with JoyFund.

## 3. Information Hierarchy

The screen should follow a clear hierarchy, moving from platform identification to campaign discovery and supporting information.

### 3.1 Primary Navigation

The header should establish the JoyFund identity and provide access to the principal public destinations.

Its composition should include:

- JoyFund brand mark.
- Public navigation links.
- Language selector.
- An access point to authentication, where appropriate.
- A prominent action leading to campaign discovery.

The navigation should remain restrained. Do not include links to conditional public destinations until their existence and content have been approved.

Use the shared Web Header and public application shell defined in:

- `06-components/navigation/headers.md`
- `07-patterns-and-templates/application-shells.md`

### 3.2 Main Introduction

The introductory area should explain JoyFund's purpose in a concise and understandable way.

It should contain:

- A clear primary heading.
- Supporting text that explains the platform's role.
- A primary action leading to campaign discovery.
- An optional secondary action leading to an approved public information destination.
- An appropriate visual element when it strengthens the message.

The introduction must communicate the platform's actual purpose without unsupported claims about its impact, reach, partnerships, or results.

Avoid generic promotional language that does not help visitors understand what JoyFund does.

The primary action must be immediately understandable and visually prominent.

### 3.3 Campaign Discovery Preview

Campaign discovery should be one of the most prominent functions of the home screen.

Where suitable campaign data is available, the screen may include a curated preview of active or otherwise eligible campaigns.

The preview should:

- Show a limited selection rather than reproduce the entire campaign listing.
- Use the established Campaign Card component.
- Present relevant campaign information with a clear visual hierarchy.
- Provide direct access to each campaign's details.
- Include an action to explore all available campaigns.

The selection of featured campaigns must be determined by an approved product or content-management rule.

The interface must not invent a ranking, imply editorial endorsement, or label campaigns as featured without an authoritative designation.

If no curated campaigns are available, the screen should retain its primary campaign-discovery entry point without displaying fabricated examples or misleading empty promotional sections.

### 3.4 Supporting Information

The home screen may contain additional information that helps visitors understand the platform.

Possible content includes:

- How JoyFund works.
- How visitors can support campaigns.
- Information about the organization or platform.
- Links to approved help resources.
- Relevant contact information.

These sections should only be included when their content and purpose are validated.

Do not add decorative sections simply to make the page longer.

Each section must answer a relevant visitor question or support a meaningful action.

### 3.5 Footer

The footer should provide access to approved secondary public information.

Depending on validated product scope, it may include:

- JoyFund identity.
- Public navigation links.
- About information.
- Help and contact destinations.
- Privacy information.
- Terms and legal information.
- Language selection, where useful.

Do not create non-functional links or publish unapproved organizational details.

The footer should remain visually secondary to the main campaign-discovery experience.

## 4. Layout and Composition

### 4.1 Overall Structure

The recommended page structure is:

1. Public header.
2. Main introductory section.
3. Campaign discovery preview, when available.
4. Approved supporting information sections.
5. Public footer.

The composition should prioritize a clear reading flow and avoid unnecessary visual fragmentation.

The page should feel like a coherent public-facing experience rather than a collection of unrelated cards.

### 4.2 Visual Hierarchy

The visual hierarchy should establish three levels of importance:

**Primary**

- JoyFund's purpose.
- Main campaign-discovery action.

**Secondary**

- Selected campaign previews.
- Supporting information that explains the platform.

**Tertiary**

- Secondary navigation.
- Legal, contact, and supplementary links.

Use typography, spacing, alignment, imagery, and contrast to communicate this hierarchy.

Follow the established visual foundations and semantic design tokens. Do not introduce screen-specific colors, typography scales, or arbitrary spacing values.

### 4.3 Content Width and Spacing

The page should use a coherent content container and consistent horizontal alignment across its major sections.

- Avoid excessive text line lengths.
- Keep introductory content readable.
- Give campaign previews enough space to communicate their information.
- Use section spacing to establish relationships between content areas.
- Avoid excessive empty space that separates related information without purpose.
- Avoid forcing all sections into identical card-based containers.

The layout should be content-driven and should not depend on fixed viewport heights.

### 4.4 Imagery

Images should support the platform's human-centered identity.

Where photography is used:

- Prefer authentic, contextually relevant imagery.
- Represent beneficiaries and communities with dignity.
- Avoid exploitative, sensationalized, or misleading imagery.
- Ensure image selection is consistent with approved campaign or organizational content.
- Provide meaningful alternative text for informative images.
- Treat purely decorative imagery as decorative for assistive technologies.

Campaign imagery must come from the relevant campaign content rather than unrelated stock imagery.

## 5. Interactions and Navigation

### 5.1 Campaign Discovery

The primary campaign-discovery action navigates to the Campaign Listing screen (`JF-PUB-002`).

Campaign previews navigate directly to their corresponding Campaign Details screens (`JF-PUB-003`).

The home screen must not introduce an additional mandatory step before campaign browsing.

### 5.2 Donation Entry

Donation should primarily begin from a campaign context.

Visitors should be able to navigate from a campaign preview or campaign details page into the donation experience.

The home screen may provide a secondary donation-oriented entry point only when its destination and behavior are clearly defined.

It must not initiate a donation with an ambiguous campaign context or imply that visitors must create an account.

### 5.3 Language Selection

The language selector must allow visitors to switch between French and English.

Language selection should:

- Be available without authentication.
- Apply to the public interface.
- Preserve the current destination where practical.
- Avoid unexpectedly redirecting visitors to an unrelated page.
- Respect the application's established localization behavior.

Campaign content must follow the explicit translation and fallback rules defined by the product.

An untranslated campaign field must not be silently presented as though it were translated.

### 5.4 Authentication Entry

If the header provides a sign-in entry point, it must remain secondary to public campaign discovery.

Authentication must not be presented as a prerequisite for browsing campaigns or making a guest donation.

## 6. Screen States

The home screen must account for the following states where applicable.

### 6.1 Default

The normal public home experience.

- Display the approved introductory content.
- Present the campaign-discovery entry point.
- Render available campaign previews when configured and available.
- Provide functional public navigation.

### 6.2 Loading

When dynamic home content is being retrieved:

- Preserve the stable page structure where possible.
- Use appropriate loading indicators or skeletons for the affected content.
- Avoid replacing the entire page with a loader when the header and static content are already available.
- Do not display placeholder campaign information as real content.

### 6.3 No Featured Campaigns

When no eligible featured campaigns are available:

- Do not fabricate campaign previews.
- Preserve the campaign-listing entry point.
- Remove or replace the unavailable preview section with an appropriate concise message only when useful.
- Avoid suggesting that no campaigns exist if the full campaign listing may still contain available campaigns.

### 6.4 Partial Content

If some dynamic sections are unavailable:

- Preserve accessible static content.
- Clearly distinguish unavailable sections from empty sections.
- Avoid blocking the entire page because a secondary content request failed.
- Provide recovery where appropriate.

### 6.5 General Error

If the main page cannot be loaded:

- Display a clear, localized error state.
- Provide a retry action when appropriate.
- Preserve access to available public navigation if possible.
- Avoid exposing technical error details.

### 6.6 Campaign Unavailable

If a campaign preview becomes unavailable between retrieval and navigation, the destination must handle the condition through the Campaign Unavailable screen (`JF-PUB-004`) or the appropriate established system state.

The home screen must not assume that a previously displayed campaign remains available.

## 7. Responsive Behavior

The Public Home screen is a Web experience and must adapt to desktop, tablet, and mobile browser viewports.

### 7.1 Desktop

- Use the available width to establish a balanced editorial composition.
- Keep the header navigation visible and understandable.
- Allow introductory content and supporting imagery to form a deliberate composition.
- Display campaign previews in a layout appropriate to the available width.
- Maintain readable content widths rather than stretching text across the entire viewport.

### 7.2 Tablet

- Reduce horizontal density without removing important navigation or content.
- Adapt campaign preview columns to the available width.
- Preserve the hierarchy between introduction, campaign discovery, and supporting information.
- Avoid cramped navigation and overlapping content.

### 7.3 Mobile Web

- Use a compact public header appropriate to the available viewport.
- Keep the campaign-discovery action easy to find.
- Stack content sections into a natural reading order.
- Adapt campaign previews to a readable single-column or otherwise suitable layout.
- Avoid horizontal scrolling.
- Preserve access to language selection and essential public destinations.
- Ensure touch targets meet the shared accessibility requirements.

The mobile Web layout must not be treated as the native mobile application interface. Native public and guest experiences are specified separately in the mobile screen inventory.

## 8. Accessibility and Localization

The screen must follow the shared accessibility and localization foundations.

Specific requirements include:

- Use one clear primary page heading.
- Maintain a logical heading hierarchy across sections.
- Provide descriptive link and action labels.
- Ensure keyboard accessibility for navigation and interactive elements.
- Provide visible focus indicators.
- Ensure sufficient text and interface contrast.
- Provide appropriate alternative text for informative imagery.
- Avoid using visual appearance alone to communicate campaign status or availability.
- Support browser zoom and increased text sizes.
- Respect reduced-motion preferences.
- Ensure the page remains understandable in both French and English.
- Allow translated content to expand without clipping or breaking the layout.
- Use locale-appropriate formatting for dates, numbers, and currency wherever displayed.

All visible interface text must use the established localization system. No user-facing string should be hardcoded directly into the screen implementation.

## 9. Privacy, Trust, and Content Integrity

The Public Home screen is accessible without authentication and must therefore contain only information approved for public presentation.

- Do not expose beneficiary records or operational information.
- Do not display internal administrative statistics.
- Do not reveal personal information through campaign previews.
- Use only approved campaign information and imagery.
- Do not fabricate donation totals, campaign progress, impact metrics, or organizational claims.
- Ensure financial information comes from authoritative application data.
- Do not imply that a payment or donation has occurred merely because a visitor selected a campaign or clicked a donation action.

The screen should establish trust through clarity, accurate information, and consistent presentation rather than unsupported promotional claims.

## 10. Reusable Components and References

The implementation should reuse the existing design system components and patterns.

Relevant references include:

- `06-components/navigation/headers.md` — public Web header.
- `06-components/navigation/role-switcher.md` — role switching principles, where relevant to authenticated contexts; not a public home feature.
- `06-components/data-display/campaign-display.md` — campaign presentation.
- `06-components/data-display/progress-indicators.md` — campaign progress presentation.
- `06-components/foundations/typography-elements.md` — semantic text hierarchy.
- `06-components/foundations/buttons.md` — primary and secondary actions.
- `07-patterns-and-templates/application-shells.md` — public application shell.
- `07-patterns-and-templates/campaign-browsing.md` — campaign discovery and navigation.
- `07-patterns-and-templates/search-and-filtering.md` — campaign search behavior when exposed through a discovery entry point.
- `09-content-and-localization/` — approved content and localization rules.
- `10-accessibility/` — shared accessibility requirements.

These references define reusable behavior and presentation rules. This screen specification defines how they are composed for the Public Home experience.

## 11. Validation Requirements

Because `JF-PUB-001` is marked as Proposed in the screen inventory, the following decisions require confirmation before the screen is considered fully validated:

- The final public navigation destinations.
- Whether the home screen includes curated or featured campaigns.
- The rule used to select campaigns for any preview.
- The approved organizational and platform introduction content.
- Whether supporting sections such as About, Help, and Contact are included directly or linked from the footer.
- The approved imagery and editorial direction for the introductory section.
- The final relationship between the home screen and any public campaign-discovery entry points.

These decisions must be validated against the product scope and approved content. Their presence in this specification does not establish that the corresponding backend capabilities or content already exist.

## 12. Acceptance Criteria

The screen is ready for design and implementation review when:

- Its primary purpose is immediately understandable.
- Visitors can access campaign discovery without authentication.
- The main campaign-discovery action is clearly identifiable.
- Campaign previews, if present, use authoritative and approved data.
- No unsupported organizational or impact claims are displayed.
- Public navigation contains only approved destinations.
- French and English layouts remain usable.
- Desktop, tablet, and mobile Web layouts preserve the information hierarchy.
- Loading, empty, partial, and error states are addressed.
- The implementation reuses existing components, patterns, and design tokens.
- No private beneficiary or operational information is exposed.

The Public Home screen should provide a clear, trustworthy introduction to JoyFund while directing visitors toward the platform's central public activity: discovering campaigns and choosing whether to support them.
