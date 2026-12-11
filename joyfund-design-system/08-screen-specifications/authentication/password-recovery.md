# JF-AUT-004 — Password Recovery and Reset

## Purpose

Help a user request password recovery and complete a reset without exposing account existence or credentials.

## Screens

### Forgot Password

- Provide a dedicated screen with JoyFund identity, language control, email input, a recovery request action, and a link back to Login.
- Validate the email format.
- After submission, use privacy-conscious confirmation that does not reveal whether an account exists.
- Provide clear retry guidance for an unsuccessful request.

### Reset Password

- Provide a distinct screen for a valid recovery context.
- Include new password and confirmation fields, masked by default, with accessible show/hide controls.
- Validate that the fields match and provide localized feedback.
- On success, confirm completion and provide a clear return to Login.

## Security and behavior

- Recovery tokens and codes must be confidential, purpose-bound, expiring, and validated by the server.
- Do not reveal whether an account exists through public responses.
- Never display or expose an existing password.
- Apply the platform's approved session invalidation policy after a real reset.
- Preserve safe, recoverable input and distinguish validation errors from service failures.

## Static prototype boundary

The static prototype may demonstrate the transition from Forgot Password to Reset Password using a local preview state. It must not claim that an email was sent, that a token was verified, or that a real password changed. It must not store the submitted email as a recovery secret or persist password values.

## Accessibility and localization

Use visible labels, semantic password inputs, browser autofill semantics, keyboard-accessible visibility controls, associated validation messages, visible focus, and French and English content throughout.