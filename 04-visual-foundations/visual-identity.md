# Visual Identity

**Document:** `04-visual-foundations/visual-identity.md`  
**Status:** Proposed  
**Version:** 1.0.0  
**Scope:** Web and native mobile applications

## 1. Purpose

This document defines the visual identity principles that guide the design and implementation of JoyFund's interfaces.

It establishes:

- The intended visual character of the product.
- The relationship between brand identity and interface design.
- Rules for consistent brand expression across web and mobile.
- The use of brand assets and visual elements.
- Boundaries between established identity decisions and elements awaiting validation.

This document defines the visual direction, not the final color palette, typography scale, spacing system, or component styling. Those are specified in their respective foundation documents.

## 2. Brand Expression

JoyFund's interface must communicate five essential qualities:

| Quality        | Visual expression                                                                                     |
| -------------- | ----------------------------------------------------------------------------------------------------- |
| Trustworthy    | Clear hierarchy, consistent layouts, restrained decoration, and transparent information presentation. |
| Human-centered | Authentic photography, respectful language, and approachable visual communication.                    |
| Dignified      | Respectful representation of donors, beneficiaries, institutions, and frontline workers.              |
| Clear          | Readable typography, purposeful spacing, and easily identifiable actions.                             |
| Contemporary   | A refined, functional interface that feels current without depending on short-lived visual trends.    |

The visual identity must support the platform's social mission without making the interface feel like a promotional campaign or a generic financial application.

## 3. Visual Direction

### 3.1 Overall Direction

JoyFund should adopt a human-centered, editorial, and institutionally credible visual direction.

The interface should prioritize:

- Strong content hierarchy.
- Clear separation between information and actions.
- Purposeful use of photography.
- Restrained decorative elements.
- Consistent alignment and spacing.
- Readable content at different screen sizes.
- Functional rather than ornamental components.

The design must feel intentional and recognizable without introducing unnecessary visual complexity.

### 3.2 Visual Restraint

The following practices should be avoided unless a specific design requirement justifies them:

- Excessive rounded cards and nested containers.
- Decorative gradients without a clear purpose.
- Heavy shadows used to separate every element.
- Excessive use of accent colors.
- Unnecessary borders around every content section.
- Generic illustrations that do not communicate meaningful information.
- Decorative icons replacing clear text labels.
- Repeated visual patterns that make unrelated content appear identical.

Visual consistency should come from a coherent design system, not from applying the same card or layout to every section.

## 4. Brand and Interface Relationship

The brand identity and interface design serve related but different purposes.

**Brand identity** establishes recognition through approved brand assets and visual characteristics.

**Interface design** organizes information and interactions so users can complete tasks effectively.

Implementation requirements:

- Brand elements must remain consistent with approved assets.
- Functional interface colors must follow semantic design tokens.
- Typography must support both brand expression and content readability.
- Components must prioritize usability over decorative brand treatments.
- Brand styling must not compromise accessibility or interaction clarity.

The interface must not introduce unofficial logo variants, arbitrary brand colors, or alternative typography systems.

## 5. Logo and Brand Assets

The official JoyFund logo and approved brand assets are the authoritative references for brand representation.

Requirements:

- Use approved logo files from `14-assets/brand/` or `14-assets/logos/`.
- Preserve original proportions and aspect ratio.
- Do not stretch, distort, recolor, or reconstruct the logo without approval.
- Maintain sufficient clear space around the logo.
- Use a suitable logo variant for the background on which it appears.
- Preserve legibility at small sizes.
- Do not use the logo as a decorative background element.

If a required asset or variant is unavailable, use an approved alternative or raise an asset requirement. Do not create an unofficial replacement.

The exact logo variants, clear-space measurements, and minimum sizes must be documented after the available brand assets have been inspected.

## 6. Photography and Human Representation

Photography is an important part of JoyFund's human-centered identity.

Visual content should:

- Represent people with dignity and respect.
- Reflect authentic contexts rather than staged representations of suffering.
- Avoid manipulative emotional imagery.
- Respect the privacy and consent of identifiable individuals.
- Support the actual context of the campaign or communication.
- Maintain appropriate image quality and composition.

Beneficiaries must not be reduced to visual symbols of poverty, vulnerability, or distress.

Photography must not reveal confidential medical information, private documents, or other sensitive details.

Specific image selection, cropping, treatment, and usage rules are defined in `imagery-and-photography.md`.

## 7. Cross-Platform Identity

The visual identity must remain recognizable across the web application and native mobile application.

Shared elements include:

- Approved brand assets.
- Core brand characteristics.
- Semantic color meanings.
- Typography principles.
- Iconography conventions.
- Visual accessibility requirements.

However, platform implementations must respect their different usage contexts.

**Web**

- Supports richer information presentation.
- Can use broader layouts and more complex content hierarchies.
- Must maintain a clear visual relationship between public, donor, and operational areas.

**Native mobile**

- Prioritizes task completion and immediate comprehension.
- Uses platform-appropriate navigation and interaction conventions.
- Must preserve brand recognition without forcing desktop-oriented layouts into small screens.

Consistency means shared visual identity, not identical interface composition.

## 8. Visual Hierarchy and Composition

Every screen must establish a clear hierarchy between:

1. Page or screen purpose.
2. Primary content.
3. Important contextual information.
4. Primary user action.
5. Secondary information and actions.

The hierarchy must be visible through deliberate typography, spacing, alignment, contrast, and component placement.

Avoid competing primary actions and excessive visual emphasis.

Campaign information, donation amounts, progress indicators, and operational statuses must remain easy to distinguish.

## 9. Visual Accessibility

Brand expression must never take precedence over accessibility.

All interfaces must:

- Maintain sufficient text and interface contrast.
- Use readable typography and appropriate text scaling.
- Provide visible interaction and focus states.
- Avoid communicating information through color alone.
- Support appropriate visual behavior in different display sizes.
- Respect reduced-motion preferences.
- Preserve content legibility across supported platforms.

Detailed requirements belong in `10-accessibility/`.

## 10. Brand Asset Governance

New or modified brand assets must be reviewed before adoption.

Each approved asset should have:

- A clear purpose.
- An identifiable source file.
- A documented usage context.
- Approved variants where applicable.
- Any relevant restrictions.

Unapproved assets must not become permanent interface dependencies.

Designers and coding agents must not infer official brand specifications from screenshots, temporary mockups, or unrelated design references.

## 11. Open Decisions

The following items remain subject to brand asset review and explicit approval.

| ID      | Decision required                                          |
| ------- | ---------------------------------------------------------- |
| VIS-001 | Confirm the authoritative JoyFund logo files and variants. |
| VIS-002 | Validate the official brand color palette.                 |
| VIS-003 | Confirm the approved typography family and font weights.   |
| VIS-004 | Define logo clear space and minimum display sizes.         |
| VIS-005 | Confirm approved brand imagery and illustration assets.    |
| VIS-006 | Define any additional brand-specific visual restrictions.  |

These decisions must be resolved before finalizing the corresponding visual foundation specifications.

## 12. Implementation Requirements

Designers and coding agents must:

- Treat approved brand assets as the source of truth.
- Avoid introducing unofficial brand variations.
- Use centralized design tokens rather than arbitrary visual values.
- Follow the relevant color, typography, spacing, and imagery specifications.
- Preserve visual consistency across web and mobile.
- Respect accessibility and privacy requirements.
- Avoid decorative elements that do not serve a communication or interaction purpose.

Where a brand decision remains unresolved, implementation must use a documented provisional value rather than presenting an assumption as an official brand rule.

## 13. Maintenance

Update this document when JoyFund's approved brand identity, visual direction, or cross-platform brand requirements change.

Detailed visual specifications must remain in their dedicated documents:

- `color-system.md`
- `typography.md`
- `imagery-and-photography.md`
- `illustration-guidelines.md`
- `iconography.md`

**End of document.**
