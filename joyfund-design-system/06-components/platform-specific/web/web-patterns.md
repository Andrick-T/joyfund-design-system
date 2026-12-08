# Web Patterns

## 1. Purpose

This document defines repeatable layout, composition, and interaction patterns for the JoyFund Web application.

It explains how components should work together to support common user tasks across public pages, donor workspaces, frontline operations, and administrative interfaces.

These patterns establish consistency without forcing every page into the same layout.

## 2. Application Shells

Use a small set of recognizable application shells according to the user's context.

### Public Shell

For unauthenticated visitors and public-facing content.

- Use a clear header with JoyFund identity and primary navigation.
- Keep campaign discovery and donation access prominent.
- Provide direct access to campaign URLs without requiring authentication.
- Use a restrained footer for secondary navigation, legal information, and contact details.
- Avoid workspace navigation elements that are irrelevant to public visitors.

### Authenticated Workspace Shell

For donors and operational users.

- Provide persistent access to the main workspace navigation.
- Display the current workspace and authenticated user context.
- Keep account actions separate from primary task navigation.
- Preserve navigation context when moving between related pages.

### Role-Specific Workspace

Adapt navigation, available actions, and displayed information to the user's authorized workspace.

Donor, frontline, and administrative experiences may share the same shell structure while presenting different navigation and content.

A selected role or visible navigation item must never be treated as proof of authorization. Backend permissions remain authoritative.

### Responsive Shell

On narrower Web viewports:

- Replace persistent side navigation with an appropriate collapsible navigation pattern.
- Preserve access to essential destinations and account actions.
- Avoid compressing desktop layouts until text, tables, and controls become unusable.
- Keep page content independent of the navigation presentation.

## 3. Page Composition

Pages should follow a predictable hierarchy:

1. Breadcrumbs or contextual back navigation, when useful.
2. Page title and concise supporting description.
3. Primary page action, when applicable.
4. Filters, tabs, or contextual controls.
5. Main content.
6. Secondary information or supporting actions.

Not every page requires every element.

### Content Width

- Constrain long-form content to comfortable reading widths.
- Use wider layouts for dashboards, tables, and operational workspaces.
- Keep forms and focused tasks visually contained.
- Avoid excessive empty space on large screens.
- Allow content to determine page height rather than forcing unnecessary fixed-height sections.

### Columns and Sections

Use columns when they establish a meaningful relationship between content.

Examples include:

- Campaign information alongside a donation panel.
- A beneficiary record alongside authorized operational details.
- A transaction list alongside relevant account summaries.

On smaller screens, reorganize columns into a logical reading order. Do not simply shrink them.

## 4. Lists and Data Tables

Use lists for repeated items that users primarily scan or open individually.

Use tables when users need to compare structured attributes across multiple records.

### List Patterns

- Establish a consistent alignment for titles, supporting information, and status.
- Keep the most relevant information visible without requiring users to open every item.
- Make the primary navigation target clear.
- Place secondary actions in a predictable location.
- Avoid excessive metadata that reduces scanability.

### Table Patterns

Administrative and operational tables should support efficient record review.

Where relevant, provide:

- Clear column labels.
- Consistent alignment and formatting.
- Sorting with a visible active direction.
- Filters that communicate their current values.
- Pagination for large result sets.
- Row selection for supported bulk actions.
- A clear distinction between row navigation and row-level actions.

On narrow screens, prioritize essential columns or provide an appropriate alternative layout. Do not force users to navigate an unusable compressed table.

### Bulk Actions

- Display bulk actions only when the selection supports them.
- Communicate the number of selected records.
- Distinguish reversible actions from destructive or consequential ones.
- Require confirmation when an action has significant impact.
- Preserve selection context when an operation fails, where practical.

## 5. Search and Campaign Discovery

Search and discovery patterns should help visitors find relevant campaigns without unnecessary interaction.

### Campaign Listing

A campaign listing may combine:

- Search.
- Relevant category or status filters.
- Sorting where useful.
- Campaign previews.
- Pagination or progressive loading.

Keep filter behavior predictable and make active filters visible.

### Campaign Detail

A campaign detail page should establish:

1. The campaign's identity and purpose.
2. The beneficiary or cause, with appropriate privacy safeguards.
3. The fundraising goal and current progress.
4. Relevant supporting information and media.
5. A clear donation action.

The donation action should remain easy to find without overwhelming the campaign story.

Direct campaign links and QR-code entry points must lead to the relevant public campaign experience, not an authentication gate.

## 6. Forms and Multi-Step Workflows

Forms should collect only the information necessary for the current task.

- Group related fields logically.
- Use clear labels and concise supporting text.
- Keep validation feedback close to the relevant field.
- Preserve entered information when users correct errors.
- Make required and optional fields distinguishable.
- Avoid unnecessary steps and repeated data entry.

### Donation Workflow

The donation journey must remain within four steps:

1. **Contribution:** amount and donation type.
2. **Donor information:** minimum information required to proceed.
3. **Payment:** available payment method and payment interaction.
4. **Confirmation:** authoritative transaction outcome and receipt access.

Do not introduce mandatory account creation, login, or onboarding into this journey.

An account may be offered after a successful donation, but it must remain optional. Receipt access must not depend on account creation.

For recurring donations, clearly communicate the commitment, frequency, next expected payment where available, and relevant management options.

A payment that is pending must not be presented as successful. If the outcome is uncertain, preserve that distinction and provide a safe recovery path rather than encouraging duplicate payment attempts.

## 7. Navigation and Contextual Overlays

Choose the interaction pattern according to the task.

| Pattern             | Appropriate use                                                                                  |
| ------------------- | ------------------------------------------------------------------------------------------------ |
| Page navigation     | Moving to a distinct destination or substantial workflow                                         |
| Breadcrumbs         | Showing hierarchy and access to ancestor pages                                                   |
| Tabs                | Switching between related views within the same context                                          |
| Dropdown menu       | Revealing a compact set of contextual actions                                                    |
| Modal dialog        | Completing a focused interaction that requires temporary attention                               |
| Drawer              | Presenting supplementary navigation, filters, or contextual details while retaining page context |
| Confirmation dialog | Requesting explicit approval for a consequential action                                          |

Do not use overlays to replace ordinary page navigation or to contain workflows that would be clearer as dedicated pages.

Overlays must provide predictable dismissal behavior, keyboard access, and appropriate focus management.

## 8. Contextual Actions

Place actions close to the information or record they affect.

- Give each primary action a clear visual priority.
- Keep secondary actions available without competing with the main task.
- Group related actions consistently.
- Avoid displaying actions that are unavailable to the current user.
- Provide meaningful feedback after an action.
- Require explicit confirmation for consequential or destructive operations.

Hiding an action in the interface is not authorization. The backend must validate every protected operation.

## 9. Data Disclosure

Present essential information first and reveal secondary detail when it becomes relevant.

Use progressive disclosure for:

- Extended campaign information.
- Detailed transaction metadata.
- Beneficiary and case information.
- Administrative record details.
- Advanced filters and less frequently used settings.

Do not hide information that users need to make an informed financial or operational decision.

Sensitive beneficiary information and documents must only appear in authorized contexts. Avoid exposing private information in public pages, URLs, page previews, or notifications.

## 10. Feedback and Page States

Every data-driven page should account for its relevant states.

### Loading

- Use skeletons when the expected content structure is known.
- Use localized indicators for small asynchronous actions.
- Preserve surrounding page context during background updates.
- Never fabricate progress or imply that a payment has completed.

### Empty

Explain why the content is empty when that information is available.

Provide a relevant next action where appropriate, such as discovering campaigns or adjusting filters.

### Error

Explain what happened in clear language and offer a recovery action when possible.

Distinguish temporary failures, invalid input, unavailable services, and access restrictions.

### Success

Confirm completion only after receiving authoritative confirmation from the relevant operation.

Use persistent page feedback for important outcomes. A temporary toast alone is insufficient for consequential financial confirmation.

## 11. Responsive Behavior

Responsive behavior must preserve task usability, not merely visual similarity.

- Use the project's responsive foundations and design tokens.
- Do not introduce arbitrary component-specific breakpoints.
- Reorganize content when the available space changes.
- Preserve reading order and primary actions.
- Adapt tables, navigation, forms, and overlays deliberately.
- Ensure touch targets remain usable on touch-enabled Web devices.
- Avoid horizontal overflow except where a clearly bounded interaction requires it.

The Web experience on a phone remains a responsive Web experience; it must not imitate the native mobile application at the expense of Web usability.

## 12. Accessibility and Keyboard Interaction

All page compositions must preserve semantic structure and keyboard operability.

- Use meaningful heading hierarchy.
- Provide visible focus indicators.
- Maintain logical focus order.
- Support keyboard access to navigation, filters, menus, tables, and dialogs.
- Ensure overlays manage focus correctly.
- Associate validation messages with their relevant fields.
- Provide accessible names for icon-only actions.
- Do not communicate status through color alone.

When content updates dynamically, communicate important changes to assistive technologies without creating excessive announcements.

## 13. Localization

All patterns must work in both French and English.

- Use localized interface messages and labels.
- Allow text containers to accommodate different string lengths.
- Avoid fixed widths that truncate translated actions or headings.
- Format dates, numbers, and currency according to the selected locale.
- Preserve the distinction between localized display values and machine-readable values.
- Avoid embedding visible text in images or icons.

Test layouts with realistic French and English content, including longer labels, validation messages, and campaign titles.

## 14. Consistency Across Workspaces

Public, donor, frontline, and administrative pages should share the same foundational interaction principles.

Their information density and task priorities may differ:

- **Public:** discovery, understanding, and trust.
- **Donor:** contribution management, transaction history, and receipts.
- **Frontline:** beneficiary-related tasks, assignments, and operational records.
- **Administration:** monitoring, record management, filtering, and controlled actions.

Consistency means predictable behavior and shared foundations, not identical page layouts.

## 15. Boundaries

This document defines reusable Web composition and interaction patterns.

It does not define:

- Individual page or screen specifications.
- Business rules or workflow authorization.
- Backend routing, data fetching, or persistence.
- Component-level implementation APIs.
- Native mobile layouts or interaction patterns.
- Design token values or responsive breakpoint values.

Detailed page requirements belong in the screen specifications, while shared component behavior remains defined in the component documentation.
