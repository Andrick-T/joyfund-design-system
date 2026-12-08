# Token Architecture

**Status:** Proposed  
**Version:** 1.0.0  
**Scope:** Shared Design System, Web Application, and Native Mobile Application

## 1. Purpose

This document defines the technical architecture, structure, naming conventions, reference model, and consumption rules for JoyFund design tokens.

It establishes a single maintainable source of truth for visual values shared across the web and native mobile applications.

The architecture must:

- Preserve the distinction between primitive, semantic, and platform tokens.
- Avoid duplicated values and conflicting definitions.
- Support machine-readable source files.
- Allow platform-specific output without duplicating design decisions.
- Remain independent of any particular frontend framework.
- Support validation, versioning, and controlled evolution.

## 2. Architectural Decisions

The following decisions define the official token architecture.

| Concern                  | Decision                                           |
| ------------------------ | -------------------------------------------------- |
| Source format            | JSON                                               |
| Source of truth          | Version-controlled token files in this directory   |
| Token layers             | Primitives, semantic, platform                     |
| Reference model          | Explicit token references                          |
| Naming convention        | Lowercase dot-separated paths                      |
| Token values             | Explicit and typed                                 |
| Shared values            | Defined once in primitives                         |
| Interface implementation | Consumes semantic tokens by default                |
| Platform adaptation      | Defined separately from shared tokens              |
| Generated assets         | Derived outputs, never manually maintained sources |
| Validation               | Automated JSON, reference, and schema validation   |

The token architecture is framework-independent.

No framework-specific syntax should appear in the canonical source files.

## 3. Directory and File Structure

The official structure is:

```text
05-design-tokens/
│
├── README.md
├── token-architecture.md
│
├── primitives/
│   ├── colors.json
│   ├── typography.json
│   ├── spacing.json
│   ├── sizing.json
│   ├── borders.json
│   ├── elevation.json
│   ├── breakpoints.json
│   └── motion.json
│
├── semantic/
│   ├── colors.json
│   ├── typography.json
│   ├── spacing.json
│   ├── borders.json
│   ├── elevation.json
│   └── motion.json
│
└── platform/
    ├── web.json
    └── mobile.json
```

Each file must contain only the token categories indicated by its location and filename.

Do not create additional files solely to split a small number of related tokens.

A new file or category must have a clear maintenance or implementation benefit.

## 4. Token Layer Architecture

The architecture has three layers.

<escape>```text
Primitive Tokens
│
▼
Semantic Tokens
│
▼
Platform Tokens
│
▼
Platform Build Outputs
│
├── Web CSS Variables
└── Native Mobile Resources

````</escape>

### 4.1 Primitive layer

Primitives define the foundational values of the visual system.

They do not describe a specific component or interface purpose.

Examples:

- `color.green.500`
- `color.blue.500`
- `spacing.16`
- `radius.md`
- `shadow.2`
- `duration.standard`

Primitive values must be defined once and reused through references.

### 4.2 Semantic layer

Semantic tokens assign interface meaning to primitive values.

Examples:

- `color.text.primary`
- `color.surface.page`
- `color.border.default`
- `color.action.primary`
- `spacing.form.field-gap`
- `motion.duration.standard`

This is the preferred layer for application components.

Semantic tokens may reference primitives or other approved semantic tokens when the relationship is intentional and unambiguous.

Avoid unnecessary chains of references.

### 4.3 Platform layer

Platform tokens define implementation-specific adaptations.

Examples:
- Web font rendering and CSS-specific values.
- Native typography adjustments.
- Native control dimensions.
- Platform-specific interaction and elevation behavior.

Platform tokens may reference shared primitives and semantic tokens.

They must not redefine shared brand meanings or introduce conflicting design decisions.

Platform tokens are overrides or adaptations, not independent design systems.

## 5. Canonical JSON Structure

All source files must use valid JSON.

Each token is represented by an object containing:
- `$value`: the literal value or reference.
- `$type`: the token data type.

Optional metadata may include:
- `$description`: a concise explanation of purpose or usage.
- `$deprecated`: whether the token is deprecated.

Example:

```json
{
  "color": {
    "green": {
      "500": {
        "$type": "color",
        "$value": "#237A50",
        "$description": "Primary JoyFund green."
      }
    }
  }
}
````

The structure is intentionally compatible with the Design Tokens Community Group (DTCG) token model.

Use DTCG-compatible conventions wherever practical. Any extension must be documented and must not make token files difficult to process with standard tooling.

### 5.1 Group objects

Groups organize related tokens.

A group:

- Must not contain `$value`.
- May contain nested groups and tokens.
- Must use meaningful names.
- Must not be used to introduce arbitrary organizational depth.

### 5.2 Token objects

A token object must:

- Contain one `$value`.
- Declare its `$type`.
- Use a value compatible with the declared type.
- Avoid embedding unrelated information.

### 5.3 Descriptions

Descriptions should explain intent, not repeat the token name.

Good:

`Primary text color used for essential interface content.`

Avoid:

`The primary text primary color.`

Descriptions should be concise and useful to designers and developers.

## 6. Token Data Types

The following token types are approved for JoyFund.

| Type            | Purpose                     | Example                  |
| --------------- | --------------------------- | ------------------------ |
| `color`         | Color values                | `#237A50`                |
| `dimension`     | Lengths, sizes, and spacing | `16px`                   |
| `fontFamily`    | Font family                 | `Inter`                  |
| `fontWeight`    | Font weight                 | `600`                    |
| `fontSize`      | Font size                   | `16px`                   |
| `lineHeight`    | Line height                 | `1.5`                    |
| `letterSpacing` | Character spacing           | `0px`                    |
| `duration`      | Animation duration          | `180ms`                  |
| `cubicBezier`   | Easing curve                | `[0.2, 0, 0, 1]`         |
| `number`        | Unitless numeric values     | `0.48`                   |
| `shadow`        | Shadow definitions          | Structured shadow object |
| `border`        | Border definitions          | Structured border object |

Composite types must follow a consistent structure.

For example, a shadow must preserve its constituent properties:

```json
{
  "$type": "shadow",
  "$value": {
    "color": "#1F2926",
    "offsetX": "0px",
    "offsetY": "4px",
    "blur": "12px",
    "spread": "0px",
    "alpha": 0.08
  }
}
```

The canonical representation must preserve the information required by both web and native implementations.

Platform transformers are responsible for converting composite values into the appropriate output format.

## 7. Token References

References allow multiple tokens to reuse a single authoritative value.

Use explicit token references rather than copying values.

Canonical reference syntax:

```json
{
  "color": {
    "text": {
      "brand": {
        "$type": "color",
        "$value": "{color.green.500}"
      }
    }
  }
}
```

The referenced token must exist in the resolved token collection.

### 7.1 Reference rules

- References must resolve to an existing token.
- References must preserve compatible data types.
- Circular references are prohibited.
- References must not depend on runtime application state.
- References must not point to arbitrary external files or URLs.
- Avoid long reference chains.
- Prefer direct references to the authoritative token.

### 7.2 Cross-file references

References may cross file boundaries after the token collection has been loaded and combined.

The build process must resolve references against the complete applicable collection, not against individual files in isolation.

A reference that cannot be resolved must fail validation.

### 7.3 Reference precedence

When a token is referenced, its value must be resolved before platform output is generated.

The generated output must contain final values or valid platform-native references, not unresolved canonical references.

## 8. Naming Convention

Token paths must use lowercase dot-separated naming.

Examples:

```text
color.green.500
color.text.primary
color.surface.page
spacing.16
spacing.form.field-gap
typography.body.font-size
border.radius.md
elevation.shadow.2
motion.duration.standard
motion.easing.standard
```

### 8.1 Naming rules

- Use lowercase names.
- Separate hierarchy levels with dots in documentation and references.
- Use hyphens for multiword segments where necessary.
- Use descriptive semantic names.
- Keep primitive names independent of component usage.
- Keep semantic names independent of platform implementation.

### 8.2 Prohibited naming

Avoid names such as:

- `color1`
- `green-main-new`
- `button-green`
- `homepage-spacing`
- `mobile-blue`
- `temporary-value`

Do not encode a temporary implementation detail into a permanent token name.

## 9. Primitive Token Rules

Primitive values must reflect the approved visual foundations.

### 9.1 Colors

Use the approved brand, neutral, surface, and semantic color values.

Color primitives must not embed component roles such as button background or text color.

### 9.2 Typography

Typography primitives must define reusable font families, weights, sizes, line heights, and letter spacing.

Composite typography styles should be assembled through semantic tokens or a documented typography structure.

### 9.3 Spacing and sizing

Spacing and sizing primitives must preserve the approved 4px-based spacing system and the dimensions established in the visual foundation documents.

Do not introduce arbitrary spacing values when an existing primitive is appropriate.

### 9.4 Borders and elevation

Border widths, radii, and shadow definitions must correspond to their approved foundations.

Do not use shadows or border values to create undocumented visual hierarchy.

### 9.5 Breakpoints

Web breakpoints must correspond to the approved responsive grid definitions.

Native mobile layout adaptation must not be forced into the web breakpoint system.

### 9.6 Motion

Motion primitives must preserve the approved duration and easing definitions.

Do not define a new animation duration inside a component when an existing motion token is suitable.

## 10. Semantic Token Rules

Semantic tokens express interface intent.

The semantic layer must provide tokens for recurring visual responsibilities, including:

### Color

- Text.
- Surfaces.
- Borders.
- Actions.
- Focus.
- Disabled states.
- Feedback and status.

### Typography

- Display styles.
- Headings.
- Body text.
- Labels.
- Captions.
- Overlines.

### Spacing

- Page gutters.
- Section spacing.
- Form spacing.
- Component internal spacing.
- Content grouping.

### Borders

- Default borders.
- Strong borders.
- Focus borders.
- Semantic borders.
- Radius roles.

### Elevation

- Base surfaces.
- Raised surfaces.
- Menus and popovers.
- Dialogs and overlays.

### Motion

- Durations.
- Easing.
- Standard transitions.
- Enter and exit behavior.

Semantic tokens should be introduced when a visual role is reused or when central control is important for consistency and accessibility.

Do not create semantic tokens for every isolated pixel value.

## 11. Platform Token Rules

Platform files contain only justified implementation adaptations.

### 11.1 Web

The web platform may define:

- CSS-specific typography adjustments.
- Browser rendering adaptations.
- CSS custom property mappings.
- Web-specific focus and interaction dimensions.
- Web-specific motion implementation values.

### 11.2 Native mobile

The mobile platform may define:

- Native typography rendering adjustments.
- Native control dimensions.
- Platform-specific touch interaction dimensions.
- Native elevation and shadow mappings.
- Native navigation and transition adaptations.

### 11.3 Platform restrictions

Platform tokens must:

- Reference shared values where possible.
- Explain why an override exists.
- Avoid redefining brand colors.
- Avoid introducing conflicting semantic meanings.
- Remain limited to the platform that requires them.

Do not create platform overrides merely because web and mobile use different technologies.

## 12. Token Resolution and Build Process

The token build process must follow a predictable sequence:

1. Load the applicable primitive files.
2. Load the applicable semantic files.
3. Load the selected platform file.
4. Combine the token collections.
5. Validate token structure and data types.
6. Resolve all references.
7. Detect missing references and circular dependencies.
8. Apply documented platform adaptations.
9. Generate platform-specific output.
10. Validate generated output before it is consumed.

The build process must be deterministic.

The same source files and configuration must produce the same output.

### 12.1 Generated outputs

Possible generated outputs include:

| Platform       | Output                             |
| -------------- | ---------------------------------- |
| Web            | CSS custom properties              |
| Native mobile  | Platform-compatible resource files |
| Design tooling | Compatible token exchange format   |

Generated files must be treated as build artifacts.

Do not manually edit generated token outputs.

If a token value needs to change, update its canonical source file and regenerate the outputs.

### 12.2 Build failure

The token build must fail when:

- JSON is invalid.
- A token has an invalid structure.
- A reference cannot be resolved.
- A circular reference exists.
- A token value does not match its declared type.
- A platform override violates the architecture.

Do not silently substitute missing token values with arbitrary defaults.

## 13. Consumption Rules

### 13.1 Application components

Reusable components must consume semantic tokens wherever an appropriate token exists.

Examples:

- A button consumes action, text, border, spacing, and motion tokens.
- A form field consumes surface, text, border, focus, and typography tokens.
- A campaign panel consumes surface, text, spacing, border, and elevation tokens.

### 13.2 Direct primitive consumption

Direct primitive usage is appropriate when:

- Defining semantic tokens.
- Implementing a genuinely low-level visual primitive.
- Supporting a documented technical requirement that has no semantic equivalent.

Do not use primitive colors directly throughout ordinary application components.

### 13.3 Platform consumption

Platform outputs must be consumed through the established platform implementation layer.

Application components must not independently reconstruct token values.

### 13.4 Business logic separation

Design tokens must never define:

- Payment status.
- Donation authorization.
- User permissions.
- Campaign eligibility.
- Transaction success.
- Backend validation rules.

Tokens may define how these states are presented, but the actual state must come from application and backend logic.

## 14. Validation and Quality Assurance

Token validation must include:

### Structural validation

- Valid JSON syntax.
- Valid token and group structure.
- Required `$type` and `$value` fields.
- Valid metadata structure.

### Reference validation

- All references resolve.
- No circular references exist.
- Reference types are compatible.

### Value validation

- Colors use valid color notation.
- Dimensions use approved units.
- Font weights and numeric values are valid.
- Durations are non-negative.
- Easing definitions contain valid values.
- Composite structures follow their declared types.

### Design-system validation

- Primitive values match approved foundation documents.
- Semantic tokens have clear meanings.
- Platform overrides are justified.
- Accessibility requirements are preserved.
- Deprecated tokens have migration guidance.

Validation must run before token outputs are integrated into the applications.

## 15. Versioning and Deprecation

Token changes must follow `00-governance/versioning-and-change-management.md`.

### Non-breaking changes

Examples:

- Adding a new token.
- Adding a description.
- Introducing a documented platform adaptation.

### Potentially breaking changes

Examples:

- Renaming a token.
- Removing a token.
- Changing a token's type.
- Changing a semantic meaning.
- Changing a shared value with broad component impact.

Deprecated tokens must:

- Be explicitly marked.
- Have a documented replacement.
- Remain available during the agreed migration period.
- Be removed only after dependent implementations are updated.

Never silently remove a token used by the applications.

## 16. Implementation Constraints

The following constraints are mandatory:

1. Canonical token files use JSON.
2. Primitive, semantic, and platform layers remain distinct.
3. Semantic tokens are the default consumption layer.
4. Token references are explicit and resolvable.
5. Circular references are prohibited.
6. Platform overrides require justification.
7. Generated outputs are never the source of truth.
8. Token validation must be automated.
9. Application business logic remains independent of design tokens.
10. Token changes follow design governance and versioning rules.

## 17. Acceptance Criteria

The architecture is ready for implementation when:

- The canonical JSON structure is established.
- All token categories have defined data types.
- Reference syntax and resolution rules are documented.
- Primitive, semantic, and platform layers are clearly separated.
- Naming conventions are consistent.
- Platform output generation is deterministic.
- Validation can detect structural and reference errors.
- Application components can consume semantic tokens.
- Generated assets are reproducible.
- The architecture supports both web and native mobile without duplicating shared design decisions.

---

**Document ownership:** JoyFund Product and Design  
**Related documents:** `README.md`, `04-visual-foundations/`, `00-governance/design-governance.md`, `00-governance/versioning-and-change-management.md`, `06-components/`, `12-platform-implementation/`.
