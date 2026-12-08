# User Personas

**Document:** User Personas  
**Project:** JoyFund  
**Version:** 1.0.0  
**Status:** Proposed  
**Last Updated:** December 2026  
**Applies To:** Web Application, Native Mobile Application, Shared Product Experience

---

## 1. Purpose

This document defines the primary user personas that guide product design and user experience decisions for JoyFund.

Personas represent distinct patterns of user needs, motivations, behaviors, expectations, and constraints. They provide a practical reference for understanding who the platform serves and why different users interact with it.

They should inform:

- User journey design.
- Information architecture.
- Navigation decisions.
- Interaction patterns.
- Interface prioritization.
- Content and localization decisions.
- Accessibility considerations.
- Platform-specific experience design.
- Usability testing and product validation.

These personas are working design models. They are not intended to represent every individual who may use JoyFund, nor should they be treated as verified demographic research.

They must evolve as actual user research, product analytics, stakeholder feedback, and operational experience become available.

## 2. Persona Methodology

### 2.1 Personas and System Roles Are Different

A persona describes a user's goals and behavior. A system role defines what an authenticated user is authorized to access or perform.

For example:

- A recurring donor and an occasional donor may both interact with the platform as public users or through the same donor account role.
- A frontline professional may have a specific operational role but exhibit different needs depending on their responsibilities and working environment.
- An administrative user may require different workflows depending on whether they are managing an institution or overseeing the entire platform.

Personas must therefore not be used as substitutes for the formal role and permission model.

### 2.2 Persona Categories

JoyFund personas are grouped into three categories:

1. **Public and donor personas:** people discovering campaigns and making contributions.
2. **Operational personas:** authenticated users performing frontline and institutional activities.
3. **Stakeholder perspectives:** people whose interests and protection requirements must influence the product, even when they are not direct platform users.

### 2.3 Research Status

The personas in this document are initial design hypotheses based on the established product direction and operating context.

No demographic profile, income level, age range, technical proficiency, or behavioral statistic should be considered validated unless supported by actual research.

The personas should be validated through interviews, usability testing, operational observation, and feedback from relevant stakeholders.

---

## 3. Primary Public and Donor Personas

### Persona 01 — The First-Time Guest Donor

**Persona ID:** JF-P01  
**Category:** Public / Donor  
**Authentication:** Not required  
**Primary Platform:** Web and mobile browser; native mobile where appropriate  
**Engagement Pattern:** Occasional

#### Profile

An individual who discovers a JoyFund campaign through a shared link, QR code, social media publication, or recommendation.

This person may have little or no prior experience with JoyFund. They want to understand the campaign and decide whether to contribute without going through an unnecessary registration process.

They may be using a mobile device and may not intend to become a regular platform user.

#### Primary Goals

- Understand what the campaign is about.
- Determine whether the campaign is relevant to their interests.
- Identify how their contribution may support the stated objective.
- Make a contribution quickly and confidently.
- Receive confirmation of the transaction.
- Access a receipt without creating an account.

#### Motivations

- A personal connection to the campaign.
- A recommendation from someone they trust.
- An interest in supporting a social or humanitarian cause.
- A desire to contribute to a specific need.
- Confidence in the information presented.

#### Behaviors and Expectations

- Arrives directly on a campaign page.
- Expects campaign information to be available immediately.
- May not want to browse the entire platform.
- Prefers a clear contribution process.
- Expects transparent payment information.
- May abandon the process if unnecessary requirements appear.
- Does not necessarily want an account.

#### Frustrations and Barriers

- Mandatory registration before donating.
- Excessive personal information requirements.
- Unclear campaign objectives.
- Unexplained fees or payment instructions.
- Confusing payment redirects.
- Uncertain payment status.
- Missing confirmation or receipt.
- Poor performance on mobile connections.

#### UX Requirements

- Public campaign access without authentication.
- Direct campaign entry through URLs and QR codes.
- Clear campaign information hierarchy.
- Guest donation support.
- Minimal required donor information.
- Explicit contribution amount and frequency.
- Clear payment processing and outcome states.
- Receipt availability without account creation.
- French and English language support.
- Mobile-responsive campaign and donation interfaces.

#### Success Criteria

The donor can understand the campaign, make an informed decision, complete a guest contribution, and receive appropriate confirmation without being forced to create an account.

---

### Persona 02 — The Recurring Donor

**Persona ID:** JF-P02  
**Category:** Donor  
**Authentication:** Optional account; secure verification required for guest management  
**Primary Platform:** Native mobile and web  
**Engagement Pattern:** Regular

#### Profile

An individual who wants to support a campaign or cause consistently through recurring contributions.

This person values continuity and convenience but needs to understand and retain control over their ongoing financial commitment.

The recurring donor may have a JoyFund account or may have established a recurring contribution as a guest.

#### Primary Goals

- Establish a recurring contribution.
- Select an amount and understand its frequency.
- Know when future contributions are expected.
- Review the status of an existing commitment.
- Modify eligible contribution details.
- Cancel future contributions when necessary.
- Access relevant transaction history and receipts.

#### Motivations

- Long-term commitment to a cause.
- Desire to provide consistent support.
- Convenience of recurring contributions.
- Confidence in the platform's reliability.
- Ability to manage commitments transparently.

#### Behaviors and Expectations

- May contribute weekly.
- Expects recurring terms to be clearly explained.
- May review their commitments periodically.
- Expects cancellation to be accessible.
- May prefer an account for contribution history and management.
- May prefer guest access and secure verification instead.

#### Frustrations and Barriers

- Unclear renewal schedules.
- Hidden recurring payment conditions.
- Difficulty locating contribution management.
- Complicated cancellation procedures.
- Unexplained payment failures.
- Unclear distinction between cancellation and refund.
- Lack of confidence in the security of guest management.

#### UX Requirements

- Clear distinction between one-time and recurring contributions.
- Explicit weekly frequency selection.
- Transparent renewal information.
- Secure recurring contribution management.
- Optional account creation.
- Clear modification and cancellation workflows.
- Immediate cancellation of future contributions once successfully processed, according to business rules.
- Accurate payment and commitment statuses.
- Appropriate confirmation and transaction history.
- Secure guest verification through an approved mechanism.

#### Success Criteria

The donor can establish and manage a recurring contribution with a clear understanding of the financial commitment, without unnecessary friction or loss of control.

---

### Persona 03 — The Returning Account-Based Donor

**Persona ID:** JF-P03  
**Category:** Donor  
**Authentication:** Authenticated  
**Primary Platform:** Native mobile and web  
**Engagement Pattern:** Occasional to regular

#### Profile

An individual who voluntarily creates a JoyFund account to maintain a more continuous relationship with the platform.

The account may help this person review previous contributions, manage recurring commitments, update relevant information, and access available donor features.

This persona represents the additional capabilities available to registered donors, not a requirement imposed on all donors.

#### Primary Goals

- Access personal contribution history.
- Review donation details and receipts.
- Manage recurring commitments.
- Update account information.
- Receive relevant campaign or contribution updates.
- Maintain a convenient relationship with JoyFund.

#### Motivations

- Convenience.
- Contribution history and continuity.
- Interest in following supported campaigns.
- Easier recurring contribution management.
- Access to additional donor features.

#### Behaviors and Expectations

- Logs in when needing personal information or account features.
- May use the mobile application frequently.
- Expects information to remain consistent across platforms.
- Values quick access to relevant account functions.
- Expects secure session management.

#### Frustrations and Barriers

- Difficult authentication or account recovery.
- Missing or inconsistent contribution history.
- Confusing transaction statuses.
- Poor navigation between campaigns and personal activity.
- Repeated requests for information already available.
- Unclear account and privacy settings.

#### UX Requirements

- Clear donor account navigation.
- Understandable contribution history.
- Accessible receipts and transaction details.
- Recurring contribution management.
- Secure authentication and account recovery.
- Consistent web and mobile account experiences.
- Appropriate notifications and language preferences.
- Clear separation between public campaign content and personal information.

#### Success Criteria

The donor can access and manage their personal contribution information securely and efficiently while retaining a consistent experience across supported platforms.

---

## 4. Operational Personas

### Persona 04 — The Frontline Social Worker

**Persona ID:** JF-P04  
**Category:** Frontline / Operational  
**Authentication:** Mandatory  
**Primary Platform:** Native mobile, with web access where appropriate  
**Engagement Pattern:** Frequent / Operational

#### Profile

A frontline professional involved in social support activities and operational processes concerning individuals or families receiving assistance.

This user may work in an institutional environment or perform responsibilities that require access to relevant information outside a traditional office setting.

Their work requires accurate information, appropriate access, and efficient task completion.

#### Primary Goals

- Access assigned operational information.
- Review relevant beneficiary records.
- Record and update information accurately.
- Complete assigned tasks.
- Coordinate relevant activities.
- Understand the status of operational processes.
- Avoid unnecessary administrative work.

#### Motivations

- Efficient execution of professional responsibilities.
- Reliable access to relevant information.
- Better coordination.
- Reduced administrative friction.
- Accurate documentation and accountability.

#### Behaviors and Expectations

- Uses the platform as part of operational responsibilities.
- May access information in different working environments.
- Needs focused workflows.
- May have limited time to complete individual tasks.
- Expects reliable and predictable interface behavior.
- Requires access to only relevant records and actions.

#### Frustrations and Barriers

- Excessively complex navigation.
- Unnecessary data entry.
- Slow loading and unreliable connectivity.
- Inaccessible or poorly organized information.
- Unclear task ownership.
- Inadequate feedback after updates.
- Access to irrelevant records.
- Risk of accidental changes to sensitive information.

#### UX Requirements

- Mandatory authentication.
- Role-aware navigation and task presentation.
- Backend-enforced RBAC and contextual authorization.
- Clear distinction between read and write actions.
- Efficient record review and data entry.
- Appropriate validation and error feedback.
- Secure handling of beneficiary information.
- Clear loading, pending, success, and failure states.
- Mobile-first operational workflows.
- Privacy-conscious notifications.
- Reliable recovery from interruptions.

#### Success Criteria

The frontline user can securely access assigned information and complete authorized operational tasks accurately, efficiently, and with minimal unnecessary interaction.

---

### Persona 05 — The Receptionist

**Persona ID:** JF-P05  
**Category:** Institutional / Operational  
**System Role:** `RECEPTIONIST`  
**Authentication:** Mandatory  
**Primary Platform:** Web; mobile access only where supported by the approved workflow  
**Engagement Pattern:** Frequent / Operational

#### Profile

An institutional user responsible for reception-related activities and administrative coordination within an organization.

The receptionist may interact with operational records and information required to support institutional workflows.

The exact responsibilities and permitted operations must be defined by the approved role and permission model.

#### Primary Goals

- Access the information required for assigned reception tasks.
- Complete relevant administrative operations.
- Locate authorized records efficiently.
- Record or update permitted information.
- Understand whether an operation has been completed successfully.

#### Motivations

- Smooth institutional operations.
- Accurate information.
- Efficient coordination.
- Reduced repetitive work.
- Predictable workflows.

#### Behaviors and Expectations

- May use the web application during regular working hours.
- Performs repeated administrative tasks.
- Needs clear navigation and structured information.
- Expects fast access to authorized functions.
- Values consistency and predictable forms.

#### Frustrations and Barriers

- Unclear role-specific access.
- Overloaded dashboards.
- Excessive navigation.
- Repetitive data entry.
- Ambiguous validation errors.
- Unclear distinctions between completed and pending operations.

#### UX Requirements

- Authenticated access.
- Role-specific navigation.
- Clear and structured administrative interfaces.
- Efficient search and record access within authorized scope.
- Form validation and understandable error messages.
- Clear operation feedback.
- Restricted access to sensitive information.
- Consistent terminology and workflows.

#### Success Criteria

The receptionist can perform assigned administrative activities accurately and efficiently without encountering unnecessary information or unauthorized actions.

---

### Persona 06 — The Hospital Administrator

**Persona ID:** JF-P06  
**Category:** Institutional / Administrative  
**System Role:** `HOSPITAL_ADMIN`  
**Authentication:** Mandatory  
**Primary Platform:** Web  
**Engagement Pattern:** Regular / Supervisory

#### Profile

An authorized institutional administrator responsible for overseeing relevant activities within a hospital or participating institution.

The administrator needs an organized view of relevant institutional information and the ability to perform approved supervisory or management operations.

The precise scope of responsibility must be established in the formal authorization model.

#### Primary Goals

- Review relevant institutional activity.
- Monitor operational progress.
- Access appropriate reports and records.
- Coordinate authorized institutional processes.
- Understand outstanding issues and exceptions.
- Maintain visibility over assigned institutional responsibilities.

#### Motivations

- Operational oversight.
- Accountability.
- Accurate reporting.
- Better coordination.
- Reliable institutional information.

#### Behaviors and Expectations

- Uses information-rich interfaces.
- May review several operational areas.
- Needs structured summaries and detailed records.
- Expects consistent reporting and statuses.
- Requires reliable access to relevant institutional data.

#### Frustrations and Barriers

- Inconsistent or outdated information.
- Dashboards without actionable meaning.
- Unclear reporting periods.
- Excessive information density.
- Inadequate distinction between operational and financial information.
- Insufficient visibility into exceptions.

#### UX Requirements

- Structured administrative dashboard.
- Clear information hierarchy.
- Contextual summaries and detailed views.
- Accurate status representation.
- Appropriate reporting and filtering.
- Clear institutional scope.
- Access restrictions based on authorization.
- Traceable consequential operations.
- Responsive and accessible data presentation.

#### Success Criteria

The hospital administrator can understand relevant institutional activity, identify matters requiring attention, and perform authorized management responsibilities using reliable information.

---

### Persona 07 — The Platform Administrator

**Persona ID:** JF-P07  
**Category:** Platform Administration  
**System Role:** `SYSTEM_ADMIN`  
**Authentication:** Mandatory  
**Primary Platform:** Web  
**Engagement Pattern:** Regular / Administrative

#### Profile

An authorized administrator responsible for platform-level administration and oversight.

This user requires access to specific system management functions that may involve accounts, permissions, configuration, operational monitoring, or other platform-wide responsibilities.

The scope of this role must be explicitly controlled and must not be inferred from the persona alone.

#### Primary Goals

- Manage authorized platform-level settings.
- Review relevant system activity.
- Administer user access where permitted.
- Monitor important operational exceptions.
- Support platform reliability and accountability.
- Investigate authorized administrative issues.

#### Motivations

- Platform stability.
- Operational control.
- Security and accountability.
- Accurate system administration.
- Reliable management processes.

#### Behaviors and Expectations

- Uses structured administrative interfaces.
- Performs consequential operations.
- Needs clear confirmation before sensitive changes.
- Expects traceability.
- Requires visibility into relevant system states.

#### Frustrations and Barriers

- Unclear administrative permissions.
- Poorly documented configuration options.
- Risk of accidental high-impact changes.
- Inadequate audit information.
- Ambiguous system statuses.
- Excessive or irrelevant dashboard information.

#### UX Requirements

- Strong authentication and session controls.
- Explicit role-based access.
- Clear separation of administrative capabilities.
- Confirmation for consequential actions.
- Appropriate audit trails.
- Clear operational status indicators.
- Safe error handling.
- Restricted exposure of sensitive data.
- Structured administrative navigation.

#### Success Criteria

The platform administrator can perform authorized platform-level operations safely, understand their consequences, and maintain appropriate operational accountability.

---

## 5. Stakeholder Perspective: Beneficiaries

### Persona Perspective 08 — The Beneficiary

**Persona ID:** JF-S01  
**Category:** Protected Stakeholder  
**Direct Platform Access:** Not assumed  
**Primary Concern:** Dignity, privacy, safety, and appropriate support

#### Context

A beneficiary is an individual receiving or potentially receiving support through activities represented or coordinated within JoyFund.

Beneficiaries may be the subject of campaign narratives, institutional records, frontline workflows, or supporting documentation.

However, being represented in the platform does not automatically make someone a direct user.

JoyFund must not assume that beneficiaries have accounts, mobile devices, internet access, or the ability or intention to interact with the platform.

#### Primary Interests

- Being treated with dignity.
- Having personal information protected.
- Avoiding unnecessary exposure of personal circumstances.
- Ensuring that information about them is accurate and responsibly handled.
- Being represented appropriately in public campaign content.
- Receiving support without unnecessary digital barriers.

#### Risks and Concerns

- Unauthorized access to personal information.
- Public disclosure of sensitive circumstances.
- Misleading or stigmatizing campaign narratives.
- Inaccurate or outdated records.
- Excessive collection of personal information.
- Exposure through notifications, documents, or public interfaces.

#### UX and Product Implications

- Do not expose beneficiary records on public campaign pages.
- Do not assume beneficiaries require a dedicated account or application.
- Apply least-privilege access to sensitive information.
- Ensure public content follows appropriate approval and privacy requirements.
- Avoid using personal hardship as a decorative or manipulative design element.
- Keep sensitive information out of public notifications.
- Ensure operational interfaces display only information required for the authorized task.

#### Success Criteria

Beneficiaries are represented and supported through the platform without unnecessary exposure, loss of dignity, or inappropriate use of their personal information.

---

## 6. Persona Summary Matrix

| Persona                       | Category                | Authentication                               | Primary Platform           | Main Need                                          |
| ----------------------------- | ----------------------- | -------------------------------------------- | -------------------------- | -------------------------------------------------- |
| First-Time Guest Donor        | Public / Donor          | Not required                                 | Web and mobile browser     | Make an informed contribution without registration |
| Recurring Donor               | Donor                   | Optional account / secure guest verification | Native mobile and web      | Establish and manage recurring commitments         |
| Returning Account-Based Donor | Donor                   | Required for account features                | Native mobile and web      | Manage contribution history and account features   |
| Frontline Social Worker       | Frontline               | Mandatory                                    | Native mobile              | Complete authorized operational tasks              |
| Receptionist                  | Institutional           | Mandatory                                    | Web                        | Perform assigned administrative activities         |
| Hospital Administrator        | Institutional           | Mandatory                                    | Web                        | Oversee relevant institutional operations          |
| Platform Administrator        | Platform Administration | Mandatory                                    | Web                        | Manage authorized platform-level functions         |
| Beneficiary                   | Protected Stakeholder   | Not assumed                                  | No direct platform assumed | Privacy, dignity, and appropriate support          |

---

## 7. Cross-Persona Design Considerations

Certain experience requirements apply across multiple personas.

### 7.1 Different Levels of Digital Familiarity

JoyFund must not assume that all users have the same level of digital experience.

Interfaces should use clear terminology, predictable navigation, visible instructions, and understandable feedback.

### 7.2 Different Usage Frequencies

Occasional donors and frequent operational users have different expectations.

Occasional users need immediate clarity and minimal onboarding.

Frequent users need predictable navigation, efficient workflows, and reduced repetitive effort.

### 7.3 Different Devices and Contexts

Donors may use a campaign link on a personal mobile device.

Frontline users may operate in environments where connectivity and available time vary.

Administrative users may need larger-screen layouts for reviewing structured information.

The platform must adapt to these contexts without fragmenting its identity or business logic.

### 7.4 Different Privacy Expectations

Public donors need confidence that their personal and financial information is handled appropriately.

Frontline and institutional users require secure access to operational information.

Beneficiaries require protection against unnecessary disclosure of sensitive information.

These needs must be addressed through both interface design and backend-enforced controls.

### 7.5 Bilingual Interaction

Every persona must be able to interact with the relevant product experience in French or English.

Language preference should be preserved where appropriate and must not influence authorization or access to functionality.

---

## 8. Persona-to-Platform Alignment

| Persona                       | Web Application                                  | Native Mobile Application                                                                       |
| ----------------------------- | ------------------------------------------------ | ----------------------------------------------------------------------------------------------- |
| First-Time Guest Donor        | Public campaign discovery and donation           | Public campaign access through supported mobile web experience; native access where appropriate |
| Recurring Donor               | Contribution and commitment management           | Focused contribution and recurring management                                                   |
| Returning Account-Based Donor | Account, history, and management                 | Account access and frequent donor tasks                                                         |
| Frontline Social Worker       | Supporting workflows where required              | Primary operational experience                                                                  |
| Receptionist                  | Primary administrative experience                | No dedicated mobile workflow assumed                                                            |
| Hospital Administrator        | Primary supervisory experience                   | No dedicated mobile workflow assumed                                                            |
| Platform Administrator        | Primary platform administration experience       | No dedicated mobile workflow assumed                                                            |
| Beneficiary                   | Public information may be visible where approved | No direct application access assumed                                                            |

This alignment represents the current product direction. It does not establish that every persona requires a separate application or a unique navigation system.

---

## 9. Persona Validation and Research Plan

These personas should be validated before being treated as definitive representations of JoyFund's user population.

Validation should include:

### 9.1 Donor Research

- Interview first-time and returning donors.
- Understand how users discover campaigns.
- Identify concerns related to trust and payment.
- Evaluate reactions to guest donation.
- Understand recurring contribution expectations.
- Test the clarity of cancellation and management workflows.

### 9.2 Frontline Research

- Observe relevant operational workflows.
- Identify frequently performed tasks.
- Understand working environments and connectivity constraints.
- Identify information access requirements.
- Evaluate mobile usability and data-entry needs.
- Identify repetitive or unnecessary administrative work.

### 9.3 Administrative Research

- Understand institutional responsibilities.
- Identify important operational decisions.
- Review reporting and oversight requirements.
- Establish role-specific information needs.
- Identify consequential actions requiring additional safeguards.

### 9.4 Beneficiary Protection Research

- Review how beneficiary information is collected and used.
- Identify sensitive information categories.
- Establish appropriate public-content boundaries.
- Validate privacy and dignity requirements with relevant stakeholders.
- Avoid unnecessary direct collection of sensitive personal information during UX research.

### 9.5 Research Documentation

Research findings should distinguish:

- Observed user behavior.
- Direct user statements.
- Stakeholder assumptions.
- Product hypotheses.
- Validated requirements.

Personas should be updated when evidence demonstrates meaningful differences in user needs or behavior.

---

## 10. Relationship with Other Documents

This document should be used alongside:

- `product-vision.md` — overall product direction.
- `ux-vision.md` — desired experience qualities and UX principles.
- `product-context.md` — operating environment and stakeholder ecosystem.
- `user-roles-and-permissions.md` — formal system roles and authorization boundaries.
- `experience-principles.md` — detailed experience decision principles.
- `platform-strategy.md` — web and mobile responsibilities.
- `localization-strategy.md` — bilingual experience requirements.
- `../02-information-architecture/` — navigation and application structure.
- `../03-user-experience/` — user journeys, flows, and interaction patterns.
- `../10-accessibility/` — accessibility standards and evaluation.
- `../11-security-and-trust/` — privacy and security requirements.

Personas describe user needs and expectations. They do not override formal business rules, permissions, or security requirements.

## 11. Maintenance and Evolution

This document should be reviewed as JoyFund gains real user research, operational feedback, and product usage data.

Updates should be considered when:

- New user groups are introduced.
- Existing personas are shown to contain materially different user needs.
- Frontline responsibilities change.
- New institutional workflows are approved.
- Donor behavior reveals new usage patterns.
- Platform capabilities or responsibilities change.
- Research identifies accessibility or inclusion barriers.

All updates must follow the governance and versioning procedures defined in `00-governance/`.

---

**End of Document**
