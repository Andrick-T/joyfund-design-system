# Buttons

**Status:** Approved  
**Category:** Foundational Component  
**Platforms:** Web and Native Mobile

## 1. Purpose

Buttons trigger actions within the current interface.

They are used for operations such as submitting forms, confirming decisions, initiating donations, saving changes, and performing contextual actions.

Navigation to another destination must use a link or the platform's appropriate navigation element rather than a button.

## 2. Button Variants

| Variant     | Purpose                                             | Usage                                                    |
| ----------- | --------------------------------------------------- | -------------------------------------------------------- |
| Primary     | Main action within a section or workflow            | Submit donation, confirm payment, save changes           |
| Secondary   | Important alternative action                        | Cancel an operation, choose an alternative               |
| Tertiary    | Lower-emphasis action                               | Secondary workflow actions and less prominent operations |
| Destructive | Irreversible or consequential action                | Delete a record, cancel a recurring commitment           |
| Inverse     | Action displayed on a dark or brand-colored surface | Contexts where standard button contrast is insufficient  |

A destructive button must communicate the consequence of the action. Use a confirmation step when the operation is consequential or difficult to reverse.

An inverse button is a contextual visual treatment, not a separate action priority.

## 3. Sizes

| Size   | Intended use                                                 |
| ------ | ------------------------------------------------------------ |
| Small  | Compact administrative or contextual interfaces              |
| Medium | Default button size                                          |
| Large  | Prominent actions in primary workflows and mobile interfaces |

The selected size must preserve readable labels, adequate spacing, and accessible interaction targets.

Do not use size variants to communicate action priority. Priority is defined by the button variant.

## 4. Content Structure

A button may contain:

- A text label.
- An optional leading icon.
- An optional trailing icon.
- A loading indicator replacing or accompanying the label when appropriate.

Labels must describe the action using concise, specific language.

Prefer action-oriented labels such as:

- Donate
- Continue
- Confirm payment
- Save changes
- Cancel commitment

Avoid vague labels such as "OK" or "Submit" when a more informative action label is possible.

Icon-only actions belong to the Icon Button component defined in `icons.md`.

## 5. Interaction States

Every button implementation must support the following applicable states:

| State    | Expected behavior                                                |
| -------- | ---------------------------------------------------------------- |
| Default  | Available for interaction                                        |
| Hover    | Provides pointer feedback where supported                        |
| Pressed  | Provides immediate activation feedback                           |
| Focused  | Exposes visible keyboard or accessibility focus                  |
| Disabled | Prevents activation and communicates unavailability              |
| Loading  | Prevents duplicate activation while the operation is in progress |

State appearance must use the established semantic state and interaction tokens.

Disabled and loading states must not be interchangeable:

- Disabled means the action is currently unavailable.
- Loading means an action has been initiated and is being processed.

A loading button must prevent repeated submission while preserving sufficient context about the operation.

## 6. Behavior Rules

- A button must perform one clearly defined action.
- A button must not trigger navigation when its purpose is purely navigational.
- A submitted action must not be triggered more than once by repeated activation while processing.
- An action requiring confirmation must not be executed before the confirmation is completed.
- A button must not imply successful completion before the underlying operation confirms success.
- A button must not determine user permissions independently of the application authorization layer.
- Destructive actions must not be represented as ordinary primary actions without contextual justification.

## 7. Platform Adaptation

### Web

- Use semantic button elements for actions.
- Support keyboard activation and native focus behavior.
- Expose disabled and loading states programmatically.
- Hover feedback is optional and must not be required to understand or use the control.

### Native Mobile

- Use platform-appropriate touch controls and interaction feedback.
- Respect native touch behavior, safe areas, and system accessibility settings.
- Keep important workflow actions reachable without relying on precision gestures.
- Prevent repeated activation during ongoing operations.

The conceptual variants remain consistent across platforms, but rendering, feedback, and interaction details may differ.

## 8. Component API Contract

The implementation must support the following conceptual properties:

| Property       | Requirement                                    | Description                                     |
| -------------- | ---------------------------------------------- | ----------------------------------------------- |
| `variant`      | Required                                       | Action appearance and priority                  |
| `size`         | Optional                                       | Supported size                                  |
| `label`        | Required unless content is supplied accessibly | Visible action label                            |
| `leadingIcon`  | Optional                                       | Icon preceding the label                        |
| `trailingIcon` | Optional                                       | Icon following the label                        |
| `disabled`     | Optional                                       | Prevents activation                             |
| `loading`      | Optional                                       | Indicates an ongoing operation                  |
| `type`         | Web-specific                                   | Native button type such as `button` or `submit` |
| `onPress`      | Required for interactive actions               | Activation callback                             |

The exact implementation API may follow the conventions of each platform. These conceptual properties define the expected component capabilities, not a mandatory shared code signature.

## 9. Exclusions

This component does not define:

- Icon-only action controls, specified in `icons.md`.
- Form field validation or submission workflows.
- Confirmation dialog content and structure.
- Navigation links.
- Business operations or payment processing logic.

Those responsibilities belong to their respective components and application workflows.
