# Typography

**Status:** Proposed  
**Version:** 1.0.0  
**Scope:** Web application and native mobile application  
**Platforms:** Responsive web, iOS and Android

## 1. Purpose

This document defines JoyFund's typography system, including typeface selection, hierarchy, sizing, weights, line heights, text spacing, and platform-specific application.

Typography must support a trustworthy, human-centered, accessible experience. It must remain readable across devices, languages, content lengths, and user roles.

This document is the canonical reference for typography decisions. Components and screens must use the defined typographic tokens rather than introducing arbitrary font values.

## 2. Typographic direction

JoyFund uses a **clear, contemporary, human-centered sans-serif system with restrained editorial expression**.

The typographic direction must communicate:

- Trustworthiness and institutional credibility.
- Human warmth without appearing informal.
- Clarity and readability across long and short content.
- Strong information hierarchy.
- Consistency across web and mobile.
- Accessibility for users with different reading abilities.

Typography must support the content rather than compete with it. Decorative typefaces, exaggerated display styles, and unnecessary typographic variation are not part of the visual identity.

## 3. Typeface system

### 3.1 Primary typeface: Inter

**Inter is the primary typeface for JoyFund.**

It is used for all functional interface content, including:

- Navigation and menus.
- Buttons and interactive controls.
- Forms, labels, helper text, and validation messages.
- Campaign titles and descriptions.
- Donation amounts and financial information.
- Dashboards, tables, and data visualizations.
- Notifications, status messages, and system feedback.
- Long-form informational content.

Inter provides a consistent, neutral, highly legible foundation across web and mobile interfaces.

### 3.2 Editorial typeface: Source Serif 4

**Source Serif 4 is the secondary editorial typeface.**

Its use is intentionally limited to selected editorial contexts:

- Major public-facing campaign headlines.
- Large introductory statements on editorial pages.
- Selected storytelling and institutional communication headings.

It must not be used for forms, navigation, buttons, dashboards, financial information, dense data, or operational content.

Source Serif 4 is an expressive accent, not a second general-purpose interface font.

### 3.3 Typeface restrictions

The following rules apply:

- Do not introduce additional typefaces without an approved design-system change.
- Do not use decorative, handwritten, script, or display fonts.
- Do not use Source Serif 4 to create visual variety inside functional screens.
- Do not use font substitution as a way to distinguish user roles.
- Do not use system-dependent font choices as the primary visual implementation.
- Do not rely on synthetic font weights when the corresponding font file is available.

### 3.4 Font loading and fallback

Both typefaces must be loaded from approved, version-controlled font assets or an approved font delivery source.

Preferred implementation:

- Inter: variable font where supported.
- Source Serif 4: regular and semibold weights where needed.
- Use WOFF2 for web delivery.
- Bundle approved font assets with native applications where appropriate.
- Avoid unnecessary external font requests during critical donation and payment flows.

Fallback stacks:

**Interface**
`Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`

**Editorial**
`"Source Serif 4", Georgia, serif`

If a font fails to load, the fallback must preserve readable text, layout stability, and functional usability.

## 4. Font weights

JoyFund uses a restricted weight scale to preserve hierarchy and avoid unnecessary visual complexity.

| Token                  | Weight | Primary use                             |
| ---------------------- | -----: | --------------------------------------- |
| `font-weight-regular`  |    400 | Body text, descriptions, form values    |
| `font-weight-medium`   |    500 | Navigation, labels, supporting emphasis |
| `font-weight-semibold` |    600 | Headings, buttons, important values     |
| `font-weight-bold`     |    700 | Major headings and strong emphasis      |

Rules:

- Regular is the default body weight.
- Medium is used for moderate emphasis, not entire paragraphs.
- Semibold establishes most interface hierarchy.
- Bold is reserved for prominent headings and selected high-emphasis content.
- Avoid weights below 400 for essential interface text.
- Avoid using bold styling on long passages.

Source Serif 4 is limited to regular and semibold editorial usage.

## 5. Type scale

The following scale is the canonical starting point for JoyFund's typography implementation.

### 5.1 Web typography

| Token            | Size | Line height | Weight | Intended use                                 |
| ---------------- | ---: | ----------: | -----: | -------------------------------------------- |
| `web-display-xl` | 48px |        1.15 |    600 | Exceptional landing-page headlines           |
| `web-display-lg` | 40px |         1.2 |    600 | Main editorial headlines                     |
| `web-h1`         | 36px |         1.2 |    600 | Primary page headings                        |
| `web-h2`         | 28px |        1.25 |    600 | Major content sections                       |
| `web-h3`         | 22px |         1.3 |    600 | Subsections                                  |
| `web-h4`         | 18px |        1.35 |    600 | Component and panel headings                 |
| `web-body-lg`    | 18px |         1.6 |    400 | Introductory and prominent body text         |
| `web-body`       | 16px |         1.5 |    400 | Default interface and reading text           |
| `web-body-sm`    | 14px |         1.5 |    400 | Supporting information and secondary content |
| `web-label`      | 14px |         1.4 |    500 | Form labels and control descriptions         |
| `web-caption`    | 12px |         1.4 |    400 | Metadata and supplementary information       |
| `web-overline`   | 12px |         1.3 |    600 | Short uppercase section identifiers          |

The 48px display size is reserved for exceptional editorial layouts. It must not become the default heading size across the application.

### 5.2 Native mobile typography

| Token            | Size | Line height | Weight | Intended use                       |
| ---------------- | ---: | ----------: | -----: | ---------------------------------- |
| `mobile-display` | 34px |         1.2 |    600 | Selected introductory screens      |
| `mobile-h1`      | 30px |         1.2 |    600 | Screen titles                      |
| `mobile-h2`      | 24px |        1.25 |    600 | Main sections                      |
| `mobile-h3`      | 20px |         1.3 |    600 | Subsections                        |
| `mobile-h4`      | 17px |        1.35 |    600 | Component headings                 |
| `mobile-body-lg` | 17px |         1.5 |    400 | Prominent supporting text          |
| `mobile-body`    | 16px |         1.5 |    400 | Default reading and interface text |
| `mobile-body-sm` | 14px |        1.45 |    400 | Supporting content                 |
| `mobile-label`   | 14px |        1.35 |    500 | Form labels and controls           |
| `mobile-caption` | 12px |         1.4 |    400 | Supplementary metadata             |

Mobile interfaces must not simply shrink desktop typography. Their hierarchy must be adapted to smaller screens, shorter attention windows, and task-oriented interaction.

Essential instructions, payment information, form labels, and error messages must remain comfortably readable.

## 6. Semantic typography roles

Components must use semantic typography roles rather than selecting sizes independently.

| Semantic role      | Recommended token                                        |
| ------------------ | -------------------------------------------------------- |
| Page title         | `web-h1` / `mobile-h1`                                   |
| Section heading    | `web-h2` / `mobile-h2`                                   |
| Subsection heading | `web-h3` / `mobile-h3`                                   |
| Component heading  | `web-h4` / `mobile-h4`                                   |
| Main body          | `web-body` / `mobile-body`                               |
| Introductory text  | `web-body-lg` / `mobile-body-lg`                         |
| Supporting text    | `web-body-sm` / `mobile-body-sm`                         |
| Form label         | `web-label` / `mobile-label`                             |
| Metadata           | `web-caption` / `mobile-caption`                         |
| Editorial headline | `web-display-lg` or `web-display-xl` with Source Serif 4 |

Semantic roles must remain consistent across screens. A page title must not change its typographic role simply because its visual container is different.

## 7. Editorial typography

Editorial typography is used selectively to give JoyFund's public-facing experience a recognizable voice.

Appropriate contexts include:

- Homepage hero statements.
- Major campaign storytelling headlines.
- Selected institutional or impact storytelling pages.

Implementation rules:

- Use Source Serif 4 for the headline only.
- Keep supporting paragraphs in Inter.
- Maintain strong contrast between text and background.
- Avoid placing long paragraphs in the editorial typeface.
- Do not use editorial typography inside dense dashboards or operational workflows.
- Do not use it as a substitute for a clear information hierarchy.

Editorial typography must remain subordinate to content clarity.

## 8. Line length and paragraph structure

Text must be structured for comfortable reading.

### Web

- Long-form reading content should generally target 60–75 characters per line.
- Introductory paragraphs should remain shorter than the main reading column.
- Avoid full-width paragraphs on large desktop screens.
- Use paragraph spacing to distinguish separate ideas.
- Do not use manual line breaks to force a visual composition when responsive wrapping can achieve the same result.

### Mobile

- Text must wrap naturally within the available content width.
- Avoid fixed-width text containers that cause clipping.
- Do not force line breaks in translated content.
- Break long content into meaningful paragraphs and sections.
- Keep important instructions close to the action they explain.

## 9. Localization and multilingual typography

JoyFund supports French and English at launch.

Both languages must use the same typography system and preserve the same semantic hierarchy.

Implementation requirements:

- Use fonts with complete Latin character coverage, including French accented characters.
- Preserve correct rendering of `é`, `è`, `ê`, `à`, `ù`, `ç`, `œ`, and other supported characters.
- Never replace accented characters with unaccented alternatives for layout convenience.
- Allow translated text to wrap naturally.
- Do not assume that French and English strings have identical lengths.
- Avoid fixed-height text containers that can clip translated content.
- Do not use uppercase styling on long translated sentences.
- Use locale-aware formatting for dates, numbers, and monetary values.

The typography system must accommodate future language expansion without requiring a new visual hierarchy.

## 10. Financial and numerical typography

Financial information requires exceptional clarity.

This applies to:

- Donation amounts.
- Campaign funding targets.
- Amounts collected.
- Contribution frequency.
- Transaction references.
- Payment summaries.
- Recurring contribution details.

Rules:

- Use Inter for all financial values.
- Use semibold for primary amounts and regular or medium for supporting values.
- Keep currency identifiers visible and unambiguous.
- Do not use decorative typefaces for monetary information.
- Do not communicate financial status through font weight alone.
- Align comparable numerical values consistently in tables and dashboards.
- Use tabular numerals where supported for values that must align.

Recommended implementation property:

`font-variant-numeric: tabular-nums;`

Apply tabular numerals to financial amounts, counters, transaction data, and other aligned numerical columns. Do not force tabular numerals on ordinary prose.

## 11. Accessibility requirements

Typography must support WCAG 2.2 AA accessibility objectives.

Requirements:

- Body text must remain readable without requiring zoom or horizontal scrolling in ordinary layouts.
- Essential content must not rely on small caption-sized text.
- Text must preserve sufficient contrast against its background.
- Meaning must never depend on font size, weight, or capitalization alone.
- Users must be able to increase text size through supported platform accessibility settings.
- Text resizing must not cause clipping, overlap, or loss of functionality.
- Avoid long passages in uppercase.
- Avoid justified text alignment for long reading content.
- Preserve adequate line height and paragraph separation.
- Do not use letter spacing that makes ordinary reading difficult.

The interface must tolerate user text scaling and platform accessibility settings without hiding essential controls or content.

## 12. Platform implementation rules

### Web application

- Implement typography through centralized CSS variables or the approved token architecture.
- Use semantic HTML headings in a logical document order.
- Use responsive typography tokens rather than arbitrary per-page values.
- Preserve browser text zoom and user accessibility preferences.
- Avoid fixed heights on text-bearing components.
- Use the same semantic roles across public pages, donor dashboards, and administrative screens.

### Native mobile application

- Use the same approved typefaces and semantic hierarchy.
- Respect iOS Dynamic Type and Android font scaling where supported by the chosen implementation.
- Allow content containers to grow with scaled text.
- Avoid truncating essential instructions, labels, and payment details.
- Use platform-appropriate text rendering and accessibility APIs.
- Keep typography consistent without forcing web-specific dimensions onto native screens.

### Shared design tokens

The typography system must expose platform-aware semantic tokens.

Recommended token structure:

- `font.family.interface`
- `font.family.editorial`
- `font.weight.regular`
- `font.weight.medium`
- `font.weight.semibold`
- `font.weight.bold`
- `font.size.*`
- `font.line-height.*`
- `font.letter-spacing.*`

Platform-specific values must be defined under the corresponding web or mobile token namespace.

Components must consume semantic tokens, not duplicate raw values.

## 13. Prohibited practices

The following are not permitted without an approved design-system change:

- Introducing unapproved font families.
- Using arbitrary font sizes or weights in individual components.
- Using oversized headings to compensate for weak layout hierarchy.
- Using multiple typefaces within the same functional interface.
- Using very small text for important information.
- Using uppercase text for long descriptions or instructions.
- Using fixed-height containers that clip text.
- Using typography as the only indicator of status or importance.
- Applying decorative letter spacing to ordinary interface text.
- Using different typography systems for different user roles.

## 14. Implementation acceptance criteria

A typography implementation is compliant when:

1. Inter is used for all functional interface content.
2. Source Serif 4 is restricted to approved editorial contexts.
3. All typography roles map to centralized design tokens.
4. Web and mobile use their respective defined type scales.
5. French and English content render correctly, including accented characters.
6. Text wraps without clipping across supported screen sizes.
7. Financial values use consistent numerical formatting.
8. User text scaling does not remove access to essential content or actions.
9. Text contrast meets the applicable accessibility requirements.
10. No unapproved typeface, size, or weight is introduced in individual screens.

## 15. Relationship to other documents

This document defines typography decisions only.

- `visual-identity.md` defines the overall visual direction and brand expression.
- `color-system.md` defines text, surface, border, and semantic colors.
- `spacing-and-layout.md` defines spatial relationships and layout spacing.
- `grid-and-breakpoints.md` defines responsive layout behavior.
- `token-architecture.md` defines how typography tokens are structured and consumed.
- Component and screen specifications define where semantic typography roles are applied.

If a component requires a typographic exception, it must be justified by a specific usability or content requirement and reviewed through design-system governance.
