# Dialogs

## 1. Purpose

Dialogs present focused content or interactions in a temporary layer above the current interface.

They are used when users need to review information, make a decision, complete a short interaction, or respond to a situation without navigating away from the current context.

Dialogs must have a clear purpose and should be used only when interrupting the current workflow is justified.

## 2. Anatomy

A Dialog may contain:

1. **Header:** A concise title describing the dialog's purpose.
2. **Description:** Optional supporting information.
3. **Content:** The primary information, form fields, or interaction.
4. **Footer:** Primary and secondary actions.
5. **Close control:** An optional explicit way to dismiss the dialog.

The title must be meaningful. Dialog content should remain focused on one task or decision.

## 3. Dialog Types

| Type          | Purpose                                            |
| ------------- | -------------------------------------------------- |
| Informational | Presents information the user should review        |
| Form          | Collects a limited amount of input                 |
| Decision      | Offers a choice between clearly defined options    |
| Detail        | Presents focused additional information            |
| System        | Communicates an important system-level interaction |

Confirmation and destructive-action dialogs follow the dedicated specifications in `confirmation.md`.

## 4. Layout and Visual Specification

- Use a clear hierarchy between title, description, content, and actions.
- Keep dialog width appropriate to the amount of content.
- Use semantic surface, border, and elevation tokens.
- Maintain consistent internal spacing.
- Keep primary and secondary actions visually distinguishable.
- Avoid excessive rounded containers and decorative effects.
- Prevent unnecessary nested dialogs.
- Ensure the dialog remains readable at supported viewport sizes.

Dialogs must not become general-purpose pages placed inside overlays.

## 5. Interaction and Behavior

When opened:

- Present the dialog above the current interface.
- Move keyboard focus into the dialog on Web.
- Preserve the underlying context.
- Keep interaction within the modal boundary when modality is required.
- Provide an explicit and predictable dismissal mechanism.

When closed:

- Return focus to the element that opened the dialog, when possible.
- Restore the previous interface state.
- Avoid unintended form submission or action execution.

The parent application controls the dialog's open state and business behavior.

## 6. Dismissal Rules

Dialogs may support dismissal through:

- An explicit close control.
- A secondary action such as Cancel.
- The Escape key on Web, when dismissal is safe.
- Clicking outside the dialog, when appropriate.

Outside-click dismissal should be disabled when accidental closure could cause data loss or interrupt a consequential operation.

Dialogs must not be dismissed automatically while the user is completing an important interaction.

Unsaved user input should be preserved when practical or protected by an appropriate discard-confirmation pattern.

## 7. Actions

Dialogs may expose primary and secondary actions.

- Use concise, action-oriented labels.
- Make the primary action visually prominent.
- Keep secondary actions clearly distinguishable.
- Avoid ambiguous labels such as "OK" when a more descriptive label is possible.
- Prevent repeated submissions while an action is processing.
- Show relevant validation and error feedback inside the dialog.
- Do not close the dialog before an operation reaches the outcome required by the workflow.

The dialog component presents actions but does not determine their business validity.

## 8. Responsive Behavior

### Web

- Use a centered modal layout for standard dialogs.
- Constrain width and height to the available viewport.
- Keep content scrollable when necessary.
- Preserve visible actions when the dialog content is long.
- Avoid covering the entire page for interactions that do not require full modal attention.

### Mobile

- Adapt dialog presentation to native interaction conventions.
- Use a compact centered dialog for short, focused decisions where appropriate.
- Prefer a native-style sheet or dedicated screen for longer forms and complex workflows.
- Respect safe areas, keyboard behavior, and device dimensions.
- Keep actions accessible without requiring excessive scrolling.

The mobile implementation must not simply reproduce Web modal geometry.

## 9. Accessibility

- Implement appropriate modal dialog semantics.
- Provide an accessible title and description.
- Move focus into the dialog when opened.
- Keep keyboard navigation within the modal boundary while it is active.
- Support Escape dismissal when appropriate.
- Return focus to the invoking element when closed.
- Ensure all interactive controls have accessible names.
- Maintain visible focus indicators and sufficient contrast.
- Prevent background content from remaining interactable when true modality is required.
- Support screen readers and dynamic text scaling.

Dialog appearance and dismissal must be understandable without relying on visual cues alone.

## 10. Localization

All titles, descriptions, field labels, actions, validation messages, and accessibility text must use JoyFund's localization system.

- Support French and English.
- Avoid hardcoded visible strings.
- Allow translated content to expand naturally.
- Preserve the meaning of action labels across languages.
- Support localized dates, numbers, and amounts where displayed.

## 11. Conceptual API

| Property      | Purpose                                       |
| ------------- | --------------------------------------------- |
| `open`        | Controls whether the dialog is visible        |
| `title`       | Dialog heading                                |
| `description` | Optional supporting text                      |
| `content`     | Main dialog content                           |
| `actions`     | Primary and secondary actions                 |
| `dismissible` | Whether dismissal is permitted                |
| `size`        | Appropriate dialog width or presentation size |
| `onClose`     | Callback requesting closure                   |
| `onAction`    | Callback for a supported action               |

The parent application controls dialog state, content, and business operations. Platform-specific implementations must use appropriate Web or native accessibility and interaction primitives.

## 12. Boundaries

Dialogs do not:

- Replace full-page workflows.
- Determine business rules or permissions.
- Execute operations independently.
- Guarantee that an action succeeds.
- Replace dedicated confirmation patterns for consequential actions.
- Replace alerts or notifications.
- Contain complex navigation structures.
- Provide authorization merely because their content is visible.
