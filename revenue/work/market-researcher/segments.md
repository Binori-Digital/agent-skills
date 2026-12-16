# Candidate segments and outcomes for the $997 outcome-as-a-service offer

Date: 2026-12-16 | Agent: market-researcher | Cycle: foundation (nothing measured yet)

## How to read this file

- **Research method and its limits.** Web search worked. Opening pages directly did not: every host I tried to fetch (Trustpilot, Jobber Community, HeatingHelp, Reddit, getjobber.com, api.census.gov) was blocked by this session's network settings. So every figure below comes from a search-result summary of the linked page, not from my reading the page. Treat each as "cited, page not opened". Anything without a usable source is marked **unverified**. The Ahrefs and Similarweb connectors failed to connect, so there is no search-volume data.
- **Number labels.** "Cited" = a source reports it. "Estimated" = my arithmetic on cited numbers. "Assumed" = from `config.json` or a stated assumption. Nothing here is measured by us.
- **Hypothesis, not fact (H1):** this repository holds skills for WhatsApp messaging, workflows, AI agents and WhatsApp Calling on Kapso, so the owner *may* be able to deliver WhatsApp and AI-agent automation. Unconfirmed. It affects the ranking and is flagged wherever it matters.
- **No vendor statistic is safe for customer-facing copy.** Most "missed call" and "recovery rate" numbers online are vendor marketing; the sources themselves disagree (shown below).

## The size the goal demands (arithmetic)

- $1,000,000 / $997 = 1,003.01, so 1,004 paying customers' worth of revenue per month (assumed inputs from `config.json`).
- If **monthly**: 1,004 active customers. At the assumed 6% monthly churn, holding that level needs 1,004 x 0.06 = about 60 new customers a month.
- If **one-time**: 1,004 new customers every month = 12,048 a year, before the assumed 5% refunds (12,048 / 0.95 = about 12,682 gross sales a year).
- Consequence: a one-time price needs a segment of well over 100,000 businesses, or a repeat purchase. Small segments only work with monthly billing.

## Ranking at a glance

| Rank | Segment + outcome | Countable size | Can pay $997 | Outcome attributable | Fit with H1 (WhatsApp) | Main risk |
|---|---|---|---|---|---|---|
| 1 | US home-service contractors (HVAC, plumbing, electrical): **booked jobs from calls and leads that would have gone unanswered** | ~194,500 employer locations (cited, secondary) | Strong | Strong (call log to booked job) | Weak: US buyers use phone/SMS | Crowded, cheap tools from $29/mo |
| 2 | Clinics in WhatsApp-first markets (Mexico dental as the countable example): **booked and kept appointments from WhatsApp enquiries** | 76,188 dental units in Mexico (cited) | Doubtful at $997 USD | Strong (chat to calendar) | Strong | Price is 4-10x local alternatives |
| 3 | US med spas / aesthetic clinics: **booked consultations from enquiries answered in minutes** | 10,488 (cited, 2023) | Strong | Medium | Weak | Segment too small for the goal alone |
| 4 | E-commerce stores selling outside the US: **recovered abandoned-cart revenue via WhatsApp** | Not found (unverified) | Only large stores | Strongest (order value) | Strong outside US; blocked in US | Apps charge 2.5% or under $100/mo |
| 5 | Real-estate teams / brokerages: **every online lead answered in under 5 minutes, appointments set** | Not found (unverified) | Medium | Weak (months to a closing) | Weak in US | Result is far from revenue |

## 1. US home-service contractors: booked jobs from unanswered calls and leads

**Who:** owner-operated HVAC, plumbing and electrical shops with employees (roughly 3-30 staff, an assumption to test), where the owner or one office person answers the phone.

**Outcome sold:** jobs put on the schedule from calls, texts and web leads that nobody would otherwise have answered (after hours, while on a job, overflow).

**Size (cited, then estimated).**
- 111,207 plumbing/HVAC locations with paid employees (NAICS 238220, March 2023) plus 178,663 non-employer firms, reported by a secondary site citing Census County Business Patterns: [startbusinessbystate.com](https://startbusinessbystate.com/plumbing-industry-statistics/). I could not confirm on census.gov (host blocked).
- 83,342 electrical-contractor locations with paid employees (NAICS 238210, March 2023), same secondary source: [startbusinessbystate.com](https://startbusinessbystate.com/electrician-industry-statistics/). A different vendor page says "roughly 70,000" for 2024: [withorbital.com](https://www.withorbital.com/data/largest-electrical-contractors-in-the-us/). Unreconciled.
- Estimated pool: 111,207 + 83,342 = 194,549 employer locations (locations, not firms; a three-shop company counts three times).
- Share needed: monthly billing, 1,004 / 194,549 = 0.52% as active customers. One-time billing, 12,048 / 194,549 = 6.2% of the pool buying every year.
- Reachable sub-pools: Jobber reported at over 100,000 customers (third-party figure): [Sacra](https://sacra.com/research/jobber); ServiceTitan at 10,800-11,800 contractor customers (sources conflict): [withorbital.com](https://www.withorbital.com/data/software/servicetitan/).

**Evidence the problem exists (all vendor or trade sources; they disagree).**
- Share of calls unanswered: 27% (Invoca) [invoca.com](https://invoca.com/blog/how-much-missed-sales-calls-cost-home-services-businesses); 14% (CallRail, cited in) [stealthagents.com](https://stealthagents.com/research/home-services-missed-call-revenue-statistics-2026); owners believed they answered 97% but answered 66% (MightyCall) [mightycall.com](https://www.mightycall.com/blog/research-businesses-arent-answering-the-phone-as-much-as-they-think/).
- The widely repeated "62% of calls go unanswered" comes from a 2016 study across 58 industries, not home services. Do not use it for this segment. Same for "$1,200 per missed call": I could not trace it to original research ([housecallpro.com](https://www.housecallpro.com/resources/missed-calls/)).

**Buying trigger.** Peak-season call spikes; losing or not affording an office person; the owner noticing lost jobs after switching phone systems; frustration with paying for shared leads (see `voice-of-customer.md`). Seasonal claim of 3-8 missed calls a week rising to 15-25 at peak is vendor-sourced: [dev.to/oncrew](https://dev.to/oncrew/hvac-answering-service-a-practical-guide-for-heating-and-cooling-owners-3n32).

**Ability to pay $997 (cited, then estimated).**
- Average HVAC repair revenue $1,205 per job in 2025 (Housecall Pro): [housecallpro.com](https://www.housecallpro.com/resources/hvac-industry-trends/). Typical service tickets in other sources are $300-$500, e.g. median invoice $493 across 2,523 Tampa Bay calls: [contractormag.com](https://www.contractormag.com/plumbing/residential-plumbing/news/55394984/tampa-bay-service-data-reveals-what-homeowners-actually-paid-for-hvac-and-plumbing-repairs).
- Estimated: $997 equals the revenue (not profit) of about 1 repair at $1,205, or 2-4 jobs at $300-$500.
- They already pay for results: contractors report $100+ per shared Angi lead (Trustpilot, see voice file), and one vendor lists $200-$500 per booked appointment: [ben-behmer-media](https://ben-behmer-media.pages.dev/pay-per-appointment-vs-pay-per-lead). At those rates $997 = 2-5 appointments (estimated).

**Reachability.** High. Businesses publish phone numbers and are listed in maps and directories; owners gather in named communities (see `watering-holes.md`). No list was built and no one was contacted.

**Measurability / attribution.** Strong, and this is the main reason for rank 1. Each unit is countable: call or message received, time, whether the business's own line answered, whether a job was created in the scheduling tool. The counterfactual ("this call would have been missed") is clean for after-hours and overflow calls that roll over only when the main line does not answer. It gets weaker if the service answers *every* call. Revenue per booked job depends on the contractor showing up and closing, so "booked job" is a safer unit than "revenue".

**Delivery risk.**
- H1 mismatch: this is a phone and SMS market. Only 32% of US adults use WhatsApp (Pew 2025, via secondary summary: [pewresearch.org](https://www.pewresearch.org/internet/2025/11/20/americans-social-media-use/)). WhatsApp Calling is not the same as answering a business's ordinary phone line; whether the owner can deliver on regular phone numbers is unknown.
- Urgency and trust: owners in the Jobber community say AI handles after-hours and routing but struggles with urgent calls ([thread](https://community.getjobber.com/discussions/operations-forum/ai-receptionist-vs-outsourced-vs-owners/7842)).
- Needs write access to the customer's scheduling tool (Jobber, Housecall Pro, ServiceTitan) to book rather than just take messages.
- Competition is heavy and cheap (see `competitors.md`): $29/mo inside Jobber, $49-$449/mo standalone, and a $1B-valued specialist. A $997 offer cannot win as "an AI receptionist"; it has to be the done-for-you result with proof per job.

## 2. Clinics in WhatsApp-first markets: booked and kept appointments from WhatsApp enquiries

**Who:** dental and aesthetic clinics where patients already enquire by WhatsApp (Mexico used as the countable example; Brazil and the rest of Latin America not sized).

**Outcome sold:** appointments booked from WhatsApp enquiries answered within minutes, and confirmed so the patient turns up.

**Size.** 76,188 "consultorios dentales" economic units in Mexico in DENUE 2026 (72,707 in 2024), via DataMexico: [economia.gob.mx](https://www.economia.gob.mx/datamexico/es/profile/industry/offices-of-dentists). The category is an industry code, so it is broader than standalone clinics. Estimated share needed with monthly billing: 1,004 / 76,188 = 1.3%. Most units are likely one-chair practices (unverified).

**Trigger.** Enquiries arriving on WhatsApp outside hours; front desk too busy to reply; empty chair time. WhatsApp reach is high: a vendor blog puts WhatsApp at 93% of internet users in Mexico and 99% in Brazil: [aurorainbox.com](https://www.aurorainbox.com/en/2026/03/01/whatsapp-business-2025-statistics/?tab=suite) (vendor, unverified against a primary source).

**Ability to pay $997.** Doubtful for the typical unit. A local competitor sells an AI WhatsApp agent at $99-$229 USD a month and estimates an SME's total monthly cost at 2,000-8,000 MXN: [aurorainbox.com](https://www.aurorainbox.com/precio-whatsapp-business-api-mexico-2026/). Estimated: $997 is 997 / 229 = 4.4x to 997 / 99 = 10.1x those plans. Average revenue per dental visit in Mexico: not found (unverified). Multi-chair and aesthetic clinics may clear the bar; that needs testing.

**Reachability.** High: clinics advertise their WhatsApp number publicly.

**Measurability.** Strong: the enquiry, the reply time and the booking all sit in one WhatsApp thread plus a calendar entry. No-show reduction is harder to attribute; the only numbers (15-25% falling to 8-12% with reminders) are vendor claims: [aurorainbox.com](https://www.aurorainbox.com/en/2026/05/15/chatbot-dental-clinics-via-whatsapp/).

**Delivery risk.** Lowest under H1 (this is exactly the channel the repository's skills cover), plus health-data handling rules per country (not researched), Spanish/Portuguese delivery and support, and billing in local currency.

## 3. US med spas and aesthetic clinics: booked consultations from fast enquiry response

**Size.** 10,488 US med spas in 2023, 81% single-location (AmSpa figure reported by a secondary site): [ainora.lt](https://ainora.lt/blog/med-spa-statistics-2026). Estimated: 1,004 active customers would be 9.6% of every med spa in the country; one-time billing needs 12,048 buyers a year, more than the whole segment. Too small to carry the goal alone.

**Trigger.** New client visits fell 11% in 2025 (Zenoti): [zenoti.com](https://zenoti.com/thecheckin/medspa-trends-2026). Paid leads at $15-$50 each going unanswered (vendor claim): [hotprospector.com](https://hotprospector.com/blog/med-spa-lead-loss-speed-to-lead).

**Ability to pay.** Strong (high-value treatments; specific ticket values unverified).

**Measurability.** Medium. Lead-to-booking is trackable, but "no-shows recovered" is a weak outcome here: Zenoti reports a 4% no-show rate in 2025 because of deposits ([zenoti.com](https://www.zenoti.com/thecheckin/medspa-cancellation-rate)).

**Delivery risk.** Medical-advice boundaries in conversations; channel is SMS, Instagram and phone rather than WhatsApp.

## 4. E-commerce stores outside the US: recovered abandoned-cart revenue via WhatsApp

**Size.** No countable source found in this session (unverified).

**Measurability.** The strongest of all five: a recovered order has a timestamp and a dollar value.

**Ability to pay $997.** Only large stores. Apps already sell this as an outcome for 2.5% of recovered revenue (Botsonic: [Shopify App Store](https://apps.shopify.com/whatsapp-recovery-by-botsonic)) or $69/mo flat (Wati: [Shopify App Store](https://apps.shopify.com/wati-abandonedcart-recovery)). Estimated: $997 matches a 2.5% fee only at 997 / 0.025 = $39,880 of recovered revenue a month. One vendor case study recovered $57K in 90 days (about $19K a month): [zoko.io](https://www.zoko.io/post/whatsapp-shopify-recover-abandoned-browsers); at 2.5% that is about $475 a month.

**Delivery risk.** Meta has paused marketing template messages to US phone numbers since 1 April 2025 with no end date announced ([Twilio changelog](https://twilio.com/en-us/changelog/whatsapp-marketing-messages-to-u-s--numbers-no-longer-supported), [Braze docs](https://braze.com/docs/user_guide/message_building_by_channel/whatsapp/meta_resources)), so this only works for shoppers outside the US. Recovery-rate claims range from 1% to 65% depending on the vendor, so no rate can be promised.

## 5. Real-estate teams and brokerages: every online lead answered in under 5 minutes

**Size.** Not found (unverified).

**Evidence.** Average agent response to an online lead was nearly 90 minutes in a 40,000-agent study (BoomTown, 2019), and 41% of the top 74 brokerages never answered a web enquiry (Roof AI; original not verified): both via [housingwire.com](https://www.housingwire.com/articles/how-fast-you-should-respond-to-leads-and-why-it-matters/) and related results.

**Measurability.** Weak for outcome selling. Response time and appointments set are measurable, but revenue arrives months later at closing and depends on the agent.

## Recommendation: start with segment 1

**US home-service contractors (HVAC, plumbing, electrical) + booked jobs from calls and leads that would otherwise go unanswered.**

Reasons:
1. **Only segment large enough for either billing model.** About 194,500 employer locations (cited, secondary); monthly billing needs 0.52% of them.
2. **Cleanest attribution of a unit the buyer already values.** A booked job from an after-hours or overflow call is countable from the call log and the schedule.
3. **$997 is small against the result.** One to four jobs' revenue, and buyers already pay $100+ per shared lead and a reported $200-$500 per appointment.
4. **The pay-for-result position is open.** I found flat, per-minute and per-call pricing everywhere, and only one obscure hybrid ($299 base + $5 per appointment). No established vendor sells "pay for booked jobs" here (see `competitors.md`).

What would change this ranking:
- If the owner can only deliver on WhatsApp, or works in Spanish or Portuguese markets, segment 2 moves to first on delivery fit, with the $997 price as the thing to test first.
- If the owner cannot write into scheduling tools, the outcome degrades to "message taken", which $29-$49 tools already do.

Billing implication for the offer-strategist (estimated): the outcome recurs every month and the pool supports monthly billing; one-time billing needs 6.2% of the pool every year.

## Questions only the owner can answer

1. **Markets and languages:** US/English, Latin America/Spanish or Portuguese, or elsewhere? This decides between segment 1 and segment 2.
2. **Delivery capability (H1):** can you deliver on ordinary phone lines and SMS, or only on WhatsApp (messages and WhatsApp Calling)? Have you built and run any of this for a real business?
3. **Scheduling integrations:** can you book directly into Jobber, Housecall Pro or ServiceTitan (or a clinic calendar), or only pass messages on?
4. **Existing access:** do you have any industry you know from the inside, existing contacts, or past clients in any of these five segments?
5. **Capacity:** how many customers can you onboard and support per week, and who does the work?
6. **Risk appetite on price:** are you willing to tie the $997 to a counted result (for example a set number of booked jobs) and absorb months where it falls short? Team rules forbid outcome guarantees in copy, so the terms must be yours.
7. **Channels and tools that are live:** which phone, WhatsApp, CRM and payment tools are actually connected? (`business.md` lists none.)
8. **Regulated sectors:** are health clinics (patient data) acceptable, or should the first segment avoid them?
9. **May the team allow these hosts for research?** Trustpilot, community.getjobber.com, reddit.com, census.gov. Without them, quotes and Census counts stay unconfirmed.
