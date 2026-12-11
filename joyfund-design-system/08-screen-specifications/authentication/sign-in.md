# JF-AUT-001 — Sign In

## Purpose

Allow an existing user to enter the workspace associated with their verified identity and authorized role.

Authentication and authorization are separate decisions. A successful sign-in does not grant access to every JoyFund workspace.

## Page structure

On desktop, use a split composition with a clearly accessible form and an editorial JoyFund image-and-mission panel. Do not use a generic centered floating card as the primary desktop layout. On mobile, prioritize the form and reduce secondary imagery.

The page contains:

- JoyFund identity and language control.
- Email address and password fields.
- A password visibility control.
- A “Remember me” option.
- Forgot Password and Sign Up links.
- A primary Login action.
- A Google sign-in option.
- A clearly disclosed, prototype-only System Administrator preview entry.
- Localized loading, error, and success feedback.

## Behavior

- Validate required fields and email format without discarding recoverable input.
- Keep passwords masked by default and provide an accessible show/hide control.
- Prevent duplicate submissions while the form is processing.
- Preserve a safe same-origin destination in the `next` context.
- After successful authentication, return the user to the intended destination only if the resulting role is authorized; otherwise enter the appropriate workspace or communicate access denial.
- Do not reveal whether an account exists through public-facing error wording.
- Keep public campaign discovery and guest donation accessible without sign-in.
- The Google option must not imply that OAuth is connected.

## Static prototype boundary

The prototype has no authentication backend. It may create a local preview session for a previously registered local profile, but it must not store passwords or claim to verify credentials. The System Administrator preview is an explicit frontend demonstration only; frontend route checks do not protect production data.

## Accessibility and localization

Use visible labels, semantic input types, browser autofill semantics, keyboard-accessible controls, visible focus, and associated validation messages. Localize the full experience and all feedback in French and English.