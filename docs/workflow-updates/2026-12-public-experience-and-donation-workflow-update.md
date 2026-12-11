# Public Experience and Donation Workflow Update

**Date:** December 2026  
**Scope:** JoyFund static web prototype  
**Status:** Implemented prototype direction; future product capabilities remain unimplemented

## A. Purpose and scope

This update brings the public entry points into a clearer set of journeys for
campaign discovery, campaign creation intent, Share a Drink, and guest
contribution. It affects the home-page hero, the Start a JoyFund presentation
and entry experience, Share a Drink campaign details, and the standalone
donation workflow.

The prototype remains static HTML, CSS, and vanilla JavaScript. It has no
backend, database, authentication service, campaign publishing capability, or
payment gateway.

## B. New landing-page behavior

The home hero now contains exactly three image-backed slides:

1. **Start a JoyFund** — links to the campaign-presentation page.
2. **Share a Drink** — links to the dedicated Share a Drink details page.
3. **Existing donation-oriented message** — retains “No mother should face
   childbirth alone” and its existing supporting message; its primary action is
   now **Donate Now** and leads to Campaign Listing.

All slides include the shared **Explore Campaigns** action, which leads to
Campaign Listing. Automatic transitions run every five seconds. The hero
includes manual indicators, a pause/resume control, left/right and Home/End
keyboard navigation, focus/hover/document-visibility pausing, and reduced
motion support. Manual controls remain available when automatic movement is
paused.

## C. New Start a JoyFund journey

The Start a JoyFund presentation explains how celebrations, milestones,
personal moments, and collective initiatives could bring people together
around maternal and newborn healthcare. It describes possible campaign types,
the intended creation-and-sharing sequence, and what the future product would
do after a campaign is started. No impact statistics, testimonials, partner
claims, or campaign results are introduced.

Three calls to action distributed through the story lead to the same campaign
creation entry route. That route lets visitors choose the intended sign-in or
account-creation path and explains what would happen next.

**Future product intent:** authenticated users would proceed to campaign
creation; unauthenticated users would be asked to sign in, with optional
account creation available.

**Prototype behavior:** no login, registration, authorization, campaign
creation, or publication occurs. The entry choice only explains the intended
route and does not submit or persist information.

## D. Share a Drink journey

The second hero slide links to a dedicated public details page. The page
explains the initiative, its purpose, the accessible 500 XAF minimum, and how
individual participation may add to collective support. Its donation action
opens the shared donation workflow with the Share a Drink campaign name,
source, return path, and 500 XAF starting amount preserved.

Share a Drink is a **voluntary, one-time contribution only**. Every
contribution must be initiated by the donor. It is not a recurring donation,
subscription, or automatic monthly payment. The page and contribution form
enforce a 500 XAF minimum and do not offer a recurring option.

The photography is illustrative and does not claim to depict actual JoyFund
beneficiaries.

## E. Updated donation journey

The earlier prototype presented four separate panels with explicit
back/continue controls and user-selected outcome buttons. It has been replaced
with one focused, standalone donation page containing exactly four stages:

1. Contribution.
2. Donor Information.
3. Payment.
4. Confirmation.

All stages appear in one document with a connected progress stepper. Stage
content changes in place, the single primary action is labelled **Submit
Donation**, and completed step indicators allow visitors to revisit earlier
stages. Validation is performed before progression. Non-sensitive choices
remain in page memory.

The contribution context, currency, amount, and visibility preference remain
available in the summary. Anonymous visibility is distinct from internal
campaign/community attribution. Guest donation does not require account
creation. The existing weekly option remains a clearly labelled, non-operative
demonstration for other donation contexts; it does not schedule future charges.

The confirmation stage is selected from the payment outcome and distinguishes
favourable, pending, delayed, declined, insufficient-balance,
invalid/expired-information, cancellation, provider-error, unavailable, and
unknown states. Pending and unknown states are not presented as completed
donations.

## F. Payment simulation and data handling

Payment outcome definitions live in `data/payment-outcomes.json`, separate
from the UI and selection algorithm. Weighted selection is used, with success
substantially more common than exceptional outcomes. The JSON weights are
configurable. A short processing state prevents duplicate submissions during
an attempt and notifications reflect the selected state.

Developers can deterministically exercise a configured outcome by adding
`?devOutcome=<outcome-id>` to the donation URL, for example
`?devOutcome=pending` or `?devOutcome=unknown`. The parameter is not rendered as
a donor-facing scenario selector. Without a valid configured test outcome,
normal behavior uses weighted selection.

Payment method fields are collected only in the current page DOM, are not
written to storage or logs, and are cleared when an attempt starts, when the
method changes, and when the page is left. The UI warns users not to enter real
credentials. Prototype references are local demo identifiers, not provider
references.

There is no payment API, provider handoff, bank verification, transaction
settlement, real receipt, or actual donation. Even a favourable demonstration
state is explicitly identified as unconfirmed and not a real transaction.

## G. Workflow differences

| Area | Previous approved/prototype direction | Updated prototype direction |
| --- | --- | --- |
| Home hero | One static donation-oriented hero; donation could open directly | Three-slide, five-second hero; Donate Now and Explore Campaigns both lead to Campaign Listing |
| Campaign creation | Home contained an invitation-preview demonstration | Dedicated educational presentation, repeated conversion CTAs, and an explicit future sign-in/account-creation entry point |
| Share a Drink | Presented within home-page content | Dedicated campaign details page and shared donation flow with campaign context preserved |
| Share a Drink contribution | Existing prototype used one-time language and a 500 XAF minimum | Reaffirmed as one-time only, voluntary, explicitly initiated, with no subscription or automatic billing |
| Donation presentation | Four separate hidden panels with previous/continue controls | One standalone screen, four stages, connected stepper, one Submit Donation button, and in-place stage changes |
| Payment outcomes | Donor-facing buttons selected a small set of manual outcomes | JSON-configured weighted outcomes with separate developer-only deterministic testing |
| Campaign discovery | Campaign cards already opened details; listing included search, filters, sorting, and pagination | These behaviors remain; entry points are aligned so the third hero slide opens the listing and campaign details lead to the shared donation page |
| Real product capabilities | No backend, real account, or real payment service | Still absent; the new routes explain intended future behavior without claiming it is implemented |

**Changed:** public home entry points, the presentation and Share a Drink routes,
donation layout and progression, payment-result demonstration, and localized
content for those additions.

**Added:** a Start a JoyFund story and entry route, a Share a Drink detail route,
an accessible automatic hero, field-specific payment inputs, weighted
outcomes, and an implementation record.

**Unchanged:** the static prototype architecture, campaign search/filter/sort/
pagination behavior, campaign listing context restoration, campaign detail
availability rules, bilingual localization, and the absence of real payment
and authentication services.

**Prototype representations only:** login/registration routing, campaign
creation and review, recurring donation availability, payment authorization,
provider status, and confirmation. None is backed by a service.

## H. Future specification updates

This record preserves the change without rewriting previously approved
specifications. A later general design-system update should review:

- `joyfund-design-system/08-screen-specifications/public/home.md`
- `joyfund-design-system/08-screen-specifications/public/campaign-listing.md`
- `joyfund-design-system/08-screen-specifications/public/campaign-details.md`
- `joyfund-design-system/08-screen-specifications/donation/donation-workflow.md`
- `joyfund-design-system/07-patterns-and-templates/donation-experience.md`
- `joyfund-design-system/03-user-experience/user-journeys/user-flows/guest-one-time-donation.md`
- `joyfund-design-system/03-user-experience/user-journeys/user-flows/guest-recurring-donation.md`
- `joyfund-design-system/03-user-experience/user-journeys/user-flows/payment-processing.md`
- `joyfund-design-system/02-information-architecture/navigation-model.md`
- `joyfund-design-system/02-information-architecture/route-structure.md`
- `joyfund-design-system/02-information-architecture/screen-inventory.md`
- `joyfund-design-system/02-information-architecture/sitemap.md`
- `joyfund-design-system/06-components/data-display/progress-indicators.md`
- `joyfund-design-system/06-components/inputs-and-forms/form-validation.md`
- `joyfund-design-system/06-components/feedback/loading-states.md`
- `joyfund-design-system/06-components/feedback/toasts.md`
- `joyfund-design-system/06-components/navigation/headers.md`
- The applicable web button, payment, accessibility, localization, motion,
  privacy, and security specifications.

The prototype's repository instructions prohibit editing the design-system
repository during this implementation. Accordingly, this record is stored in
the prototype's `docs/workflow-updates/` directory rather than the suggested
`joyfund-design-system/09-workflow-updates/` path. It should be moved or
referenced when the design-system documentation update is authorized.
