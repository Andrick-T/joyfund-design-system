# Role Switcher

## 1. Purpose

Role Switcher allows authenticated users who have multiple authorized roles or workspaces to switch between their available application experiences.

It provides a clear indication of the active workspace and makes role transitions predictable.

The component is relevant to users who legitimately operate across multiple JoyFund workspaces. It must not be displayed when a user has only one available role or workspace and no meaningful switching action.

Role switching changes the active application context. It does not grant permissions or modify the user's actual access rights.

## 2. Anatomy

A Role Switcher may contain:

1. **Current workspace indicator:** Identifies the currently active role or workspace.
2. **Role label:** Displays a human-readable role or workspace name.
3. **Optional icon:** Helps distinguish workspace types when useful.
4. **Dropdown or selection control:** Exposes the available authorized workspaces.
5. **Selection feedback:** Indicates the active workspace in the available options.

The component may be integrated into a Web header, sidebar header, or another appropriate application context.

On mobile, it should use a native selection pattern such as an action sheet or contextual menu.

## 3. Visual Specification

- Use semantic surface, text, border, and action tokens.
- Make the current workspace clearly identifiable.
- Keep the component visually secondary to the main page title and primary actions.
- Use a concise role or workspace label.
- Apply consistent spacing between the label and selection indicator.
- Avoid oversized selectors or decorative containers.
- Ensure the available options are visually distinct from the active selection.
- Do not use color as the only way to distinguish roles.

The component should integrate naturally with its host header or workspace navigation without appearing as a separate application-level navigation bar.

## 4. Role and Workspace Presentation

Role options must represent actual authorized application contexts.

Examples of relevant JoyFund roles include:

- Donor
- Social Worker
- Hospital Administrator
- Receptionist
- System Administrator

The interface may use localized, user-friendly labels rather than exposing internal role identifiers.

Only roles and workspaces available to the authenticated user may appear in the selector.

The application must not assume that all users have access to all role types.

## 5. States

| State    | Expected behavior                                  |
| -------- | -------------------------------------------------- |
| Default  | Displays the active workspace                      |
| Open     | Shows available authorized workspaces              |
| Selected | Identifies the active option                       |
| Focused  | Provides visible keyboard or platform focus        |
| Pressed  | Provides native interaction feedback               |
| Loading  | Indicates an ongoing workspace transition          |
| Error    | Communicates an unsuccessful transition            |
| Disabled | Prevents interaction when switching is unavailable |

When a transition fails, the current workspace must remain clearly identified.

## 6. Interaction and Behavior

- Activating the selector displays the available workspaces.
- Selecting another workspace initiates a controlled context transition.
- The application must confirm the user's authorization before applying the new context.
- The selected workspace must remain synchronized with the authenticated application session.
- Navigation must update to reflect the newly active workspace.
- The application must not expose data from the previous workspace after the transition.
- Pending user work must be preserved where possible or handled through an explicit recovery flow.
- Prevent duplicate transition requests while a switch is in progress.
- Provide clear feedback if the transition cannot be completed.

A workspace switch must not silently discard unsaved changes or interrupt a sensitive operation without appropriate handling.

## 7. Authorization and Security

Role Switcher is an interface control, not a security boundary.

The following rules are mandatory:

- Available roles must come from trusted application or backend data.
- The client must not grant permissions by changing a selected role value.
- Every protected request must be authorized by the backend.
- A role transition must be validated against the authenticated user's actual assignments.
- Access to beneficiaries, documents, operational records, and administrative resources must remain subject to backend authorization.
- Switching roles must not expose information from another workspace through cached screens, notifications, or background state.
- Sensitive data must be cleared or revalidated when the active context changes.
- Unauthorized role identifiers supplied by a client must be rejected.

The application must distinguish between the selected workspace context and the user's underlying authorization assignments.

## 8. Platform Behavior

### Web

- Integrate the selector into an appropriate header or workspace navigation region.
- Use an accessible dropdown or menu interaction.
- Support pointer and keyboard interaction.
- Keep the active workspace visible when the menu is closed.
- Ensure the menu is not clipped by surrounding navigation containers.

### Mobile

- Use a native selection pattern appropriate to the platform.
- Present available workspaces in a clear, touch-friendly list.
- Preserve native dismissal and back-navigation behavior.
- Avoid using a dense desktop-style dropdown.
- Ensure workspace changes update the active mobile navigation and screen context.

Both platforms must use the same authorization rules and workspace definitions.

## 9. Accessibility

- Expose the component as a clearly named selection or menu control.
- Provide an accessible name identifying its purpose.
- Communicate the currently active workspace.
- Expose selection and expanded states programmatically.
- Support keyboard navigation on Web.
- Support VoiceOver and TalkBack on mobile.
- Maintain visible focus and sufficient contrast.
- Ensure all options have meaningful accessible labels.
- Announce successful or failed transitions appropriately.

## 10. Localization

All role names, workspace labels, action labels, and feedback messages must use JoyFund's localization system.

- Support French and English.
- Keep internal role identifiers separate from displayed labels.
- Allow translated labels to expand naturally.
- Use consistent terminology across navigation, account interfaces, and operational screens.
- Localize accessible names and transition feedback.

## 11. Conceptual API

| Property              | Purpose                                    |
| --------------------- | ------------------------------------------ |
| `availableWorkspaces` | Workspaces authorized for the current user |
| `activeWorkspace`     | Currently selected workspace               |
| `loading`             | Indicates an ongoing transition            |
| `disabled`            | Prevents switching when unavailable        |
| `onSwitch`            | Requests a workspace transition            |
| `onSwitchSuccess`     | Handles successful transition feedback     |
| `onSwitchError`       | Handles transition failure                 |
| `accessibleLabel`     | Accessible name for the selector           |

Each workspace option may define:

- `id`
- `label`
- `role`
- `icon`
- `active`
- `accessibleLabel`

The client may request a transition, but the backend remains responsible for validating the requested workspace and enforcing its permissions.

## 12. Boundaries

Role Switcher does not:

- Assign roles to users.
- Grant or revoke permissions.
- Replace authentication or authorization.
- Define role hierarchies or access policies.
- Determine beneficiary access.
- Bypass backend validation.
- Replace account management or user administration.
- Guarantee access to a resource merely because its workspace is selected.
