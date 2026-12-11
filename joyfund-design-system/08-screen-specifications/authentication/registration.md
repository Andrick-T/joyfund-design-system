# JF-AUT-002 — Registration

## Purpose

Allow an eligible individual to create a JoyFund account when a protected organizer feature requires one. Account creation remains optional for public browsing and donation.

## Required information

- First name.
- Last name.
- Email address.
- Password.
- Password confirmation.
- Acceptance of Terms of Use and Privacy Policy.

## Page structure

Use the shared authentication split-screen composition on desktop and a form-first composition on mobile. Include JoyFund identity, language control, clear field labels, password visibility controls, a Create Account action, a Google signup option, and a link to Login.

## Behavior

- Identify required fields and validate email format.
- Require matching password values and explicit acceptance of the Terms of Use and Privacy Policy.
- Preserve recoverable form input when validation fails.
- Do not impose unapproved password rules in the interface.
- After successful registration, show confirmation and return the user to Login. Do not automatically create an authenticated session.
- The Google option is a prototype interaction only and must not imply OAuth integration.
- Localize validation, progress, failure, and success feedback in French and English.

## Static prototype boundary

The static prototype may save the account's basic profile locally to demonstrate later organizer flows. It must never save a password or claim that a real account was created on the JoyFund platform. Explain that this preview stores data only in the current browser.

## Accessibility

Use semantic form controls, visible labels, keyboard navigation, visible focus, appropriate autocomplete attributes, associated validation feedback, and naturally wrapping translated content.