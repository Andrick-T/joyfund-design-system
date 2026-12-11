# JoyFund — Visual & UX Correction Pass

## Objective

Improve the visual quality, consistency, usability, and responsive behaviour of the existing JoyFund implementation.

The current result feels like a collection of generic, AI-generated content pages rather than a cohesive, professionally designed website and application. The goal is to correct that impression and bring the implementation in line with the visual direction and UX decisions already established.

This is a **visual and UX refinement task**, not a new product-design exercise.

## 1. Work within the approved specifications

The existing approved product, UX, information architecture, screen inventory, visual identity, design tokens, and page specifications are authoritative.

- Preserve all previously approved page structures, content requirements, navigation destinations, user journeys, and functional behaviours.
- Do not redesign the product architecture or invent new features.
- Do not remove existing functionality to simplify the implementation.
- Do not reinterpret approved specifications based on personal preference.
- Make low-level artistic and implementation decisions where necessary, while respecting the established design direction.
- Do not modify the design-system documentation or introduce a competing design system.

Before changing anything, inspect the existing implementation and relevant design-system files. Understand the available tokens, components, styles, assets, and animations. Reuse them wherever appropriate.

## 2. Authentication pages

The authentication experience must follow the previously approved desktop and mobile layouts.

**Desktop**

Use the approved two-zone composition:

- A clear, well-prioritized form area.
- An editorial image and mission area that communicates JoyFund's identity and purpose.
- A balanced composition in which the form remains the primary interaction area.
- Proper spacing, typography, alignment, and visual hierarchy.

This must not become a generic centered form inside an oversized floating card.

**Mobile**

Follow the approved mobile adaptation:

- Prioritize the authentication form.
- Reduce the image and secondary editorial content without eliminating JoyFund's identity.
- Ensure comfortable full-width fields and actions.
- Avoid wasting valuable vertical space.

Apply the same visual language to Login, Signup, Forgot Password, Reset Password, and their associated success or confirmation states.

Additional corrections:

- Every authentication page must provide an obvious way to return to the public website, with access to relevant public navigation.
- Use appropriate JoyFund photography rather than generic decorative imagery.
- Keep the logo proportionate. It must never dominate the top section, regardless of screen size.
- Maintain consistency between all authentication screens.

## 3. Public navigation and Start a JoyFund

The Start a JoyFund page must have the complete public header and navigation previously agreed upon.

The existing header, which exposes only a limited number of links, is insufficient.

Implement the established public navigation consistently, including:

- The JoyFund brand and logo.
- The agreed public navigation destinations.
- Language selection.
- The relevant primary action.
- A functional mobile navigation pattern.

The mobile navigation must be usable, not merely a compressed desktop navigation.

The header should remain visually balanced: the logo must identify the platform without taking disproportionate space.

## 4. Start a JoyFund — visual composition

Preserve the eight approved sections and their existing content requirements. Do not turn the page into a generic article with eight consecutive text blocks.

Improve its visual storytelling and overall rhythm.

In particular:

- Make the boundaries between major sections perceptible through deliberate spacing, background variations, dividers, or borders where appropriate.
- Give each section a visual composition suited to its purpose.
- Use meaningful photography, existing JoyFund media, and the already identified videos.
- Introduce appropriate variation in layouts, image placement, typography, and content density.
- Use asymmetry and editorial composition where they improve the experience.
- Make important messages and calls to action visually distinguishable.
- Avoid repeating the same section layout throughout the page.
- Avoid unnecessary cards, decorative containers, and excessive rounded surfaces.

The page should feel like a complete public-facing website experience, not a sequence of documentation sections.

## 5. Dashboards and responsive navigation

Apply the approved dashboard navigation behaviour consistently to both Organizer and Admin dashboards.

**Desktop**

- Maintain a persistent vertical sidebar.
- Keep the active destination clearly identifiable.
- Preserve the content area's available space and visual hierarchy.

**Mobile**

- Replace the current wrapping navigation links with a compact dropdown-style destination selector.
- Display the currently selected destination as the selector's label, for example: `Overview ▾`.
- On interaction, reveal the available destinations.
- After selection, close the menu and update the active destination label.
- Ensure the control is accessible and comfortable to use on touch screens.

Do not display all dashboard navigation destinations as a long list above the page content on mobile.

Keep the existing dashboard destinations, permissions, data, and behaviours intact.

## 6. Form controls, buttons, and interaction states

Use a consistent **10px border radius** for inputs, selects, textareas, and buttons across the application.

The shared button styling already uses this radius. Align the form controls with it rather than introducing another visual convention.

Inspect all relevant form styles, including campaign creation, campaign editing, account settings, administration forms, and authentication.

Also ensure that controls have coherent:

- Default states.
- Hover states.
- Focus-visible states.
- Disabled states.
- Validation and error states.
- Loading states.

Do not solve consistency by applying a superficial global CSS override that breaks existing components. Correct the underlying styles and component rules where necessary.

## 7. Existing animations and motion

The project already contains a reveal-animation system and associated motion styles.

Inspect and reuse the existing implementation, including the shared reveal classes and the existing reveal behaviour.

Apply motion selectively to improve the experience:

- Section entrances.
- Relevant image and content reveals.
- Appropriate transitions between interactive states.
- Navigation and dropdown interactions where useful.

Do not animate every paragraph or every element independently. Motion should reinforce hierarchy and guide attention, not become a distraction.

Respect the existing reduced-motion accessibility support. Do not introduce a separate animation framework or duplicate the existing system.

## 8. Additional visual and UX problems

Do not limit the correction to the explicitly listed issues.

Inspect the implementation for other problems that undermine the quality of the experience, including:

- Inconsistent headers and navigation between public and authentication pages.
- Missing or weak visual hierarchy.
- Inconsistent spacing, alignment, typography, and section proportions.
- Repetitive layouts and unnecessary card-based compositions.
- Poor use of available viewport space.
- Oversized logos, headings, or decorative elements.
- Weak image selection, cropping, or placement.
- Mobile overflow, cramped controls, and awkward responsive transitions.
- Inconsistent form feedback and interaction states.
- Unclear distinction between primary and secondary actions.
- Missing visual separation between unrelated content areas.
- Accessibility issues affecting keyboard navigation, focus, contrast, and touch interaction.

Fix issues that are genuinely present in the implementation. Do not invent problems or make unnecessary changes simply to increase the scope of the task.

## 9. Implementation constraints

- Preserve the current project architecture and technology choices.
- Reuse existing design tokens, shared styles, components, and assets.
- Do not introduce arbitrary colors, typography, radii, shadows, or spacing values when an approved token already exists.
- Do not add dependencies for visual effects that can be achieved with the existing stack.
- Keep the implementation responsive across desktop, tablet, and mobile.
- Preserve French and English support, including layout behaviour for both languages.
- Do not replace meaningful content with placeholder text.
- Do not use generic stock imagery when appropriate JoyFund assets or existing project media are available.
- Do not break existing routes, authentication flows, dashboard actions, or application state.
- Avoid broad rewrites where targeted corrections are sufficient.

## 10. Verification and delivery

After implementation:

1. Review all corrected pages on desktop and mobile viewports.
2. Verify the authentication layouts and navigation back to public pages.
3. Verify the public header and mobile navigation on Start a JoyFund.
4. Verify the dashboard sidebar on desktop and dropdown navigation on mobile, for both Organizer and Admin.
5. Check form-control consistency and interaction states.
6. Verify that existing animations work and respect reduced-motion preferences.
7. Check that no approved content, route, or functionality has been unintentionally removed.
8. Check for responsive overflow, broken layouts, console errors, and obvious accessibility regressions.

Provide a concise implementation report containing:

- The visual and UX issues identified.
- The corrections made, grouped by page or shared component.
- The principal files changed.
- Any issues that could not be resolved and why.
- The verification performed and its results.

**Do not commit, push, or publish changes to GitHub.** Leave all modifications in the local working tree for review.
