# Forms and Validation

**Document:** `03-user-experience/interaction-patterns/forms-and-validation.md`  
**Status:** Proposed  
**Version:** 1.0.0  
**Scope:** Web and native mobile applications

## 1. Purpose

This document defines the shared interaction and validation standards for forms across JoyFund.

It provides implementation guidance for:

- Form structure and field behavior.
- Input labels, instructions, and formatting.
- Client-side and server-side validation.
- Error presentation and recovery.
- Submission states and duplicate-submission prevention.
- Platform-specific form behavior.

It does not define individual screen layouts or repeat complete product workflows. Those are covered by the relevant user flows and screen specifications.

## 2. Form Design Principles

Every form must follow these rules:

1. **One clear purpose:** Users must understand what the form is collecting and why.
2. **Minimum necessary information:** Request only information required for the current task.
3. **Visible labels:** Every field must have a persistent, programmatically associated label.
4. **Clear requirements:** Required and optional fields must be distinguishable.
5. **Early, recoverable validation:** Identify errors close to the affected field without unnecessarily interrupting the user.
6. **Preserved input:** Recoverable errors must not force users to re-enter previously completed information.
7. **Accessible feedback:** Errors and instructions must be understandable without relying on color alone.
8. **Consistent behavior:** Equivalent fields must behave consistently across the application.

Avoid unnecessary fields, ambiguous labels, excessive instructions, and validation rules that are not supported by product requirements.

## 3. Form Structure and Field Standards

### 3.1 Field Anatomy

A standard form field consists of:

| Element            | Requirement                                          |
| ------------------ | ---------------------------------------------------- |
| Label              | Describes the information requested. Always visible. |
| Required indicator | Clearly identifies mandatory fields.                 |
| Input control      | Uses the appropriate input type and interaction.     |
| Helper text        | Explains formatting or requirements when necessary.  |
| Error message      | Explains what is invalid and how to correct it.      |

Helper text and error messages must not compete with the label or obscure the input.

Placeholders may provide short examples, but must never replace labels or contain essential instructions.

### 3.2 Required and Optional Fields

- Mark optional fields explicitly when a form contains a mixture of required and optional fields.
- Do not mark every required field with a visual indicator if the form clearly states that all fields are required, unless the interface convention requires it.
- Never collect optional information as a condition for completing an unrelated essential action.

### 3.3 Input Types

| Field type  | Expected behavior                                                                                      |
| ----------- | ------------------------------------------------------------------------------------------------------ |
| Text        | Appropriate text keyboard on mobile; trim unnecessary surrounding whitespace where appropriate.        |
| Email       | Email-appropriate keyboard on mobile; validate format without assuming the address exists.             |
| Phone       | Country-aware input, visible country code, and normalized value for backend processing.                |
| Amount      | Numeric input, explicit currency, and consistent monetary formatting.                                  |
| Password    | Secure input, visibility control where appropriate, and password-manager compatibility.                |
| Search      | Clear search action and appropriate empty/loading states.                                              |
| Select      | Clear available options and selected value; use native selection controls where appropriate on mobile. |
| Checkbox    | Independent binary choice, with a clear associated label.                                              |
| Radio group | Single selection from a small, mutually exclusive set of options.                                      |
| Date/time   | Locale-aware presentation and an appropriate platform control.                                         |
| Textarea    | Suitable for longer text; communicate any applicable length constraint.                                |
| File upload | Explicit file requirements, upload progress, and recoverable failure handling.                         |

Do not use a complex control where a simpler native or standard input is sufficient.

## 4. Validation Behavior

### 4.1 Validation Responsibilities

Validation has two distinct responsibilities:

**Client-side validation**

- Provides immediate feedback.
- Checks basic formats and required fields.
- Prevents obviously invalid submissions.
- Improves the user's ability to correct mistakes.

**Server-side validation**

- Remains authoritative.
- Enforces business rules, permissions, data integrity, and security constraints.
- Revalidates all submitted data, regardless of client-side results.

A successful client-side validation must never be treated as proof that the submitted data is valid or authorized.

### 4.2 Validation Timing

Use the following default behavior:

| Event            | Expected behavior                                                     |
| ---------------- | --------------------------------------------------------------------- |
| Initial render   | Do not display errors before the user interacts with the form.        |
| Field blur       | Validate the field when sufficient information is available.          |
| Form submission  | Validate all applicable fields.                                       |
| Server response  | Display field-specific or form-level errors as appropriate.           |
| Field correction | Clear or update the corresponding error when the input becomes valid. |

Avoid validating every keystroke in a way that produces distracting or premature error messages.

### 4.3 Error Presentation

Field errors must:

- Appear close to the affected field.
- Identify the problem in plain language.
- Explain the correction when possible.
- Be programmatically associated with the relevant input.
- Be announced to assistive technologies.

For forms containing multiple errors, provide a concise error summary when it improves navigation and recovery.

After failed submission:

- Move focus to the error summary or the first invalid field, depending on the form structure.
- Preserve valid and recoverable user input.
- Do not reset the entire form because one field is invalid.

Use form-level errors for problems that cannot be attributed to a specific field, such as temporary service unavailability.

### 4.4 Error Message Quality

Error messages must be actionable and localized.

| Avoid         | Prefer                                               |
| ------------- | ---------------------------------------------------- |
| Invalid input | Enter a valid email address.                         |
| Error 400     | Some information needs to be corrected.              |
| Failed        | We could not process your request. Please try again. |
| Required      | Enter your phone number.                             |

The exact message must reflect the actual validation failure. Do not expose internal exceptions, database messages, provider responses, or technical implementation details.

## 5. Domain-Specific Input Rules

### 5.1 Phone Numbers

Phone number fields must:

- Support Cameroon numbers and international numbers where the use case permits.
- Display the selected country calling code clearly.
- Allow users to enter numbers in familiar local formats.
- Normalize numbers into a consistent backend representation, preferably E.164 where supported.
- Avoid assuming that a number is valid merely because its length matches an expected pattern.

The interface must not silently change the selected country or discard meaningful digits.

Exact accepted number formats and verification requirements must follow the backend contract.

### 5.2 Monetary Amounts

Monetary inputs must:

- Display the applicable currency explicitly, including XAF where used.
- Accept numeric values using a predictable input method.
- Format displayed amounts consistently with the selected locale.
- Prevent unsupported characters and invalid numeric values.
- Preserve the intended amount when formatting or changing focus.

The frontend must not invent minimum or maximum donation limits. These must come from validated product and backend rules.

Financial calculations and amount validation must use appropriate decimal or integer representations. Avoid JavaScript floating-point arithmetic for authoritative monetary calculations.

### 5.3 Passwords and Verification Codes

Password fields must:

- Use secure input behavior.
- Support password managers and appropriate autofill behavior.
- Provide a visibility toggle when useful.
- Display password requirements before or during entry when applicable.

OTP and other verification-code inputs must:

- Clearly communicate their purpose and expiration when known.
- Support mobile autofill where available.
- Allow correction and re-entry.
- Provide clear feedback for invalid, expired, or already-used codes.

Never log passwords, OTPs, access tokens, or other authentication secrets.

### 5.4 File Uploads

Where file uploads are required by an authorized workflow:

- Explain accepted file types and size limits before selection.
- Display the selected file name and upload progress.
- Allow removal or replacement before submission.
- Provide recoverable feedback for upload failures.
- Validate file type, size, and access permissions on the backend.

Actual file limits and permitted formats must be defined by the relevant feature and backend contract.

Beneficiary documents must never become publicly accessible through an upload or preview interface.

## 6. Form Submission States

Every asynchronous form submission must have an explicit state.

| State      | Interface behavior                                          |
| ---------- | ----------------------------------------------------------- |
| Idle       | Inputs and submission action are available.                 |
| Validating | Invalid fields are identified before submission.            |
| Submitting | Show progress and prevent unintended repeated submissions.  |
| Success    | Confirm completion and provide the appropriate next action. |
| Error      | Explain the failure and provide a safe recovery path.       |
| Pending    | Communicate that the operation is not yet confirmed.        |

Submission controls must communicate when an operation is in progress. Do not leave users uncertain whether their action was received.

For financial operations, disabling the submit button alone is insufficient protection against duplicate transactions. The backend must enforce idempotency and authoritative transaction processing.

A pending payment must not be displayed as successful. Refer to `payment-processing.md` for payment lifecycle requirements.

## 7. Form-Specific Requirements

### 7.1 Public and Guest Donation Forms

Donation forms must follow the established guest donation flow and its four-stage maximum.

Implementation requirements:

- Account creation must not be required.
- Only information necessary to process the donation may be requested.
- One-time and recurring contribution options must be represented clearly.
- Weekly frequency must be communicated explicitly for recurring contributions.
- Payment-related validation must distinguish invalid input from an unresolved provider response.
- Marketing consent, if offered, must remain separate from consent necessary to process the donation.
- A successful donation must not depend on creating an account.

See:

- `user-flows/guest-one-time-donation.md`
- `user-flows/guest-recurring-donation.md`
- `user-flows/payment-processing.md`

### 7.2 Account and Authentication Forms

Authentication forms must:

- Request only the credentials needed for the selected authentication method.
- Provide clear recovery paths for incorrect or expired credentials.
- Avoid revealing whether an account exists through unnecessarily specific error messages.
- Preserve non-sensitive information when a recoverable authentication error occurs.

Account verification and guest recurring-donation management must follow the applicable secure verification mechanisms.

### 7.3 Recurring Donation Management Forms

Changes to an existing recurring commitment must clearly identify:

- The current commitment.
- The proposed change.
- When the change takes effect.
- Any relevant consequences for future contributions.

Cancellation must require an explicit confirmation that explains its effect on future scheduled contributions.

Do not present cancellation of a recurring commitment as equivalent to refunding an already executed transaction.

### 7.4 Frontline and Administrative Forms

Operational forms must:

- Display only fields authorized for the current user and task.
- Avoid requesting sensitive information that is not necessary.
- Clearly distinguish editable fields from read-only information.
- Preserve entered data when recoverable errors occur.
- Handle concurrent updates and record conflicts explicitly.
- Communicate when a change has been saved successfully.

Authorization must be enforced by the backend, not inferred from the visibility of a form field.

## 8. Web and Native Mobile Behavior

The same validation rules must apply across platforms, but form presentation must respect platform conventions.

**Web**

- Use appropriate input types and semantic form elements.
- Support keyboard navigation and visible focus.
- Keep field labels, errors, and instructions associated with their controls.
- Ensure responsive layouts do not hide validation feedback.

**Native mobile**

- Use appropriate native keyboards and input controls.
- Set keyboard types according to the field's purpose.
- Keep focused fields and validation messages visible when the keyboard is open.
- Provide a predictable next/done keyboard action.
- Avoid unnecessarily long forms and excessive scrolling.
- Respect platform accessibility settings and text scaling.

Do not force identical web and mobile layouts merely to maintain visual consistency.

## 9. Localization and Accessibility

All labels, helper text, validation messages, button labels, and submission feedback must use the application's localization system.

Requirements:

- Support French and English.
- Avoid hardcoded user-facing strings in components.
- Allow localized date, number, and currency presentation.
- Ensure translated messages remain clear and actionable.
- Support keyboard and assistive-technology navigation.
- Provide visible focus indicators.
- Associate instructions and errors with their fields.
- Do not communicate validity through color alone.
- Ensure controls have accessible names and appropriate touch targets.

See `01-product-foundations/localization-strategy.md` and `10-accessibility/` for broader requirements.

## 10. Acceptance Criteria

A form is ready for implementation approval when:

- Its purpose and required information are clearly defined.
- Every field has a persistent label and appropriate input type.
- Required and optional fields are distinguishable.
- Client-side and server-side validation responsibilities are separated.
- Errors are localized, actionable, and accessible.
- Recoverable errors do not unnecessarily erase user input.
- Loading, success, pending, and failure states are defined where applicable.
- Duplicate financial submissions are addressed through backend idempotency.
- Sensitive information is not exposed in logs or public interfaces.
- Web and mobile implementations respect their respective interaction conventions.
- No unvalidated business rule has been introduced by the interface.

## 11. Open Implementation Decisions

The following details must be confirmed against product requirements and backend contracts before implementation:

| ID       | Decision required                                                             |
| -------- | ----------------------------------------------------------------------------- |
| FORM-001 | Exact required donor information for each donation method.                    |
| FORM-002 | Accepted phone number formats and verification requirements.                  |
| FORM-003 | Donation amount limits and permitted precision.                               |
| FORM-004 | Password policy and supported authentication methods.                         |
| FORM-005 | File types, size limits, and upload requirements for operational workflows.   |
| FORM-006 | Exact field-level validation rules for beneficiary and institutional records. |

These are implementation dependencies, not permission to invent default business rules.

## 12. Maintenance

Update this document when shared form behavior, validation standards, platform conventions, or security requirements change.

Feature-specific fields and business rules should remain in their corresponding screen specifications or product documentation rather than being duplicated here.

**End of document.**s
