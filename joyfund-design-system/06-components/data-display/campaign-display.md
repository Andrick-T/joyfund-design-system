# Campaign Display

## 1. Purpose

Campaign Display defines the components used to present campaign information across JoyFund's Web and native mobile applications.

These components help users understand a campaign's purpose, beneficiary context, fundraising progress, and current status.

Campaign presentation must prioritize clarity, dignity, transparency, and informed donation decisions.

The specification covers campaign information display, not campaign creation, fundraising calculations, or donation processing.

## 2. Component Scope

Campaign Display covers three related presentation components:

- **Campaign Card:** A compact campaign preview used in lists, discovery surfaces, and recommendations.
- **Campaign Header:** The primary introductory section of a campaign detail page.
- **Campaign Metadata:** Supporting campaign information such as category, location, dates, and organizer.

Campaign Progress and Campaign Status are documented separately to avoid duplicating their specialized behavior.

## 3. Campaign Card

### Anatomy

A Campaign Card may contain:

1. **Campaign image:** A representative image associated with the campaign.
2. **Campaign title:** A concise description of the fundraising purpose.
3. **Supporting description:** A short summary when sufficient space is available.
4. **Metadata:** Relevant contextual information.
5. **Progress display:** A compact representation of fundraising progress.
6. **Status indicator:** The current campaign status when relevant.

Not every card needs every element. The information hierarchy must reflect the card's context and available space.

### Visual and Layout Rules

- Give the campaign image sufficient visual prominence.
- Preserve a consistent image aspect ratio within the same collection.
- Use an appropriate image crop without distorting people or important visual details.
- Keep campaign titles readable and visually dominant.
- Limit descriptions to the amount of content appropriate for the card.
- Align progress and metadata consistently across repeated cards.
- Avoid placing every information element inside a separate nested container.
- Do not use decorative effects that compete with campaign imagery or content.

### Variants

| Variant    | Usage                                                             |
| ---------- | ----------------------------------------------------------------- |
| Featured   | Prominent campaign presentation on discovery surfaces             |
| Standard   | Default campaign listing                                          |
| Compact    | Dense lists and secondary recommendations                         |
| Horizontal | Campaign preview with image and information arranged side by side |

### Interaction

- The card may link to the campaign detail page.
- The destination must be clear and predictable.
- Avoid nesting independent interactive controls inside a single clickable card.
- If a separate donation action is included, it must have its own accessible interaction target.
- Do not imply that selecting a campaign automatically initiates a donation.

## 4. Campaign Header

### Purpose

Campaign Header introduces the campaign on its detail page and establishes its identity and purpose.

### Anatomy

It may include:

- Campaign title.
- Primary campaign image or media.
- Short introductory description.
- Campaign organizer or responsible institution.
- Relevant metadata.
- Campaign status.

Progress information may appear within or adjacent to the header, depending on the page composition.

### Layout Rules

- Prioritize the campaign title and purpose.
- Use imagery that supports understanding without sensationalizing beneficiary circumstances.
- Provide sufficient space for longer titles and translated content.
- Keep primary donation actions visually distinct from informational content.
- Preserve a clear relationship between campaign identity, progress, and supporting details.

The Web version may use a richer editorial composition. The native mobile version should prioritize campaign identity, essential context, and the next relevant donor action.

## 5. Campaign Metadata

Metadata provides supporting information that helps users understand the campaign.

Potential fields include:

- Campaign category.
- Campaign location.
- Organizing institution.
- Campaign creation or publication date.
- Fundraising deadline, when applicable.
- Beneficiary context, when authorized for public presentation.

Rules:

- Display only information relevant to the current context.
- Use consistent labels and formatting.
- Distinguish missing information from information that is intentionally private.
- Do not expose internal beneficiary identifiers or confidential operational details.
- Format dates and locations according to the active locale.
- Avoid presenting metadata as a dense, undifferentiated block.

## 6. Web and Mobile Adaptation

### Web

- Support editorial campaign detail layouts.
- Use campaign cards appropriate to the surrounding grid or list.
- Allow richer metadata and descriptions where they support informed decisions.
- Maintain consistent alignment across campaign collections.

### Mobile

- Prioritize campaign identity, purpose, progress, and donation access.
- Use compact metadata presentation.
- Keep campaign cards readable in vertically scrolling lists.
- Avoid excessive information density.
- Preserve accessible image descriptions and touch targets.

Both platforms must use the same underlying campaign information and semantic definitions.

## 7. Content and Localization

- Campaign titles, descriptions, and metadata labels must support French and English.
- Campaign content must use its available localized version.
- Apply the defined content fallback strategy when a translation is unavailable.
- Do not silently present an unrelated translation or empty placeholder as if it were valid content.
- Allow translated titles and descriptions to expand naturally.
- Use localized date, number, and currency formatting.

Campaign content must remain distinct from interface labels and must not be hardcoded into presentation components.

## 8. Accessibility and Trust

- Provide meaningful alternative text for informative campaign images.
- Mark decorative imagery appropriately.
- Maintain readable contrast over images and backgrounds.
- Ensure campaign titles and actions are accessible by keyboard and screen readers.
- Do not communicate campaign status through color alone.
- Preserve the dignity and privacy of people represented in campaign imagery.
- Do not use misleading images, fabricated progress, or unsupported claims.
- Ensure displayed fundraising information reflects authoritative application data.

## 9. Conceptual API

### Campaign Card

| Property          | Purpose                         |
| ----------------- | ------------------------------- |
| `campaign`        | Campaign information to display |
| `variant`         | Card presentation variant       |
| `image`           | Campaign image source           |
| `showDescription` | Controls description visibility |
| `showMetadata`    | Controls metadata visibility    |
| `onPress`         | Campaign navigation callback    |

### Campaign Header

| Property   | Purpose                                   |
| ---------- | ----------------------------------------- |
| `campaign` | Campaign identity and content             |
| `media`    | Primary campaign media                    |
| `metadata` | Supporting campaign information           |
| `status`   | Current campaign status                   |
| `actions`  | Contextual actions supplied by the parent |

### Campaign Metadata

| Property  | Purpose                          |
| --------- | -------------------------------- |
| `items`   | Metadata entries to display      |
| `variant` | Compact or expanded presentation |
| `locale`  | Active formatting locale         |

Implementations may adapt these properties to platform conventions while preserving the same information contract.

## 10. Boundaries

Campaign Display does not:

- Calculate fundraising totals or progress percentages.
- Determine campaign eligibility or publication status.
- Manage campaign creation or editing.
- Process donations.
- Determine beneficiary permissions.
- Expose confidential beneficiary information.
- Replace dedicated progress or status components.
- Define campaign content translation workflows.
