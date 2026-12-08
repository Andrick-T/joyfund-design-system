joyfund-design-system/
│
├── README.md
│
├── 00-governance/
│ ├── design-system-charter.md
│ ├── design-principles.md
│ ├── design-governance.md
│ ├── decision-log.md
│ ├── contribution-guidelines.md
│ └── versioning-and-change-management.md
│
├── 01-product-foundations/
│ ├── product-vision.md
│ ├── ux-vision.md
│ ├── product-context.md
│ ├── user-personas.md
│ ├── user-roles-and-permissions.md
│ ├── experience-principles.md
│ ├── platform-strategy.md
│ └── localization-strategy.md
│
├── 02-information-architecture/
│ ├── application-architecture.md
│ ├── navigation-model.md
│ ├── sitemap.md
│ ├── screen-inventory.md
│ ├── route-structure.md
│ └── content-architecture.md
│
├── 03-user-experience/
│ ├── user-journeys/
│ │ ├── public-access.md
│ │ ├── donor-journey.md
│ │ ├── guest-donation.md
│ │ ├── recurring-donation.md
│ │ ├── account-management.md
│ │ └── frontline-journeys.md
│ │
│ ├── user-flows/
│ │ ├── campaign-discovery.md
│ │ ├── guest-one-time-donation.md
│ │ ├── guest-recurring-donation.md
│ │ ├── payment-processing.md
│ │ ├── recurring-management.md
│ │ ├── payment-failure.md
│ │ └── frontline-operations.md
│ │
│ └── interaction-patterns/
│ ├── navigation-interactions.md
│ ├── forms-and-validation.md
│ ├── feedback-and-confirmation.md
│ ├── loading-and-empty-states.md
│ └── error-recovery.md
│
├── 04-visual-foundations/
│ ├── visual-identity.md
│ ├── color-system.md
│ ├── typography.md
│ ├── spacing-and-layout.md
│ ├── grid-and-breakpoints.md
│ ├── borders-and-radius.md
│ ├── elevation-and-shadows.md
│ ├── iconography.md
│ ├── imagery-and-photography.md
│ ├── illustration-guidelines.md
│ └── motion-and-animation.md
│
├── 05-design-tokens/
│ ├── README.md
│ ├── token-architecture.md
│ │
│ ├── primitives/
│ │ ├── colors.json
│ │ ├── typography.json
│ │ ├── spacing.json
│ │ ├── sizing.json
│ │ ├── radius.json
│ │ ├── elevation.json
│ │ └── motion.json
│ │
│ ├── semantic/
│ │ ├── colors.json
│ │ ├── typography.json
│ │ ├── surfaces.json
│ │ ├── borders.json
│ │ ├── states.json
│ │ └── accessibility.json
│ │
│ └── platform/
│ ├── web.json
│ └── mobile.json
│
├── 06-components/
│ ├── component-principles.md
│ ├── component-inventory.md
│ │
│ ├── foundations/
│ │ ├── buttons.md
│ │ ├── icons.md
│ │ ├── typography-elements.md
│ │ ├── avatars.md
│ │ └── dividers.md
│ │
│ ├── inputs-and-forms/
│ │ ├── text-fields.md
│ │ ├── phone-input.md
│ │ ├── amount-input.md
│ │ ├── password-input.md
│ │ ├── search-input.md
│ │ ├── selection-controls.md
│ │ ├── date-and-time.md
│ │ └── form-validation.md
│ │
│ ├── navigation/
│ │ ├── headers.md
│ │ ├── side-navigation.md
│ │ ├── bottom-navigation.md
│ │ ├── tabs.md
│ │ ├── breadcrumbs.md
│ │ └── role-switcher.md
│ │
│ ├── data-display/
│ │ ├── campaign-display.md
│ │ ├── progress-indicators.md
│ │ ├── statistics.md
│ │ ├── transaction-items.md
│ │ ├── status-indicators.md
│ │ ├── beneficiary-information.md
│ │ └── document-display.md
│ │
│ ├── feedback/
│ │ ├── alerts.md
│ │ ├── notifications.md
│ │ ├── toasts.md
│ │ ├── dialogs.md
│ │ ├── confirmation.md
│ │ ├── loading-states.md
│ │ └── empty-states.md
│ │
│ └── platform-specific/
│ ├── web/
│ │ ├── component-guidelines.md
│ │ └── web-patterns.md
│ └── mobile/
│ ├── component-guidelines.md
│ └── native-patterns.md
│
├── 07-patterns-and-templates/
│ ├── application-shells.md
│ ├── authentication-patterns.md
│ ├── campaign-browsing.md
│ ├── donation-experience.md
│ ├── recurring-donation-management.md
│ ├── dashboard-patterns.md
│ ├── search-and-filtering.md
│ ├── data-management.md
│ └── operational-workflows.md
│
├── 08-screen-specifications/
│ ├── public/
│ ├── authentication/
│ ├── donor/
│ ├── social-worker/
│ ├── receptionist/
│ └── hospital-admin/
│
├── 09-content-and-localization/
│ ├── content-design-principles.md
│ ├── writing-guidelines.md
│ ├── terminology-glossary.md
│ ├── localization-rules.md
│ ├── french/
│ │ └── terminology.md
│ └── english/
│ └── terminology.md
│
├── 10-accessibility/
│ ├── accessibility-principles.md
│ ├── wcag-compliance.md
│ ├── color-contrast.md
│ ├── keyboard-navigation.md
│ ├── screen-readers.md
│ └── accessibility-testing.md
│
├── 11-security-and-trust/
│ ├── privacy-by-design.md
│ ├── authentication-and-authorization.md
│ ├── guest-access.md
│ ├── beneficiary-data-protection.md
│ ├── payment-experience.md
│ ├── consent-and-transparency.md
│ └── sensitive-information-display.md
│
├── 12-platform-implementation/
│ ├── implementation-strategy.md
│ │
│ ├── web/
│ │ ├── architecture.md
│ │ ├── styling-conventions.md
│ │ ├── component-conventions.md
│ │ └── responsive-behavior.md
│ │
│ └── mobile/
│ ├── architecture.md
│ ├── native-component-conventions.md
│ ├── platform-guidelines.md
│ └── responsive-behavior.md
│
├── 13-quality-assurance/
│ ├── design-review-checklist.md
│ ├── usability-testing.md
│ ├── visual-regression-testing.md
│ ├── accessibility-checklist.md
│ ├── acceptance-criteria.md
│ └── release-readiness.md
│
├── 14-assets/
│ ├── brand/
│ ├── logos/
│ ├── icons/
│ ├── illustrations/
│ ├── photography/
│ └── references/
│
└── 15-delivery-and-roadmap/
├── implementation-roadmap.md
├── design-system-backlog.md
├── component-status.md
└── release-notes.md
