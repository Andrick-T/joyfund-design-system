# Campaign Details — Mobile

**Screen ID:** `JF-MOB-003`  
**Platform:** Native Mobile (iOS and Android)  
**User Access:** Public / Guest, Authenticated Donor  
**Priority:** V1  
**Status:** Approved Specification

---

## 1. Purpose

The Campaign Details screen provides visitors and authenticated donors with complete, structured information about a selected fundraising campaign.

Its primary objectives are to:

- Explain the campaign's purpose and objectives.
- Present its financial progress and current status.
- Provide transparent information about beneficiaries and the responsible institution.
- Allow users to explore available campaign media.
- Enable eligible donations through a clearly accessible primary action.
- Allow users to share the campaign with others.

The screen must be accessible without authentication.

## 2. Entry Points

Users can access Campaign Details through:

- Campaign Discovery (`JF-MOB-002`).
- A shared campaign link.
- A campaign QR code.
- Other internal campaign references that resolve to a valid campaign.

Direct links must open the corresponding campaign without requiring users to navigate through Campaign Discovery first.

## 3. Screen Structure

The screen follows a vertically scrollable layout with the following hierarchy:

1. Navigation Header
2. Campaign Cover Image
3. Campaign Identity and Status
4. Financial Progress
5. Primary Donation Action
6. Campaign Description
7. Campaign Objectives
8. Beneficiary Information
9. Responsible Institution
10. Additional Campaign Media

Sections must only be displayed when relevant information is available.

### 3.1 Navigation Header

The header contains:

- Back navigation.
- Share action.

Behavior:

- Back navigation returns the user to the previous screen.
- When returning to Campaign Discovery, the previous search query, active filters, sorting selection and scroll position must be preserved.
- Share opens the native operating system sharing interface.

The header must remain visually lightweight and must not compete with the campaign title or primary action.

### 3.2 Campaign Cover Image

Display the campaign's primary image when available.

Requirements:

- Preserve the image's intended aspect ratio.
- Use an appropriate crop for the available screen width.
- Avoid displaying empty image containers when no image exists.
- Provide an appropriate fallback presentation when the campaign has no cover image.
- Images must not prevent users from accessing campaign information.

### 3.3 Campaign Identity and Status

Display:

- Campaign title.
- Current campaign status.
- Other essential campaign identification information when available.

The campaign status must be presented using both a textual label and an appropriate visual treatment.

Status presentation must reflect the actual campaign data. The interface must not infer or manufacture campaign statuses.

### 3.4 Financial Progress

Display the campaign's financial progress using:

- Amount collected.
- Fundraising target.
- Applicable currency.
- Visual progress indicator.

Requirements:

- Financial values must use the currency and formatting supplied by the application.
- The progress indicator must correspond to the actual campaign financial data.
- Missing financial information must not be replaced with fabricated values.
- The visual presentation must remain understandable without relying exclusively on color.

## 4. Primary Donation Action

### 4.1 Eligible Campaigns

When a campaign accepts donations, display a primary `Donate` action.

On mobile, this action must remain accessible through a fixed bottom action area while the user scrolls through the campaign details.

Requirements:

- The action must remain visible without obscuring important content.
- The screen must account for device safe areas.
- The scrollable content must provide sufficient bottom spacing to prevent the fixed action area from covering the last section.
- The action must be visually distinct from secondary actions.

Selecting `Donate` opens the donation workflow:

`JF-DON-001 — Guest Donation Workflow`

The donation workflow is available to both guests and authenticated donors.

### 4.2 Ineligible Campaigns

When a campaign does not accept donations:

- Do not display an active `Donate` action.
- Present information reflecting the campaign's actual status.
- Do not direct users to a payment workflow.
- Preserve access to the campaign's available information and sharing action.

The interface must use the campaign eligibility information supplied by the application rather than independently determining eligibility.

## 5. Campaign Information Sections

### 5.1 Campaign Description

Present the campaign's full description in a readable format.

Requirements:

- Preserve meaningful paragraph structure.
- Support long-form content.
- Maintain comfortable reading spacing.
- Avoid unnecessary truncation of essential campaign information.

### 5.2 Campaign Objectives

Present the campaign's objectives when available.

The section must help users understand:

- What the campaign intends to achieve.
- What the fundraising effort supports.
- The intended impact described by the campaign.

Do not generate objectives that are not part of the campaign data.

### 5.3 Beneficiary Information

Display beneficiary information only to the extent authorized for public presentation.

Requirements:

- Respect the platform's beneficiary privacy rules.
- Display only information made available for public access.
- Do not expose private or restricted beneficiary information.
- Omit the section when no public beneficiary information is available.

### 5.4 Responsible Institution

Display information about the institution responsible for the campaign when available.

The presentation must make the institution's relationship to the campaign understandable without introducing unsupported claims or institutional details.

### 5.5 Additional Campaign Media

When additional campaign media are available, present them in an integrated media gallery.

Requirements:

- Support the media types provided by the application.
- Allow users to view available media without leaving the campaign details context.
- Use appropriate native interaction patterns.
- Omit the gallery when no additional media are available.
- Do not display empty placeholders for unavailable media.

## 6. Sharing

The Share action must use the native sharing capabilities of the operating system.

The shared content must include:

- A direct campaign URL.
- Campaign identification information sufficient to make the shared content understandable.

Requirements:

- Shared links must resolve to the corresponding campaign.
- The destination must remain publicly accessible without authentication.
- Sharing must not expose private campaign or beneficiary information.

## 7. Navigation Behavior

### 7.1 Back Navigation

When users enter Campaign Details from Campaign Discovery, returning must restore the previous discovery context.

The restored context includes:

- Search query.
- Selected status filter.
- Other active filters.
- Sorting selection.
- Previous scroll position.

When users enter through a direct campaign link, Back follows the navigation history available to the application. If no usable in-app history exists, users must have a clear way to return to Campaign Discovery.

### 7.2 Donation Navigation

Selecting `Donate` opens `JF-DON-001`.

The donation workflow is a dedicated experience and does not retain the Campaign Discovery or Campaign Details bottom navigation.

Returning from the donation workflow must follow the donation workflow's defined navigation and transaction-safety rules.

## 8. Screen States

### 8.1 Loading

Display a loading presentation while campaign information is being retrieved.

The loading state must preserve the overall screen structure and avoid suggesting that unavailable information has already been loaded.

### 8.2 Loaded

Display the campaign information and available sections.

Only information supplied by the application should be presented.

### 8.3 Missing or Unavailable Campaign

When the requested campaign cannot be retrieved or is unavailable:

- Display a clear explanatory message.
- Do not display fabricated campaign information.
- Provide a way to return to Campaign Discovery.

### 8.4 Partial Information

When some campaign information is unavailable:

- Display the sections supported by available data.
- Omit unavailable optional sections.
- Do not use fabricated values or empty placeholders.
- Preserve access to other available campaign information.

### 8.5 Media Unavailable

If campaign media cannot be loaded:

- Preserve the rest of the campaign details.
- Use the appropriate fallback presentation.
- Do not block access to the donation action when the campaign remains eligible.

### 8.6 Donation Eligibility

The screen must support both:

- Campaigns accepting donations.
- Campaigns not accepting donations.

The primary action must reflect the eligibility information supplied by the application.

## 9. Responsive and Native Interaction Requirements

Although this specification targets native mobile applications, the screen must adapt to different device dimensions and orientations supported by the application.

Requirements:

- Respect iOS and Android safe areas.
- Support vertical scrolling.
- Use touch-friendly interactive areas.
- Maintain readable typography and sufficient contrast.
- Avoid horizontal overflow.
- Keep the primary donation action accessible.
- Use native sharing behavior.
- Preserve navigation context when moving between discovery and campaign details.

The visual implementation must follow the shared JoyFund design tokens while respecting native platform interaction conventions.

## 10. Accessibility

The screen must:

- Provide accessible labels for navigation and sharing actions.
- Expose campaign status as readable text.
- Ensure financial progress is understandable to assistive technologies.
- Maintain sufficient contrast.
- Support dynamic text sizing where applicable.
- Provide meaningful alternative descriptions for informative images.
- Ensure that the fixed donation action remains accessible to assistive technologies.

## 11. Functional Boundaries

This screen is responsible for presenting campaign information and providing access to the donation workflow.

It does not:

- Process donations.
- Collect payment information.
- Manage recurring contributions.
- Modify campaign information.
- Determine campaign eligibility independently.
- Expose restricted beneficiary information.
- Manage campaign administration.

Donation processing belongs to `JF-DON-001 — Guest Donation Workflow` and its associated payment integration.

Campaign creation and management belong to the System Admin experience.

## 12. Related Specifications

| Reference    | Document / Screen        |
| ------------ | ------------------------ |
| `JF-MOB-001` | Mobile Application Shell |
| `JF-MOB-002` | Campaign Discovery       |
| `JF-DON-001` | Guest Donation Workflow  |
| `JF-PUB-003` | Web Campaign Details     |
| `JF-PUB-002` | Web Campaign Listing     |

---

**End of Specification**
