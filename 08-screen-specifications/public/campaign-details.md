# Campaign Details

**Screen ID:** JF-PUB-003  
**Area:** Public Experience  
**Platform:** Web  
**Authentication:** Not required  
**Target User:** Public visitor  
**Status:** Confirmed requirement  
**Related Screens:** JF-PUB-001, JF-PUB-002, JF-PUB-004, JF-DON-001  
**Related Patterns:** Campaign Browsing, Donation Experience  
**Related Components:** Campaign Display, Campaign Progress, Status Indicators, Beneficiary Information, Document Display, Buttons

---

## 1. Purpose

The Campaign Details screen presents the information visitors need to understand a campaign, evaluate its purpose, review its fundraising progress, and decide whether to contribute.

It is a central public-facing experience in JoyFund and must communicate campaign information with clarity, dignity, and transparency.

The screen must allow visitors to:

- Understand what the campaign supports and why it exists.
- Identify its current status and donation eligibility.
- Review fundraising progress and financial information.
- Understand the beneficiary context through approved public information.
- Identify the responsible organization or institution.
- Explore supporting images, videos, and documents when available.
- Access the donation journey when the campaign is eligible.
- Share the campaign through supported sharing mechanisms.
- Return to campaign discovery without losing their previous browsing context.

The screen must remain accessible without authentication or mandatory account creation.

## 2. Entry Points and Navigation

Visitors may reach Campaign Details through:

- A campaign card in the Campaign Listing screen.
- A direct campaign URL.
- A QR code associated with the campaign.
- A shared campaign link.
- Other approved public campaign entry points.

### 2.1 Direct Access

A direct campaign URL or QR code must open the requested campaign directly.

Visitors must not be required to:

- Navigate through the homepage.
- Sign in.
- Create an account.
- Complete onboarding.
- Visit the Campaign Listing screen first.

The application must retrieve the authoritative campaign information and verify its public availability before presenting the details.

### 2.2 Navigation to Campaign Listing

The screen must provide a clear way to return to campaign discovery.

When the visitor arrives from Campaign Listing (`JF-PUB-002`), returning must restore the previous listing context, including:

- Search query.
- Selected status filters.
- Sorting preference.
- Previously loaded result collection.
- Scroll position.

When the visitor arrives through a direct link or another entry point, navigation must provide an appropriate public destination without assuming that a previous listing state exists.

### 2.3 Breadcrumbs

On desktop Web, use a breadcrumb navigation pattern to communicate the visitor's position within the public experience.

The breadcrumb must provide a link to the campaign listing and identify the current campaign page.

On narrow layouts, use a simpler back-navigation treatment when a full breadcrumb would create unnecessary visual density.

## 3. Page Structure

The Campaign Details page follows this information hierarchy:

1. Campaign header: title, primary image, introductory description, and status.
2. Campaign summary: purpose and immediate context.
3. Fundraising information: amount raised, target, progress, percentage, and remaining amount when relevant.
4. Beneficiary context: approved public information.
5. Detailed campaign story.
6. Supporting information: organizer, institution, dates, location, and category.
7. Supporting media: images, videos, and downloadable documents.
8. Donation entry point.
9. Campaign updates, only when an approved product and backend capability exists.

The page must prioritize campaign understanding and informed decisions.

The exact visual composition may adapt to screen width, campaign content, and available information, but the information hierarchy must remain coherent.

## 4. Campaign Header

### 4.1 Purpose

The Campaign Header establishes the campaign's identity and communicates its primary purpose.

It must help visitors recognize the campaign and understand its context immediately.

### 4.2 Required Content

The header must include:

- Campaign title.
- Primary campaign image or approved media.
- Short introductory description.
- Campaign status.
- Primary donation action when the campaign is eligible.

The title and description must use the available localized campaign content.

### 4.3 Visual Hierarchy

- Give the campaign title clear visual prominence.
- Use imagery that supports understanding without sensationalizing beneficiary circumstances.
- Keep the introductory description concise.
- Display the status in a recognizable and accessible way.
- Keep the donation action visually distinct from informational content.
- Allow longer titles and translated text to wrap naturally.

The header must not become an overloaded metadata block.

### 4.4 Primary Image

The primary campaign image must:

- Come from an approved campaign media source.
- Preserve an appropriate aspect ratio.
- Use a considered crop without distorting people or important details.
- Have meaningful alternative text when informative.
- Use an appropriate fallback when unavailable.

Images must respect beneficiary dignity, privacy, and publication authorization.

## 5. Campaign Summary and Story

### 5.1 Campaign Summary

The campaign summary explains the need being addressed and gives visitors enough context to understand the purpose of the fundraising effort.

It must communicate the essential information without requiring visitors to read the entire campaign story.

### 5.2 Detailed Story

The detailed story provides additional context and supporting information.

Where applicable, campaign content should explain:

- What the campaign seeks to address.
- Why support is needed.
- Who or what will benefit.
- The intended use of contributions.
- Relevant context, constraints, or limitations.

Campaign narratives must remain factual and responsible.

Avoid:

- Unsupported claims.
- Exaggerated urgency.
- Guaranteed outcomes that cannot be verified.
- Manipulative emotional language.
- Content that compromises beneficiary dignity.
- Unnecessary disclosure of sensitive personal circumstances.

The detailed story must preserve its intended meaning across supported languages.

### 5.3 Content Presentation

- Use clear headings to structure longer content.
- Maintain readable line lengths.
- Preserve paragraph hierarchy.
- Avoid unnecessary decorative containers.
- Keep supplementary information visually subordinate to the campaign's primary purpose.
- Support natural content expansion for French and English.

The page must not truncate essential campaign information without providing an accessible way to read the complete content.

## 6. Campaign Status and Donation Eligibility

### 6.1 Supported Campaign Statuses

The screen must recognize the following campaign statuses:

- Upcoming.
- Active.
- Completed.
- Paused.
- Closed.
- Unavailable.

Status labels must reflect authoritative application data.

The interface must not infer campaign status from fundraising progress, publication dates, or other presentation values.

### 6.2 Donation Eligibility

Donation availability follows the campaign status.

| Campaign status | Donation availability |
| --------------- | --------------------- |
| Upcoming        | Unavailable           |
| Active          | Available             |
| Completed       | Unavailable           |
| Paused          | Unavailable           |
| Closed          | Unavailable           |
| Unavailable     | Unavailable           |

Only active campaigns may expose the primary donation action.

For other statuses:

- Do not display an active donation action.
- Communicate the current status clearly.
- Preserve public campaign information when it remains approved for publication.
- Explain that contributions cannot currently be initiated when relevant.

### 6.3 Status and Visibility

Campaign visibility and donation eligibility are separate concepts.

A campaign may remain publicly accessible after it stops accepting contributions.

However, an unavailable campaign must follow the appropriate availability and access rules. If its details cannot be accessed, use the Campaign Unavailable experience (`JF-PUB-004`) where applicable.

A campaign reaching its fundraising target must not automatically be presented as completed unless its authoritative status confirms that state.

## 7. Fundraising Information

### 7.1 Purpose

The fundraising section communicates the campaign's financial objective and current progress.

It must support informed decisions by presenting financial information accurately and transparently.

### 7.2 Required Information

When the corresponding data is available, display:

- Amount raised.
- Fundraising target.
- Progress indicator.
- Percentage achieved.
- Remaining amount.

The presentation must distinguish the target from the amount already collected.

### 7.3 Progress Indicator

Use the Campaign Progress component defined in the design system.

The progress indicator must:

- Reflect authoritative campaign data.
- Provide a textual representation of progress.
- Use accessible progress semantics.
- Avoid relying on color alone.
- Remain understandable when the target has not been reached.
- Handle values above the target without producing misleading visual output.

The percentage must only be displayed when it can be calculated reliably from valid financial values.

### 7.4 Remaining Amount

The remaining amount may be displayed when the fundraising target and amount raised are available and the value is meaningful.

The interface must not display a negative remaining amount as though it were an outstanding amount still required.

If the target has been exceeded, communicate that situation accurately without altering the underlying fundraising data.

### 7.5 Financial Data Integrity

All fundraising values must come from authoritative application data.

The frontend must not independently invent, estimate, or modify:

- Amount raised.
- Fundraising target.
- Remaining amount.
- Campaign progress.
- Donation totals.

The interface must distinguish unavailable financial information from a valid zero value.

### 7.6 Currency and Formatting

Financial values must:

- Use the campaign's authoritative currency.
- Follow the active locale's formatting conventions.
- Remain clearly labeled.
- Avoid ambiguous abbreviations.
- Be formatted consistently across the page.

Do not silently convert campaign amounts into another currency without an approved conversion capability and clear exchange-rate information.

## 8. Beneficiary Information

### 8.1 Public Presentation

The page may present beneficiary information to explain who or what the campaign supports.

Public beneficiary information must follow an anonymized or aggregated presentation by default.

Identifiable beneficiary information may only be displayed when explicit publication authorization and the applicable consent requirements have been established.

### 8.2 Allowed Information

Depending on the campaign and approved disclosure level, public beneficiary information may include:

- An anonymized or approved display name.
- A group or community description.
- A concise explanation of the support need.
- Relevant non-sensitive contextual information.
- An approved photograph or other supporting media.

### 8.3 Restricted Information

The public page must never expose:

- Private contact information.
- Identity documents.
- Medical records.
- Precise residential addresses.
- Confidential beneficiary identifiers.
- Sensitive family, financial, medical, or socioeconomic details.
- Operational case information.
- Information that could indirectly identify a vulnerable person without appropriate authorization.

### 8.4 Visual Presentation

Use the Public Summary variant of the Beneficiary Information component.

The component must:

- Present only approved public information.
- Use neutral placeholders when no approved image is available.
- Avoid implying that missing information is intentionally withheld when its absence is simply unknown.
- Preserve the dignity of the individuals or groups represented.

Beneficiary information must remain secondary to the campaign's purpose and must not overwhelm the page.

## 9. Organizer and Campaign Metadata

### 9.1 Organizer Information

The page must display the responsible organization, institution, or campaign organizer whenever the information is available and authorized for public presentation.

The organizer's identity must be presented consistently and accurately.

Do not imply that an organization has been independently verified merely because its name appears on the page.

### 9.2 Metadata

The page supports the following campaign metadata:

- Publication date.
- Fundraising deadline.
- Geographic location.
- Organizing institution or responsible entity.
- Campaign category.

Display metadata when the corresponding information is available, relevant, and approved for public presentation.

Do not display empty fields or fabricate missing values.

### 9.3 Metadata Presentation

- Use clear labels.
- Keep metadata visually secondary to campaign identity and financial information.
- Group related information logically.
- Format dates and locations according to the active locale.
- Avoid dense, undifferentiated metadata blocks.
- Distinguish missing information from information that is intentionally private.

Campaign metadata must use the same semantic definitions across Web and native mobile.

## 10. Supporting Media

### 10.1 Media Types

The page supports the presentation of approved:

- Images.
- Videos.
- Downloadable documents.

Media availability depends on the campaign content and approved publication capabilities.

### 10.2 Images

Supporting images must:

- Use approved campaign media sources.
- Preserve their intended proportions.
- Avoid misleading crops or edits.
- Provide meaningful alternative text when informative.
- Respect privacy and publication authorization.

A missing image must not prevent access to the remaining campaign information.

### 10.3 Videos

Videos may be displayed when the campaign has an approved video source and the application supports its presentation.

The interface must:

- Identify video content clearly.
- Provide accessible playback controls.
- Respect browser accessibility conventions.
- Avoid automatic playback with sound.
- Provide captions or other available accessibility support.
- Handle unavailable or failed media without breaking the page.

### 10.4 Downloadable Documents

Documents may be presented when they have been approved for public access.

Each document entry must communicate:

- Document title.
- File type when available.
- File size when available and useful.
- A clear download or open action.

The application must:

- Use authorized document URLs.
- Validate that the document is intended for public access.
- Avoid exposing private storage paths or internal identifiers.
- Prevent access to confidential beneficiary or operational documents.
- Provide an understandable fallback when a document cannot be retrieved.

The interface must not imply that a document is verified or officially certified unless that status is established by an authoritative source.

### 10.5 Media Organization

Supporting media must be grouped and presented according to their content type and relevance.

Avoid displaying every media item with equal visual weight.

The primary campaign image must remain visually distinct from supplementary content.

## 11. Donation Entry Point

### 11.1 Purpose

The donation entry point allows visitors to initiate a contribution directly from the campaign they are viewing.

It must preserve campaign context and lead into the established donation journey.

### 11.2 Primary Action

For active campaigns, provide a clear primary donation action.

The action must:

- Be easy to identify.
- Use an explicit and localized label.
- Preserve the campaign identity.
- Open the donation experience for the current campaign.
- Avoid requiring account creation or authentication.

The donation journey must begin with the intended campaign already identified.

### 11.3 Desktop Donation Panel

On desktop Web, use a distinct donation panel positioned near the fundraising information.

The panel may remain visible while the visitor scrolls when doing so improves access to the primary donation action.

A persistent panel must:

- Remain visually subordinate to campaign content.
- Avoid obscuring important information.
- Respect available viewport height.
- Stop at appropriate page boundaries.
- Avoid covering other interactive elements.
- Remain usable with keyboard and screen-reader navigation.

Persistence must not become a distraction or interfere with reading the campaign story.

### 11.4 Donation Panel Content

The panel must provide a clear donation entry point and may repeat essential fundraising context where useful.

It must not duplicate the full campaign narrative or introduce a separate payment workflow.

Donation amount selection, donor information, payment processing, and confirmation belong to the donation experience.

### 11.5 Non-Eligible Campaigns

For campaigns that cannot accept donations:

- Do not display an active donation action.
- Do not allow the donation journey to start.
- Communicate the current campaign status where relevant.
- Preserve access to public campaign information when permitted.

The campaign's authoritative eligibility must be checked before a donation is initiated.

## 12. Campaign Updates

Campaign updates are not an assumed capability of the initial screen implementation.

A campaign update section may be included only when both the product functionality and the supporting backend capability have been formally validated.

When approved, the section must:

- Present updates associated with the current campaign.
- Preserve their publication order and timestamps.
- Clearly distinguish updates from the original campaign description.
- Use the approved localized content and fallback rules.
- Display only information authorized for public disclosure.
- Handle the absence of updates without presenting an error.

Until this capability is approved, the screen must not display fabricated updates, placeholder timelines, or implied publication controls.

## 13. Campaign Sharing

### 13.1 Sharing Action

Visitors must be able to share the campaign through a clear sharing action.

Use the native Web Share API when the browser supports it.

When native sharing is unavailable or cannot be used, provide an alternative action to copy the campaign URL.

### 13.2 Sharing Behavior

The sharing action must:

- Use the canonical public campaign URL.
- Preserve the correct campaign destination.
- Provide understandable feedback when a link is copied.
- Avoid exposing internal campaign identifiers or private information.
- Work for unauthenticated visitors.

### 13.3 Shared Campaign Access

A shared link must open the campaign directly.

The recipient must not be required to:

- Sign in.
- Create an account.
- Complete onboarding.
- Navigate through the homepage.

The destination must reflect the campaign's current public availability and donation eligibility.

## 14. Loading, Empty, Error, and Availability States

### 14.1 Initial Loading

While campaign information is being retrieved:

- Display an appropriate loading state.
- Preserve the expected page structure where possible.
- Avoid displaying incomplete financial values as final.
- Avoid presenting an empty campaign state before the retrieval operation completes.
- Prevent unnecessary layout shifts.

### 14.2 Campaign Not Found

When the requested campaign does not exist or cannot be resolved:

- Display an appropriate unavailable or not-found experience.
- Avoid exposing internal identifiers or technical error details.
- Provide a route back to public campaign discovery where appropriate.

### 14.3 Campaign Unavailable

When the campaign exists but cannot currently be accessed:

- Use the Campaign Unavailable screen (`JF-PUB-004`) where applicable.
- Communicate its availability state accurately.
- Avoid exposing restricted campaign information.
- Provide an appropriate public recovery path.

### 14.4 Partial Information

When some campaign information is unavailable:

- Display the information that can be verified.
- Do not fabricate missing values.
- Hide irrelevant empty metadata fields.
- Distinguish unavailable information from valid zero values.
- Preserve access to the rest of the page when safe.

A missing fundraising target must not produce a misleading progress percentage.

### 14.5 Media Retrieval Failure

If a supporting image, video, or document cannot be retrieved:

- Preserve the rest of the campaign page.
- Provide an appropriate media fallback.
- Communicate document availability accurately when the failure affects a download.
- Avoid treating an isolated media failure as a complete campaign failure.

### 14.6 Service Failure

If campaign retrieval fails:

- Present an appropriate error state.
- Provide a retry action.
- Preserve previously available campaign context when safe.
- Do not present stale information as newly confirmed.
- Avoid exposing backend or payment-provider implementation details.

## 15. Responsive Behavior

### 15.1 Desktop

The desktop layout must support a richer editorial composition.

It should:

- Provide a clear campaign header.
- Present the story and supporting information in a readable content area.
- Position fundraising information prominently.
- Provide a distinct donation panel near the financial summary.
- Support a persistent donation panel when viewport space allows.
- Organize supporting media without competing with the main story.
- Use desktop breadcrumbs.
- Maintain comfortable reading widths.

### 15.2 Tablet and Intermediate Widths

The layout must reorganize naturally as available space decreases.

- Avoid excessively narrow content columns.
- Allow metadata and supporting sections to wrap.
- Reposition the donation panel when a side-by-side layout is no longer suitable.
- Maintain readable campaign images and financial values.
- Avoid unnecessary horizontal scrolling.

### 15.3 Mobile-Width Web

The mobile-width Web experience must:

- Use a natural vertical reading sequence.
- Prioritize campaign identity, purpose, and fundraising information.
- Present beneficiary context without excessive density.
- Keep the donation action easy to reach.
- Avoid fixed panels that obscure content or occupy disproportionate screen space.
- Provide accessible supporting media controls.
- Use compact metadata presentation.
- Preserve readable financial values.
- Avoid horizontal overflow.

This remains a Web screen and must not be treated as a replacement for the dedicated native mobile experience.

## 16. Localization and Content

The Campaign Details screen must support French and English from launch.

All interface content must use JoyFund's localization system, including:

- Breadcrumbs.
- Navigation labels.
- Campaign status labels.
- Financial labels.
- Donation actions.
- Sharing actions.
- Media actions.
- Loading and error messages.
- Accessibility descriptions.
- Document labels and feedback.

Campaign titles, descriptions, stories, and supporting content must use their available localized versions according to the established content fallback strategy.

The interface must distinguish unavailable or untranslated content from valid translated content.

Dates, amounts, currencies, percentages, and file sizes must follow the active locale's formatting conventions.

Text must expand naturally across supported languages without breaking the layout.

No visible interface text may be hardcoded directly into presentation components.

## 17. Accessibility

The screen must comply with JoyFund's accessibility foundations.

### Structure and Navigation

- Use semantic page landmarks.
- Provide a clear heading hierarchy.
- Make breadcrumbs keyboard-accessible.
- Provide descriptive names for navigation and donation actions.
- Preserve a logical reading and focus order.

### Campaign Content

- Provide meaningful alternative text for informative campaign images.
- Treat decorative imagery appropriately.
- Use semantic headings for campaign sections.
- Maintain readable line lengths and text hierarchy.
- Ensure translated content remains accessible.

### Fundraising Information

- Provide textual values for fundraising progress.
- Use appropriate progress semantics.
- Communicate status without relying on color alone.
- Maintain sufficient contrast for labels and values.

### Donation and Sharing

- Ensure primary actions are keyboard-accessible.
- Provide visible focus indicators.
- Communicate action results accessibly.
- Avoid making persistent donation controls inaccessible when the page scrolls.

### Media and Documents

- Provide accessible video controls.
- Support captions when available.
- Use descriptive document links.
- Communicate file type and other relevant document information.
- Avoid inaccessible embedded media controls.

### General Requirements

- Support text scaling.
- Respect reduced-motion preferences.
- Maintain sufficient contrast.
- Avoid unnecessary motion and automatic playback.
- Communicate meaningful loading and error states to assistive technologies.

## 18. Privacy and Trust

Campaign Details is a public-facing screen and must follow privacy-by-default principles.

### Public Campaign Content

- Display only approved public campaign information.
- Use authorized beneficiary descriptions and media.
- Avoid exposing private operational records.
- Do not reveal sensitive personal circumstances through text, images, captions, or metadata.
- Respect applicable consent and publication authorization requirements.

### Financial Transparency

- Display only authoritative fundraising values.
- Distinguish fundraising targets from amounts collected.
- Never imply that a payment has been received based only on a client-side action.
- Avoid unsupported claims about the impact of a contribution.
- Communicate campaign status and donation eligibility accurately.

### Organizer Representation

- Display organizer information accurately.
- Do not imply independent verification or endorsement without an established basis.
- Avoid using visual trust indicators that have not been formally defined.

### Media and Documents

- Verify that supporting media is approved for public presentation.
- Do not expose private document URLs or internal storage paths.
- Prevent public access to confidential beneficiary information.
- Avoid misleading descriptions of documents or media.

### Sharing

- Share only the canonical public campaign URL.
- Do not include private beneficiary or donor information in shared URLs.
- Ensure shared access respects current campaign publication rules.

## 19. Analytics and Product Measurement

The screen may emit product analytics events for meaningful interactions, including:

- Campaign details viewed.
- Donation action selected.
- Campaign share initiated.
- Campaign URL copied.
- Supporting image opened.
- Supporting video played.
- Public document opened or downloaded.
- Campaign unavailable state displayed.
- Campaign retrieval error encountered.

Analytics must follow JoyFund's privacy and data collection policies.

Do not collect sensitive beneficiary information, donor information, or confidential campaign content through analytics events.

Analytics must not interfere with campaign navigation, donation initiation, or media access.

## 20. Functional Acceptance Criteria

The screen is considered functionally complete when all applicable conditions are satisfied.

### Access and Navigation

- [ ] Visitors can access campaign details without authentication.
- [ ] Direct campaign URLs open the corresponding campaign.
- [ ] QR codes and shared links lead directly to campaign details.
- [ ] The page provides clear navigation back to campaign discovery.
- [ ] Returning to the listing restores its previous browsing context.
- [ ] Desktop breadcrumbs identify the campaign's position in public navigation.

### Campaign Presentation

- [ ] Campaign title, primary image, introductory description, and status are presented.
- [ ] The campaign summary explains its purpose.
- [ ] The detailed story is structured and readable.
- [ ] Supporting information is displayed when available and authorized.
- [ ] The responsible organizer or institution is displayed when available and authorized.
- [ ] Missing metadata does not produce empty or fabricated fields.

### Beneficiary Information

- [ ] Public beneficiary information is anonymized or aggregated by default.
- [ ] Identifiable information is displayed only with appropriate authorization.
- [ ] Sensitive personal and operational information is not exposed.
- [ ] Approved images and descriptions respect beneficiary dignity.

### Fundraising Information

- [ ] Amount raised and fundraising target are displayed when available.
- [ ] Progress is based on authoritative data.
- [ ] Percentage is displayed only when reliably calculable.
- [ ] Remaining amount is presented only when meaningful.
- [ ] Missing financial data is distinguished from valid zero values.
- [ ] Currency and numbers follow locale formatting rules.

### Status and Donation Eligibility

- [ ] All six campaign statuses are supported.
- [ ] Only active campaigns expose an active donation action.
- [ ] Non-eligible campaigns remain informational where public access is permitted.
- [ ] Campaign status is not inferred from fundraising progress.
- [ ] Unavailable campaigns use the appropriate recovery experience.

### Donation Entry

- [ ] The donation action opens the donation journey for the current campaign.
- [ ] Campaign context is preserved.
- [ ] Authentication and account creation are not mandatory.
- [ ] Desktop donation presentation follows the approved panel behavior.
- [ ] Non-eligible campaigns cannot initiate donations.

### Supporting Media

- [ ] Approved images can be presented.
- [ ] Approved videos can be presented when supported.
- [ ] Approved downloadable documents can be accessed.
- [ ] Media failures do not break the rest of the campaign page.
- [ ] Restricted documents and media are not exposed publicly.

### Campaign Updates

- [ ] Campaign updates are displayed only after product and backend approval.
- [ ] No placeholder or fabricated update section is presented before that capability exists.

### Sharing

- [ ] Visitors can share the campaign using native browser sharing when available.
- [ ] Copy-link functionality is available as an alternative.
- [ ] Shared links use the canonical public campaign URL.
- [ ] Shared links do not expose private information.

### States and Recovery

- [ ] Initial loading is distinct from an unavailable or empty campaign.
- [ ] Missing campaign information is handled without fabricated values.
- [ ] Retrieval failures provide an appropriate retry path.
- [ ] Media failures are handled independently from campaign retrieval.
- [ ] Stale information is not presented as freshly confirmed.

### Quality

- [ ] French and English are supported.
- [ ] All visible interface text uses localization.
- [ ] Keyboard and screen-reader navigation are supported.
- [ ] Responsive behavior is usable across supported Web viewport sizes.
- [ ] Privacy and publication rules are respected.

## 21. Boundaries

The Campaign Details screen does not:

- Require authentication.
- Create or manage campaigns.
- Approve campaign publication.
- Determine campaign eligibility.
- Calculate authoritative fundraising totals.
- Process donations or payments.
- Manage recurring donation commitments.
- Create or modify beneficiary records.
- Grant access to private beneficiary information.
- Verify organizations independently.
- Guarantee campaign outcomes.
- Introduce campaign updates before the supporting capability is approved.
- Replace the Campaign Listing screen.
- Replace the donation journey.
- Replace the dedicated native mobile campaign details experience.

Campaign data, fundraising values, publication status, donation eligibility, beneficiary permissions, and media authorization remain controlled by the application's authoritative services and approved business rules.
