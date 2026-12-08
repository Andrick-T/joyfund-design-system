# Component Inventory

**Status:** Approved  
**Scope:** JoyFund Web and Native Mobile  
**Parent:** `joyfund/06-components/component-principles.md`

## 1. Purpose

This inventory defines the reusable components required by the JoyFund design system.

It establishes the component scope and identifies their classification and platform coverage.

It is an inventory, not a component implementation specification. Detailed properties, variants, states, and usage examples belong in individual component specifications.

## 2. Foundational Components

| Component   | Responsibility                             | Web | Mobile  |
| ----------- | ------------------------------------------ | --- | ------- |
| Button      | Primary, secondary, and contextual actions | Yes | Yes     |
| Icon Button | Compact icon-based actions                 | Yes | Yes     |
| Link        | Navigation to another destination          | Yes | Yes     |
| Text        | Standard interface text                    | Yes | Yes     |
| Heading     | Structured content headings                | Yes | Yes     |
| Icon        | Consistent interface iconography           | Yes | Yes     |
| Avatar      | User identity representation               | Yes | Yes     |
| Badge       | Short status or category indicator         | Yes | Yes     |
| Divider     | Visual separation of content               | Yes | Yes     |
| Text Field  | Single-line text input                     | Yes | Yes     |
| Text Area   | Multi-line text input                      | Yes | Yes     |
| Checkbox    | Independent binary selection               | Yes | Yes     |
| Radio Group | Single selection from a set                | Yes | Yes     |
| Switch      | Immediate binary setting control           | Yes | Yes     |
| Select      | Selection from available options           | Yes | Adapted |
| Spinner     | Indication of ongoing activity             | Yes | Yes     |
| Skeleton    | Placeholder for loading content            | Yes | Yes     |

## 3. Composite Components

| Component           | Responsibility                                         | Web     | Mobile  |
| ------------------- | ------------------------------------------------------ | ------- | ------- |
| Form Field          | Label, input, hint, and validation message composition | Yes     | Yes     |
| Search Field        | Search input with contextual controls                  | Yes     | Yes     |
| Dropdown Menu       | Contextual action and option menu                      | Yes     | Adapted |
| Tabs                | Switching between related content views                | Yes     | Adapted |
| Modal Dialog        | Focused overlay interaction                            | Yes     | Adapted |
| Bottom Sheet        | Contextual mobile overlay                              | Adapted | Yes     |
| Toast               | Temporary non-blocking feedback                        | Yes     | Adapted |
| Alert               | Persistent contextual feedback                         | Yes     | Yes     |
| Confirmation Dialog | Confirmation before consequential actions              | Yes     | Adapted |
| Tooltip             | Supplementary contextual information                   | Yes     | No      |
| Pagination          | Navigation through paginated results                   | Yes     | No      |
| Breadcrumbs         | Hierarchical location navigation                       | Yes     | No      |
| Empty State         | Explanation and recovery action for empty content      | Yes     | Yes     |
| Error State         | Explanation and recovery action after failure          | Yes     | Yes     |
| Progress Indicator  | Visual representation of task or process progress      | Yes     | Yes     |
| Date Picker         | Date selection                                         | Yes     | Adapted |
| File Upload         | File selection and upload interaction                  | Yes     | Adapted |

## 4. Domain Components

### 4.1 Campaign

| Component         | Responsibility                                  | Web | Mobile |
| ----------------- | ----------------------------------------------- | --- | ------ |
| Campaign Card     | Campaign preview for discovery and lists        | Yes | Yes    |
| Campaign Header   | Campaign identity and primary information       | Yes | Yes    |
| Campaign Progress | Raised amount and funding progress              | Yes | Yes    |
| Campaign Status   | Campaign availability or lifecycle status       | Yes | Yes    |
| Campaign Metadata | Category, location, dates, and relevant details | Yes | Yes    |
| Campaign Media    | Campaign photography and media presentation     | Yes | Yes    |

### 4.2 Donation

| Component                  | Responsibility                                                       | Web | Mobile |
| -------------------------- | -------------------------------------------------------------------- | --- | ------ |
| Donation Amount Selector   | Selection of contribution amount                                     | Yes | Yes    |
| Donation Type Selector     | One-time or recurring contribution selection                         | Yes | Yes    |
| Donation Summary           | Review of contribution details before payment                        | Yes | Yes    |
| Donor Information Form     | Collection of minimum donor information                              | Yes | Yes    |
| Payment Method Selector    | Selection of an available payment method                             | Yes | Yes    |
| Payment Status             | Pending, successful, or failed payment presentation                  | Yes | Yes    |
| Donation Confirmation      | Confirmation and receipt access after donation                       | Yes | Yes    |
| Recurring Donation Summary | Presentation of recurring commitment details                         | Yes | Yes    |
| Recurring Donation Status  | Active, paused, or cancelled commitment presentation where supported | Yes | Yes    |

### 4.3 Donor Account

| Component               | Responsibility                               | Web | Mobile |
| ----------------------- | -------------------------------------------- | --- | ------ |
| Donor Profile Summary   | Overview of donor account information        | Yes | Yes    |
| Donation History Item   | Individual donation record presentation      | Yes | Yes    |
| Recurring Donation Item | Individual recurring commitment presentation | Yes | Yes    |
| Receipt Item            | Access to a donation receipt                 | Yes | Yes    |

### 4.4 Frontline Operations

| Component                    | Responsibility                                            | Web | Mobile |
| ---------------------------- | --------------------------------------------------------- | --- | ------ |
| Beneficiary Summary          | Authorized overview of beneficiary information            | Yes | Yes    |
| Beneficiary Status           | Presentation of an authorized beneficiary workflow status | Yes | Yes    |
| Assigned Task Item           | Presentation of an assigned operational task              | Yes | Yes    |
| Case Activity Item           | Presentation of an authorized case activity               | Yes | Yes    |
| Document Attachment Item     | Presentation of an authorized document reference          | Yes | Yes    |
| Operational Status Indicator | Presentation of an operational status                     | Yes | Yes    |

## 5. Administrative Components

| Component               | Responsibility                                            | Web | Mobile  |
| ----------------------- | --------------------------------------------------------- | --- | ------- |
| Data Table              | Structured presentation of administrative records         | Yes | No      |
| Filter Bar              | Filtering of record collections                           | Yes | Adapted |
| Sort Control            | Sorting of record collections                             | Yes | Adapted |
| Bulk Action Bar         | Actions applied to selected records                       | Yes | No      |
| Stat Summary            | Compact presentation of operational metrics               | Yes | Adapted |
| Activity Timeline       | Chronological presentation of events                      | Yes | Yes     |
| User Role Indicator     | Presentation of an assigned role                          | Yes | Yes     |
| Permission-aware Action | Action presentation based on supplied authorization state | Yes | Yes     |

## 6. Platform Components

Some components rely on platform-specific conventions and should not be forced into a shared visual implementation.

| Component                      | Responsibility                                               | Web | Mobile |
| ------------------------------ | ------------------------------------------------------------ | --- | ------ |
| Web Navigation Item            | Navigation within the Web application                        | Yes | No     |
| Mobile Tab Bar                 | Primary mobile destination navigation                        | No  | Yes    |
| Mobile Header                  | Native screen header and contextual actions                  | No  | Yes    |
| Web Sidebar                    | Persistent application navigation                            | Yes | No     |
| Web Data Toolbar               | Administrative list controls                                 | Yes | No     |
| Native Action Sheet            | Native contextual action presentation                        | No  | Yes    |
| Native Permission Prompt Entry | Contextual explanation before requesting a system permission | No  | Yes    |

## 7. Inventory Boundaries

The following rules prevent unnecessary component growth:

1. Do not create separate components for content that can be represented by a documented variant of an existing component.
2. Do not create a component solely because the same markup appears twice. Reuse is justified by a stable responsibility or behavior.
3. Do not create separate donor and frontline versions when the same component can adapt through explicit properties and authorized data.
4. Do not embed business authorization inside presentation components.
5. Do not treat entire screens, dashboards, or multi-step workflows as components. They belong to screen specifications and experience patterns.
6. Do not duplicate components across Web and Mobile when a shared concept with platform-specific implementations is sufficient.

## 8. Implementation Priority

The inventory is a target scope, not a requirement to implement every component at once.

Implementation should follow actual screen and workflow dependencies.

Foundational components should be established before composite components. Domain components should be implemented when their corresponding screens and workflows require them.

Each component must have an individual specification before being treated as a stable shared component.

## 9. Inventory Maintenance

This inventory must be updated when:

- A new reusable component is approved.
- A component is deprecated or replaced.
- A component changes classification or platform coverage.
- Two components are consolidated.
- A platform-specific implementation becomes necessary.

Every addition must have a clear responsibility and a demonstrated need within the JoyFund application.
