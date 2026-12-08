# Color System

**Document:** `04-visual-foundations/color-system.md`  
**Status:** Approved  
**Version:** 1.1.0  
**Scope:** Web and native mobile applications  
**Color mode:** Light theme

## 1. Purpose

This document defines the official JoyFund color system.

It establishes:

- Primary brand colors and their tonal variations.
- Supporting brand and accent colors.
- Neutral colors for interface structure and content hierarchy.
- Interface backgrounds, surfaces, and text colors.
- Border colors and interactive states.
- Semantic colors for system feedback.
- Button and action color rules.
- Data visualization and campaign progress colors.
- Accessibility and contrast requirements.
- Rules for consistent color usage across web and native mobile.

All color values defined here are authoritative. Implementations must use these values through centralized design tokens rather than introducing arbitrary colors.

## 2. Color Identity

JoyFund's application identity is built around two equally important primary brand colors:

| Color         | Hex       | Role                                                                                  |
| ------------- | --------- | ------------------------------------------------------------------------------------- |
| JoyFund Green | `#237A50` | Primary brand color; life, care, solidarity, growth, and positive action.             |
| JoyFund Blue  | `#236FA6` | Primary brand color; trust, reliability, transparency, and institutional credibility. |

The palette is supported by three additional defining colors:

| Color      | Hex       | Role                                                                       |
| ---------- | --------- | -------------------------------------------------------------------------- |
| Deep Green | `#14532D` | Supporting brand color; depth, stronger emphasis, and dark green surfaces. |
| Warm Ivory | `#F7F6F1` | Main application background; warmth and visual comfort.                    |
| Warm Amber | `#E5A93D` | Secondary brand accent; selective emphasis and highlights.                 |

Green and blue are both primary colors. Neither may be treated as merely an accent or replaced by the other.

The existing JoyFund identity must remain recognizable across the website, web application, and native mobile application.

### 2.1 Primary Green Usage

JoyFund Green is used for:

- Primary contribution and donation actions where appropriate.
- Positive brand emphasis.
- Selected navigation states.
- Campaign progress indicators.
- Brand identification elements.
- Important interactive elements and selected states.
- Positive actions and confirmed success states where semantic meaning permits.

Green should remain recognizable without being applied indiscriminately to every interface element.

### 2.2 Primary Blue Usage

JoyFund Blue is used for:

- Primary brand actions where blue is appropriate.
- Navigation and interactive emphasis.
- Links and informational highlights.
- Trust-related interface elements.
- Selected controls and focus indicators.
- Data visualization and supporting graphics.
- Informational feedback where semantic meaning permits.

Blue must have a visible and meaningful presence throughout the application. It must not be reduced to occasional decorative details.

### 2.3 Deep Green Usage

Deep Green is retained as a supporting brand color.

Use it for:

- High-emphasis headings and selected brand areas.
- Dark green surfaces.
- Stronger green tonal contrast.
- Selected navigation and visual anchors.
- Darker green interaction states where appropriate.

Deep Green must not replace JoyFund Green as the primary green reference.

### 2.4 Warm Ivory Usage

Warm Ivory is the default page-level background.

Use it for:

- Main application backgrounds.
- Large content areas.
- Page-level visual composition.
- Establishing visual separation between the page and white content surfaces.

White remains the primary content surface color.

### 2.5 Warm Amber Usage

Warm Amber is a secondary brand accent.

Use it for:

- Selective visual emphasis.
- Small decorative brand details.
- Important highlights.
- Secondary editorial and campaign accents.
- Selected supporting graphical elements.

Amber must not:

- Replace green or blue as a primary action color.
- Become a default status indicator.
- Compete with the two primary brand colors.
- Be used excessively across a screen.

## 3. Neutral Color Palette

Neutral colors provide the foundation for content hierarchy, interface structure, and visual separation.

| Token         | Hex       | Intended use                                           |
| ------------- | --------- | ------------------------------------------------------ |
| `neutral.950` | `#1F2926` | Primary text and high-emphasis content.                |
| `neutral.800` | `#3D4943` | Secondary headings and emphasized supporting content.  |
| `neutral.700` | `#5D6964` | Secondary text and descriptions.                       |
| `neutral.600` | `#68736D` | Supporting text and metadata.                          |
| `neutral.500` | `#8A948E` | Non-essential visual elements and decorative icons.    |
| `neutral.400` | `#AEBBB2` | Stronger borders and control outlines.                 |
| `neutral.300` | `#DCE2DC` | Standard borders and separators.                       |
| `neutral.100` | `#F0F1EC` | Secondary surfaces and subtle section backgrounds.     |
| `neutral.0`   | `#FFFFFF` | Cards, dialogs, inputs, and elevated content surfaces. |

`neutral.500` is not approved for normal-size text on light surfaces because it does not provide sufficient contrast.

Neutral colors should carry most of the interface structure. Green and blue provide brand identity and purposeful emphasis rather than filling every surface.

## 4. Brand Color Scales

The primary green and blue each have a defined tonal scale.

These scales are centralized and must be reused across the application.

| Shade | Green     | Blue      |
| ----- | --------- | --------- |
| 50    | `#EFF8F2` | `#EFF6FB` |
| 100   | `#DCEFE2` | `#DCEAF5` |
| 200   | `#B9DEC7` | `#B9D5EA` |
| 300   | `#8FC7A5` | `#8CB9D9` |
| 400   | `#5BAA7C` | `#5899C3` |
| 500   | `#237A50` | `#236FA6` |
| 600   | `#1E6843` | `#1D5F90` |
| 700   | `#195638` | `#194F78` |
| 800   | `#14532D` | `#153F61` |
| 900   | `#0D3B20` | `#102F49` |

The corresponding token structure is:

- `brand.green-50` through `brand.green-900`
- `brand.blue-50` through `brand.blue-900`

The primary references are:

- `brand.green`: `#237A50`
- `brand.blue`: `#236FA6`
- `brand.green-dark`: `#14532D`

Shade 500 represents the primary reference for each color. The other shades support interaction states, surfaces, borders, illustrations, and accessible combinations.

Do not create independent shades inside individual components.

## 5. Supporting Brand Colors

Supporting colors enrich the interface without competing with green and blue.

| Token                  | Hex       | Purpose                                  |
| ---------------------- | --------- | ---------------------------------------- |
| `brand.warm-highlight` | `#E8B85C` | Restrained warmth and selected emphasis. |
| `brand.warm-surface`   | `#FBF7EF` | Warm contextual surfaces.                |
| `brand.neutral-dark`   | `#24332C` | Strong neutral text and visual anchors.  |
| `brand.accent`         | `#E5A93D` | Official amber brand accent.             |
| `brand.accent-subtle`  | `#FFF4DD` | Soft amber backgrounds.                  |

`brand.accent` is the canonical amber reference. `brand.warm-highlight` is a supporting tonal variation for limited visual applications.

The two warm surface references serve different purposes:

- `brand.warm-surface` is a subtle warm supporting surface.
- `brand.accent-subtle` is specifically associated with amber emphasis.

Warm tones must remain secondary. They must not become additional primary brand colors.

## 6. Interface Surface Colors

The following surface roles are mandatory.

| Token                | Hex       | Usage                                             |
| -------------------- | --------- | ------------------------------------------------- |
| `surface.page`       | `#F7F6F1` | Default page and screen background.               |
| `surface.primary`    | `#FFFFFF` | Main content surfaces and input backgrounds.      |
| `surface.secondary`  | `#F0F1EC` | Secondary content areas.                          |
| `surface.brand`      | `#EFF8F2` | Subtle green brand-related surfaces.              |
| `surface.brand-blue` | `#EFF6FB` | Subtle blue brand-related surfaces.               |
| `surface.accent`     | `#FFF4DD` | Selective amber backgrounds.                      |
| `surface.inverse`    | `#1F2926` | Dark surfaces requiring light foreground content. |

White surfaces should be used purposefully to establish content hierarchy against the ivory page background.

Do not place every piece of content inside an individual white card. Use page sections, spacing, separators, and typography where these provide a clearer structure.

Brand and accent surfaces must remain subtle. They should not make the interface visually saturated or reduce content readability.

## 7. Text Colors

Text colors define the content hierarchy and must be used consistently.

| Token             | Hex       | Usage                                                           |
| ----------------- | --------- | --------------------------------------------------------------- |
| `text.primary`    | `#1F2926` | Main content, headings, and important information.              |
| `text.secondary`  | `#5D6964` | Supporting descriptions and secondary content.                  |
| `text.muted`      | `#68736D` | Metadata and less prominent readable text.                      |
| `text.inverse`    | `#FFFFFF` | Text on sufficiently dark backgrounds.                          |
| `text.brand`      | `#237A50` | Green brand-related links and interactive text.                 |
| `text.brand-blue` | `#236FA6` | Blue brand-related links and interactive text.                  |
| `text.disabled`   | `#8A948E` | Disabled labels and controls, subject to contrast requirements. |

Text usage rules:

- Primary text must carry the strongest content hierarchy.
- Secondary text must remain comfortably readable.
- Muted text is reserved for less prominent information that remains necessary to understand the interface.
- Brand text colors must be used only on backgrounds where they meet contrast requirements.
- Inverse text must be used only on sufficiently dark backgrounds.

Disabled content must remain distinguishable without making essential instructions unreadable.

`text.disabled` must not be used for essential content when its contrast is insufficient.

## 8. Borders and Interactive States

Border colors establish component boundaries, separation, validation feedback, and focus.

| Token            | Hex       | Usage                                        |
| ---------------- | --------- | -------------------------------------------- |
| `border.default` | `#DCE2DC` | Standard component borders and separators.   |
| `border.strong`  | `#AEBBB2` | Emphasized outlines and stronger separation. |
| `border.focus`   | `#236FA6` | Keyboard and accessibility focus indication. |
| `border.error`   | `#B33A3A` | Invalid fields and error-related borders.    |
| `border.success` | `#237A50` | Success-related outlines where necessary.    |

Interactive controls must have clearly distinguishable states:

| State    | Expected treatment                                                |
| -------- | ----------------------------------------------------------------- |
| Default  | Standard border and surface.                                      |
| Hover    | Clear visual emphasis on supported web interfaces.                |
| Focus    | Visible focus indicator with sufficient contrast.                 |
| Pressed  | Stronger interactive emphasis.                                    |
| Selected | Distinct background, border, or selection indicator.              |
| Disabled | Reduced emphasis without implying availability.                   |
| Error    | Error border and associated error feedback.                       |
| Success  | Success border only where a confirmed positive state requires it. |

Focus must not be communicated through color alone. Use a visible focus indicator with sufficient contrast and clear geometry.

The same state meanings must apply on web and native mobile, even when their visual representation differs.

## 9. Semantic Colors

Semantic colors communicate system meaning. They must not be confused with decorative brand colors.

| Semantic role | Foreground | Background | Border    |
| ------------- | ---------- | ---------- | --------- |
| Success       | `#237A50`  | `#EAF5EE`  | `#B8DCC4` |
| Warning       | `#98600C`  | `#FFF4DD`  | `#EBD29B` |
| Error         | `#B33A3A`  | `#FCEEEE`  | `#E8BDBD` |
| Information   | `#28658A`  | `#EAF2F8`  | `#B9D0E2` |

Rules:

- Success communicates a confirmed positive outcome.
- Warning communicates a condition requiring attention.
- Error communicates an unsuccessful operation or important problem.
- Information communicates neutral guidance or updates.

Semantic colors must be used consistently across alerts, notifications, status indicators, and feedback components.

Green and blue are also brand colors. Their semantic meaning must therefore come from the component context and accompanying text, not color alone.

Never use green to indicate payment success before authoritative confirmation.

Pending and unknown states must not be represented as success. Their presentation must use the appropriate neutral or informational treatment until an authoritative outcome is available.

## 10. Button Color Rules

Button colors establish action hierarchy.

| Button type           | Background | Text      |
| --------------------- | ---------- | --------- |
| Primary Green         | `#237A50`  | `#FFFFFF` |
| Primary Blue          | `#236FA6`  | `#FFFFFF` |
| Primary Green hover   | `#1E6843`  | `#FFFFFF` |
| Primary Blue hover    | `#1D5F90`  | `#FFFFFF` |
| Primary Green pressed | `#195638`  | `#FFFFFF` |
| Primary Blue pressed  | `#194F78`  | `#FFFFFF` |
| Secondary             | `#FFFFFF`  | `#237A50` |
| Secondary border      | `#AEBBB2`  | —         |
| Blue secondary        | `#FFFFFF`  | `#236FA6` |
| Accent                | `#E5A93D`  | `#1F2926` |
| Destructive           | `#B33A3A`  | `#FFFFFF` |

Rules:

- Primary buttons must represent the most important available action in a given context.
- Green and blue are both approved primary action colors.
- Do not place two equally prominent primary actions together without a clear action hierarchy.
- Secondary buttons must remain visually subordinate.
- Amber buttons may be used for deliberately selected secondary emphasis, but must not become a competing primary action.
- Destructive actions must use the semantic danger treatment.
- Disabled button styling must remain understandable and must not imply that an action is available.
- Button text and background combinations must meet applicable contrast requirements.

A component must use the appropriate primary color according to its context and approved screen specification. It must not choose a new primary color independently.

## 11. Data Visualization and Campaign Progress

Color usage in data visualization must prioritize accurate interpretation.

Rules:

- Use JoyFund Green for the primary campaign progress indicator.
- Use JoyFund Blue for a distinct supporting series or comparison when appropriate.
- Use neutral colors for unfilled progress tracks.
- Use semantic colors only when the data itself has a corresponding semantic meaning.
- Use additional distinguishable colors only when multiple data series require them.
- Do not use red and green as the sole distinction between data categories.
- Provide labels or numerical values alongside important visual indicators.
- Do not imply campaign success or impact through decorative color treatment.

Campaign progress must reflect actual verified data, not visual estimates.

Charts and operational metrics must remain understandable through labels, values, legends, and other non-color indicators.

## 12. Color Distribution and Composition

The interface must remain visually balanced.

Recommended distribution:

- **Neutral colors:** Main structural foundation.
- **Green:** Primary positive brand expression and contribution emphasis.
- **Blue:** Primary trust, navigation, and informational expression.
- **Deep green:** Strong emphasis and visual depth.
- **Supporting warm tones:** Limited highlights and contextual surfaces.
- **Semantic colors:** Reserved for their corresponding functional meanings.

These proportions are qualitative design guidance, not fixed percentage requirements.

Neither green nor blue should dominate every screen. Their balance must respond to the purpose and content of each interface.

Do not introduce a third dominant color through excessive use of amber or semantic colors.

## 13. Accessibility Requirements

All color combinations must meet WCAG 2.2 AA contrast requirements.

Minimum contrast:

- Normal text: 4.5:1.
- Large text: 3:1.
- Essential interface components and visual state indicators: 3:1 against adjacent colors where applicable.

Approved primary combinations include:

- White text on JoyFund Green.
- White text on JoyFund Blue.
- White text on Deep Green.
- Primary text on Warm Ivory.
- Secondary text on White.
- Primary text on Warm Amber.

Warm Amber must not be used with white text for normal interface labels.

Additional requirements:

- Do not assume every brand shade is suitable for white text.
- Validate foreground and background combinations before implementation.
- Use darker tonal variants when required for text contrast.
- Do not communicate success, warning, failure, selection, or focus through color alone.
- Preserve visible focus indicators.
- Test disabled and muted states for practical legibility.
- Check both web and native mobile implementations.
- Consider opacity, overlays, borders, and actual rendered component states when testing contrast.

The palette defines available colors; approved combinations must be validated separately.

## 14. Cross-Platform Color Consistency

The same semantic color roles and approved values must be used across web and native mobile.

Platform implementations may adapt:

- Surface composition.
- System navigation appearance.
- Native control presentation.
- Status bar and system UI integration.
- Platform-specific focus and interaction presentation.

They must not independently redefine the meaning or value of brand and semantic colors.

The color system must be implemented through centralized tokens and mapped to platform-specific variables where required.

Web and native mobile must remain visually recognizable as JoyFund products even when their layouts and interaction patterns differ.

## 15. Color Usage Restrictions

The following are prohibited in the standard JoyFund interface:

- Arbitrary HEX values introduced directly inside components.
- Unapproved brand color variants.
- Decorative gradients without an explicit functional or communication purpose.
- Excessive use of amber.
- Semantic colors used as decorative branding.
- Low-contrast text on colored backgrounds.
- Color-only status communication.
- Inconsistent status colors between web and mobile.
- Using primary green or blue interchangeably with semantic colors without considering their meaning.
- Introducing additional dominant colors without approval.

Any exception must be justified and approved through design-system governance.

## 16. Implementation Requirements

All implementations must reference the semantic roles defined in this document.

### 16.1 Required Token Groups

The color token implementation must include:

- Primary brand colors.
- Green and blue tonal scales.
- Supporting brand colors.
- Neutral palette.
- Interface surfaces.
- Text colors.
- Border colors.
- Semantic foreground, background, and border colors.
- Interactive states.
- Button color mappings.
- Data visualization references.
- Accessibility-related mappings.
- Platform-specific mappings where required.

### 16.2 Canonical Token Naming

Suggested token naming:

**Brand**

- `brand.green`
- `brand.blue`
- `brand.green-dark`
- `brand.green-50` through `brand.green-900`
- `brand.blue-50` through `brand.blue-900`
- `brand.warm-highlight`
- `brand.warm-surface`
- `brand.neutral-dark`
- `brand.accent`
- `brand.accent-subtle`

**Surfaces**

- `surface.page`
- `surface.primary`
- `surface.secondary`
- `surface.brand`
- `surface.brand-blue`
- `surface.accent`
- `surface.inverse`

**Text**

- `text.primary`
- `text.secondary`
- `text.muted`
- `text.inverse`
- `text.brand`
- `text.brand-blue`
- `text.disabled`

**Borders**

- `border.default`
- `border.strong`
- `border.focus`
- `border.error`
- `border.success`

**Semantic status**

- `status.success`
- `status.warning`
- `status.error`
- `status.info`

Each semantic status must expose the corresponding foreground, background, and border references.

**Buttons and interaction**

- Primary green and blue variants.
- Hover and pressed variants.
- Secondary and accent variants.
- Destructive and disabled variants.
- Focus and selected states.

### 16.3 Token Architecture

Primitive color values must be defined once.

Semantic tokens must reference approved primitives rather than duplicate HEX values unnecessarily.

Component implementations must consume semantic roles rather than selecting arbitrary primitive values.

The actual implementation format and token hierarchy are defined in `05-design-tokens/token-architecture.md`.

Detailed token files are maintained in:

- `05-design-tokens/primitives/colors.json`
- `05-design-tokens/semantic/colors.json`
- `05-design-tokens/semantic/surfaces.json`
- `05-design-tokens/semantic/borders.json`
- `05-design-tokens/semantic/states.json`
- `05-design-tokens/semantic/accessibility.json`
- `05-design-tokens/platform/web.json`
- `05-design-tokens/platform/mobile.json`

Do not duplicate color values in individual components when a corresponding token exists.

## 17. Acceptance Criteria

The color system is ready for implementation when:

- Green and blue are both implemented as primary brand colors.
- Deep green is retained as an approved supporting color.
- Warm Ivory remains the main page background.
- Warm Amber remains a secondary accent.
- Brand tonal scales are centralized.
- Neutral colors support the required content hierarchy.
- Surface colors are explicitly defined.
- Text colors have clear semantic roles.
- Border colors cover default, strong, focus, error, and success states.
- Semantic colors define foreground, background, and border values.
- Button types and interactive states use approved color mappings.
- Campaign progress and data visualization follow the defined rules.
- Contrast requirements are validated for actual component combinations.
- Web and mobile use consistent color meanings.
- Status and data visualizations remain understandable without color alone.
- No arbitrary component-level colors replace existing tokens.

## 18. Color Governance

Changes to the official primary colors or semantic meanings require explicit design-system approval.

The following rules apply:

- Green and blue remain the two primary brand colors.
- Deep green remains part of the approved supporting palette.
- Warm Ivory remains the main page background.
- Warm Amber remains the secondary brand accent.
- Semantic colors retain their functional meanings.
- New colors must have a documented purpose.
- Existing token references must be updated when an approved color changes.
- Web and mobile must receive compatible updates.
- Contrast implications must be reviewed before approving a color change.

A component must not introduce a new brand color independently.

## 19. Versioning

This document defines the approved JoyFund color system for design-system version 1.1.0.

Version 1.1.0 establishes green and blue as the two primary brand colors while retaining the supporting color system and interface specifications.

Changes to primary brand colors, semantic meanings, established contrast pairings, or mandatory interface roles require a documented design-system decision and review of their impact on existing components and platform implementations.

**End of document.**
