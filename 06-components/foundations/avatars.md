# Avatar

## 1. Purpose

The Avatar component provides a visual representation of a person or account within the interface.

It helps users recognize identities in contexts such as donor accounts, user lists, activity records, and operational interfaces.

An avatar is a visual aid, not a substitute for a person's name or other identifying information.

## 2. Visual Structure

Avatars use a circular shape by default.

The component supports three content presentations:

- **Image:** Displays an available and authorized profile image.
- **Initials:** Displays initials derived from an appropriate display name when no image is available.
- **Placeholder:** Displays a neutral identity icon when neither an image nor suitable initials are available.

The component must preserve consistent alignment and proportions across all supported sizes.

## 3. Sizes

The component provides four semantic size variants:

| Variant | Intended use                                            |
| ------- | ------------------------------------------------------- |
| Small   | Compact lists, activity records, and secondary metadata |
| Medium  | Standard user references and interface lists            |
| Large   | Prominent identity references and profile summaries     |
| Profile | Main account identity presentation                      |

Actual dimensions must be defined through centralized component styling and adapted to the relevant platform. Individual implementations must not introduce arbitrary dimensions.

## 4. Image Handling

Profile images must:

- Preserve their original aspect ratio through centered cropping.
- Fill the avatar container without distortion.
- Remain visually contained within the circular boundary.
- Use a neutral fallback when loading fails or the image is unavailable.
- Never cause layout shifts when loading or failing.

Image presentation must not expose private identity information in contexts where the user is not authorized to access it.

## 5. Initials and Fallbacks

Initials are used only when a suitable display name is available.

Rules:

- Prefer the first character of the first and last name.
- Use one initial when only one suitable name component is available.
- Respect the localized display name.
- Normalize initials consistently, including capitalization.
- Use the generic placeholder when a reliable fallback cannot be produced.

Initials must remain legible at every supported size. They must not be generated from email addresses, phone numbers, account identifiers, or other private identifiers.

## 6. Accessibility

The component must support accessible identification without duplicating information unnecessarily.

- When the avatar is the only visual representation of a person, expose an appropriate accessible name.
- When an adjacent text element already identifies the person, the avatar should be decorative to avoid redundant announcements.
- Decorative avatars must be hidden from assistive technologies.
- Profile images must not rely on visual recognition alone to communicate identity.
- Initials must not be the only accessible identification of a person.

The component must remain usable with screen readers, text scaling, and platform accessibility settings.

## 7. Platform Behavior

### Web

- Render as a semantic image or decorative visual element according to its context.
- Preserve the circular clipping boundary.
- Provide an accessible name when the avatar conveys identity independently.
- Avoid making the avatar interactive unless a separate interaction is explicitly required.

### Mobile

- Respect native image rendering and accessibility behavior.
- Maintain consistent circular clipping and content alignment.
- Support system text scaling where initials are displayed.
- Avoid introducing gestures or interactions that are not part of the surrounding component.

Both platforms must preserve the same visual meaning while following their respective rendering conventions.

## 8. Component API

The conceptual component API includes:

| Property             | Purpose                                                       |
| -------------------- | ------------------------------------------------------------- |
| `src`                | Profile image source                                          |
| `name`               | Display name used to generate initials or an accessible label |
| `size`               | Semantic size variant                                         |
| `fallback`           | Optional placeholder presentation                             |
| `decorative`         | Indicates whether the avatar is decorative                    |
| `accessibilityLabel` | Explicit accessible name when required                        |

The implementation may adapt property names to platform conventions while preserving the component contract.

## 9. Boundaries

The Avatar component does not:

- Manage user profiles or account information.
- Retrieve or update profile images.
- Determine whether a user may access an identity or image.
- Display account permissions or operational statuses.
- Replace textual identity information.
- Implement profile navigation or other interactions.

These responsibilities belong to the relevant application features and surrounding components.
