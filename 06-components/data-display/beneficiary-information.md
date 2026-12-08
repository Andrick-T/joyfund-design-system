# Beneficiary Information

## 1. Purpose

Beneficiary Information components present relevant information about individuals or groups receiving support through JoyFund campaigns and frontline operations.

They help donors understand the public purpose and impact of a campaign while enabling authorized frontline and administrative users to access the information required for their responsibilities.

The component must adapt its content to the audience, context, and access permissions.

## 2. Component Scope

Beneficiary Information is a domain-level presentation component.

It may be used in:

- Public campaign pages.
- Campaign detail sections.
- Authorized frontline beneficiary views.
- Administrative beneficiary records.
- Operational dashboards and summaries.

Public campaign information and private operational information must remain clearly separated.

## 3. Anatomy

Depending on the context, a Beneficiary Information component may include:

1. **Identity or display name:** A public name, anonymized label, or authorized identity.
2. **Profile image:** An optional photograph or approved placeholder.
3. **Description:** A concise explanation of the beneficiary's situation or support needs.
4. **Contextual metadata:** Relevant non-sensitive information such as location, beneficiary category, or institution.
5. **Status:** An optional status indicator when appropriate and authorized.
6. **Supporting information:** Additional details required by the current workflow.

Not every field is required. Only information relevant to the current task should be displayed.

## 4. Presentation Variants

| Variant        | Purpose                                                                |
| -------------- | ---------------------------------------------------------------------- |
| Public Summary | Presents approved beneficiary information on campaign pages            |
| Compact        | Displays a minimal identity and context within lists or summaries      |
| Detailed       | Presents a structured beneficiary profile in authorized interfaces     |
| Operational    | Supports frontline workflows with task-relevant information            |
| Group Summary  | Represents a group or community without implying an individual profile |

Variants share the same privacy and accessibility principles but may expose different information.

## 5. Information Hierarchy

Information must be organized according to relevance.

- Identity or display name should be immediately recognizable.
- The description should explain the beneficiary's relevance to the campaign or workflow.
- Contextual metadata should remain secondary.
- Status should be visible only when it helps the user understand the current context.
- Sensitive operational details must never appear in public summaries.

Avoid displaying information simply because it exists in the underlying record.

## 6. Privacy and Data Protection

Beneficiary information may include highly sensitive personal, family, medical, financial, or socioeconomic details.

JoyFund must apply privacy by default and data minimization.

### Public Campaign Context

Public-facing information must be explicitly approved for publication.

- Prefer aggregated, anonymized, or pseudonymized descriptions where possible.
- Do not expose private contact details, identity documents, medical records, or precise residential addresses.
- Do not reveal sensitive circumstances through photographs, captions, or metadata.
- Obtain appropriate consent and authorization before publishing identifiable images or personal stories.
- Avoid information that could indirectly identify a beneficiary in a vulnerable situation.

### Frontline and Administrative Context

- Display only information necessary for the user's assigned responsibilities.
- Respect role-based and attribute-based access controls.
- Apply access restrictions at the backend, not only through hidden interface elements.
- Do not assume that every authenticated user may access every beneficiary record.
- Keep sensitive information out of public URLs, browser-visible metadata, and notifications.
- Avoid retaining sensitive data in client-side state after leaving an authorized context.

The interface must not imply that a user has access merely because a component can render a field.

## 7. Images and Identity

When profile images are used:

- Display only images approved for the current context.
- Use neutral placeholders when no approved image is available.
- Preserve image proportions and avoid misleading crops.
- Do not expose an identifiable image in public contexts without appropriate authorization.
- Provide meaningful alternative text when the image conveys relevant information.
- Treat decorative images as decorative for assistive technology.

A missing photograph must never prevent access to beneficiary information.

## 8. Interaction and Behavior

Beneficiary Information is informational by default.

When used in an interactive list, selecting an item may open an authorized detail view.

- Make interactive behavior explicit.
- Do not make the entire component clickable when it contains independent actions.
- Keep actions separate from identity and descriptive content.
- Preserve the current access context when navigating between views.
- Do not expose additional information merely because a user opens a detail view.
- Provide appropriate loading, unavailable, and access-restricted states.

The component does not manage beneficiary records or perform authorization checks.

## 9. Responsive Behavior

### Web

- Use structured layouts for detailed beneficiary information.
- Support compact presentations in tables and operational lists.
- Preserve readable hierarchy when multiple metadata fields are displayed.
- Avoid excessively dense profile layouts.

### Mobile

- Prioritize identity and information needed for the current task.
- Use vertically organized content when space is limited.
- Keep important information readable without horizontal scrolling.
- Ensure interactive targets are comfortably accessible.
- Avoid exposing sensitive information in notification previews or shared-device contexts.

The same information and privacy rules apply across platforms.

## 10. Accessibility

- Use semantic headings and appropriate content grouping.
- Provide meaningful alternative text for informative images.
- Associate labels with their corresponding values.
- Do not rely on color, photographs, or icons alone to communicate identity or status.
- Maintain sufficient contrast and readable text sizes.
- Support screen readers and dynamic text scaling.
- Ensure interactive beneficiary entries have clear accessible names and focus states.

Avoid unnecessary repetition of information already conveyed by headings or labels.

## 11. Localization

All visible labels, descriptions, metadata names, placeholders, and accessibility text must use JoyFund's localization system.

- Support French and English.
- Keep internal identifiers separate from displayed names.
- Preserve the meaning of beneficiary descriptions during translation.
- Allow content to expand naturally across languages.
- Define explicit fallback behavior for untranslated campaign content.

Beneficiary-provided names and personal statements must not be translated or altered without an appropriate content policy and authorization.

## 12. Conceptual API

| Property      | Purpose                                                                 |
| ------------- | ----------------------------------------------------------------------- |
| `beneficiary` | Beneficiary data supplied by the authorized parent context              |
| `variant`     | Public Summary, Compact, Detailed, Operational, or Group Summary        |
| `displayName` | Approved name or anonymized display label                               |
| `image`       | Optional approved image                                                 |
| `description` | Contextual description                                                  |
| `metadata`    | Approved contextual information                                         |
| `status`      | Optional authorized status                                              |
| `privacyMode` | Presentation context controlling which approved fields may be displayed |
| `onSelect`    | Optional callback for selecting the beneficiary                         |

The parent application is responsible for retrieving authorized data and enforcing access restrictions. The component must not independently determine permissions or retrieve additional personal information.

## 13. Boundaries

Beneficiary Information does not:

- Create, edit, or delete beneficiary records.
- Determine beneficiary eligibility.
- Grant access to personal or sensitive information.
- Replace backend authorization or data protection controls.
- Manage consent or identity verification.
- Store or process medical, financial, or identity documents.
- Expose private information in public campaign interfaces.
- Determine campaign outcomes or support allocation.
