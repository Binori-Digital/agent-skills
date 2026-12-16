# US segments where WhatsApp-only delivery fits

Date: 2026-12-16 (second pass) | Agent: market-researcher | Replaces the ranking in `segments.md` for the confirmed constraints

Confirmed constraints this file works within (`business.md`, owner, 2026-12-16): US-based business buyers, English-speaking market, delivery on WhatsApp only (messaging, AI agents, WhatsApp calling; no ordinary phone lines or SMS), $997 per month, founding pilot of 3 to 5 businesses at full price.

## How to read this file

- **Nothing here was read on the source page.** Web search worked; opening pages did not. I tested three hosts this pass (developers.facebook.com, www.pewresearch.org, braze.com) and all were blocked by this session's network settings, as were the hosts tested in the first pass. Every figure and quote below comes from a search-result summary of the linked page. Label for all of them: **cited, page not opened**. Treat every quoted phrase as unverified wording until someone opens the page.
- **Labels.** "Cited" = a source reports it. "Estimated" = my arithmetic on cited numbers. "Assumed" = an illustration with no source. "Not found" = I searched and found nothing usable. Nothing is measured by us.
- **Most evidence that a segment "runs on WhatsApp" is vendor marketing.** I found independent survey data on who uses WhatsApp in the US, but no independent survey of how US businesses in any segment receive enquiries. That gap applies to every segment below and is the main thing the pilot must test.
- No vendor statistic in this file is safe for customer-facing copy.

## Bottom line

1. **Pilot first: US immigration law firms serving Spanish-speaking and overseas clients. Outcome: consultations booked from WhatsApp enquiries.** It is the only segment where I found (a) a non-vendor source saying the firm's clients use WhatsApp, (b) a countable pool, and (c) a clean unit to count.
2. **No WhatsApp-fit segment I could size supports about 1,004 customers at $997 a month.** The largest countable pool is about 20,000 immigration-law businesses (one modelled, paywalled estimate). 1,004 customers would be 5.0% of all of them. Details in "Can this reach the goal?".
3. **Meta's US rules narrow what can be sold.** For people with US numbers the service can answer and follow up, but cannot send marketing templates and, per Meta's documentation, cannot place business-initiated WhatsApp calls. The offer has to be built on inbound conversations.

## What WhatsApp allows for US numbers today (checked 2026-12-16)

| Capability | State for US (+1, US area code) recipients | Source (cited, page not opened) |
|---|---|---|
| Marketing templates | **Paused since 1 April 2025, still paused.** No date announced for lifting it. Sends return an error. | Meta developer docs say WhatsApp does not currently deliver marketing templates to US numbers: [Meta, per-user limits page](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/marketing-templates/per-user-limits/) (exact page not confirmed). Braze docs, reported as updated August 2026, say no date is scheduled: [Braze](https://braze.com/docs/user_guide/message_building_by_channel/whatsapp/meta_resources). Also [Wati](https://www.wati.io/en/blog/whatsapp-marketing-messages-us-2026/), [Twilio](https://twilio.com/en-us/changelog/whatsapp-marketing-messages-to-u-s--numbers-no-longer-supported), [Zoho](https://help.zoho.com/portal/en/kb/marketing-automation-2-0/faqs/marketing-campaigns/whatsapp/articles/what-is-the-pause-on-whatsapp-marketing-messages-for-us-numbers). I found no Meta status page; this is the best available evidence, not confirmation. |
| Utility and authentication templates | Allowed (e.g. appointment confirmations and reminders to people who opted in). | Same Zoho, Wati and Braze pages. |
| Service conversations (free-form replies within 24 hours of the person's last message) | Allowed. **No longer free:** Meta resumed per-message charging on 1 October 2026. One vendor claims the first 1,000 a month per number stay free; two others say there is no free tier. **Unresolved.** | [Meta pricing](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing), [Meta, non-template messages](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages/), [Twilio notice](https://support.twilio.com/hc/en-us/articles/53100462475931-Notice-Changes-to-WhatsApp-s-Pricing-October-2026), [SendPulse](https://sendpulse.com/blog/whatsapp-service-message-pricing) (1,000 free claim), [Omdia](https://omdia.tech.informa.com/om146764/the-whatsapp-free-lunch-is-over-and-meta-is-also-coming-for-the-ai-layer) (no discount). US per-message rate: not found. |
| Click-to-WhatsApp ads | Allowed in the US. Conversations started from an ad get a free window: 72 hours under the older rule; vendors say up to 7 days from 28 September 2026 if the business replies within 24 hours. Meta's own page still showed 72 hours in the summary I saw. **Unresolved.** | [Wati](https://support.wati.io/en/articles/16954666-whatsapp-business-platform-api-pricing-changes-service-messages-and-click-to-message-ads), [SleekFlow help](https://help.sleekflow.io/en_US/whatsapp/understanding-click-to-whatsapp-ads-ctwa-and-the-72-hour-free-window), [Meta pricing](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing) |
| WhatsApp calling, person calls the business | Available wherever Cloud API is available. | [Meta, user-initiated calls](https://developers.facebook.com/documentation/business-messaging/whatsapp/calling/user-initiated-calls) |
| WhatsApp calling, business calls the person | **Not available in the United States or Canada**; elsewhere it needs the person's permission first. Whether the exclusion follows the business's number, the person's number, or both: **I could not determine.** | [Meta, business-initiated calls](https://developers.facebook.com/documentation/business-messaging/whatsapp/calling/business-initiated-calls), [Meta, call permissions](https://developers.facebook.com/documentation/business-messaging/whatsapp/calling/user-call-permissions/) |
| AI agents | A business's own task-specific agent (support, sales, booking) is allowed. General-purpose AI assistants were barred from 15 January 2026. Reports say Meta keeps discretion over where the line falls. | [TechCrunch](https://techcrunch.com/2025/10/18/whatssapp-changes-its-terms-to-bar-general-purpose-chatbots-from-its-platform), [respond.io](https://respond.io/blog/whatsapp-ai-chatbot-policy) |
| Health data | Meta's WhatsApp Business Platform terms reportedly state Meta is not a HIPAA business associate and the platform is not HIPAA compliant; no BAA is offered. | [Paubox](https://www.paubox.com/blog/whatsapp-hipaa-compliant), [HIPAA Journal](https://www.hipaajournal.com/?p=8073) (secondhand; Meta's terms not opened) |

**What this means for the offer (my reading):**

- Deliverable to US numbers: answer inbound enquiries in minutes at any hour, qualify, book, send reminders, follow up while the 24-hour window is open, take inbound WhatsApp calls.
- Not deliverable to US numbers: win-back or promotional broadcasts, and (per Meta's page) calling a lead back on WhatsApp.
- People with non-US numbers are not covered by the marketing pause. Segments whose leads are abroad keep more of the toolset.
- So the outcome must be counted from **inbound** conversations. The customer needs a source of them: a WhatsApp number on their site and listings, or click-to-WhatsApp ads. A firm with no WhatsApp enquiries today has nothing for the service to work on.

## Who in the US uses WhatsApp (the only independent evidence)

- 32% of US adults use WhatsApp, up from 23% in 2021 (Pew, survey of 5,022 adults, February to June 2025): [Pew 2025](https://www.pewresearch.org/internet/2025/11/20/americans-social-media-use-2025/).
- By group, Pew's 2023 survey (5,733 adults): 54% of Hispanic adults, 51% of Asian adults (English speakers only), 31% of Black adults, 20% of White adults: [Pew, January 2024](https://www.pewresearch.org/internet/2024/01/31/americans-social-media-use/).
- A vendor blog gives 2025 figures it attributes to Pew: Hispanic 56%, Asian 39%, Black 36%, White 22%: [Sinch](https://sinch.com/blog/whatsapp-in-the-us-potential/). **Unverified**; I could not find these in Pew's own summary. Note the Asian figure differs sharply from 2023.
- KFF reports Spanish-speaking Hispanic adults are much more likely to use WhatsApp than Hispanic adults who mainly speak English (no percentage in the summary): [KFF](https://www.kff.org/health-information-trust/poll-finding/addressing-misinformation-among-hispanic-adults-snapshot-from-the-kff-health-misinformation-tracking-poll-pilot/).
- Not found: any survey of the share of US Hispanic or immigrant consumers who message a *business* on WhatsApp. Not found: usable data for Brazilian or South Asian communities in the US.

Consequence: even in the best-fit community roughly half of adults use WhatsApp. "WhatsApp-only" will miss the other half of any firm's enquiries. That is a product limit the owner should know before the pilot.

## Ranking at a glance

| Rank | US segment + monthly outcome | Evidence WhatsApp is the working channel | Countable size | Can pay $997/mo | Outcome countable | Main risk |
|---|---|---|---|---|---|---|
| 1 | Immigration law firms (Spanish-speaking and overseas clients): **consultations booked from WhatsApp enquiries** | Medium: one nonprofit source plus vendors and tool integrations | ~20,000 businesses (modelled estimate) | Good | Strong | Lawyer conduct rules; sensitive data; a third say they already have too much work |
| 2 | Personal-injury and other consumer law firms marketing to Hispanic clients: **qualified case enquiries handed to intake** | Weak to medium: vendor sources only | Not found | Strongest | Medium | Solicitation rules; sold against large Spanish-language ad agencies |
| 3 | South Florida real-estate teams and developers selling to Latin American buyers: **qualified buyer appointments** | Indirect: buyers are abroad in WhatsApp-first countries; no source on agents | 5,300 global-buyer purchases a year across ~60,000 members | Medium | Weak (months to closing) | Small payer pool; result far from revenue |
| 4 | Independent and buy-here-pay-here car dealers serving Hispanic buyers: **showroom appointments and finance applications from WhatsApp leads** | Medium: one dealer group's 2019 press statement plus vendors | ~117,000 licensed independent locations; Hispanic-focused share not found | Medium | Medium | Cannot size the real segment; lending rules |
| 5 | Clinics and dental practices with Spanish-speaking patients: **booked and kept appointments** | Weak for the US | Not sized | Medium | Strong | **HIPAA: effectively blocked on WhatsApp** |

## 1. Immigration law firms: consultations booked from WhatsApp enquiries

**Who.** Private US immigration firms doing family, removal-defence, humanitarian and consular work for individuals, where prospective clients (in the US or abroad) already write to the firm on WhatsApp. Not corporate H-1B practices, whose buyers are employers.

**Outcome sold.** Each WhatsApp enquiry answered within minutes at any hour, screened against the firm's criteria, and booked into a consultation slot, with a monthly count the firm can check against its own calendar. The agent gives no legal advice.

**Evidence WhatsApp is the working channel.**
- National Immigrant Justice Center guidance for pro bono attorneys says WhatsApp and Facebook Messenger are regularly used by many of its clients and will be comfortable and easy for them: [NIJC](https://immigrantjustice.org/media/384/download). Non-vendor, but written for remote pro bono work in the 2020 period and not a survey.
- Docketwise, an immigration case-management product, advertises capturing leads from WhatsApp and lists a WhatsApp chatbot integration: [docketwise.com](https://www.docketwise.com/), [CRM page](https://docketwise.com/features/crm). A product vendor building for the channel is indirect evidence of demand.
- Vendors claim Spanish-speaking immigration clients mainly use WhatsApp, and one estimates 150 to 200 WhatsApp enquiries a week at a mid-sized firm: [SleekFlow](https://sleekflow.io/en-us/blog/ai-for-immigration-law-firms-spanish-clients), [Invent](https://www.useinvent.com/blog/ai-for-immigration-law-firms-whatsapp-client-intake-case-updates). **Vendor marketing; the volume figure is illustrative and unverified.**
- Not found: any survey of immigration firms' enquiry channels.

**Size (cited, then estimated).**
- 19,969 "Immigration Lawyers & Attorneys" businesses in the US in 2025, 18,842 in 2024: [IBISWorld](https://img.ibisworld.com/united-states/number-of-businesses/immigration-lawyers-attorneys/4808). A modelled industry estimate; detail is paywalled.
- AILA has more than 16,000 members (third-party page, undated): [MyVisaJobs](https://myvisajobs.com/attorney). Members are individual lawyers, so this overlaps with the business count and cannot be added to it.
- Share of firms that are solo, and share doing consumer rather than corporate work: **not found.** AILA's Marketplace Study would have it: [AILA](https://www.aila.org/library/2025-aila-marketplace-survey).
- Estimated: 1,004 / 19,969 = 5.0% of all immigration-law businesses as active customers. The real addressable pool is smaller: remove corporate practices, firms with no WhatsApp enquiries, and solos who cannot spend $997. I cannot put a number on those cuts.

**Buying trigger.**
- Demand and strain since January 2025: local reporting describes firms unable to take new clients (Queens, April 2026) and private firms struggling with client demand (North Carolina, February 2026): [Queens Eagle](https://queenseagle.com/all/2026/4/21/immigration-legal-groups-stretched-thin-in-queens), [SC Lawyers Weekly](https://sclawyersweekly.com/news/2026/02/17/navigating-high-stakes-the-challenges-and-rewards-of-practicing-immigration-law/). Signals are mixed: a Miami outlet frames demand as something that can slow: [Miami Living](https://www.miamilivingmagazine.com/post/what-s-driving-demand-for-immigration-lawyers-in-2026-and-how-can-solo-attorneys-and-small-law-firm).
- An AILA practitioner survey reports over one-third say they have more work than they can handle: [AILA file](https://www.aila.org/files/o-files/view-file/9F2DD5DD-7FE8-4E09-A919-D2F251B6BDF3). **This cuts both ways.** Those firms do not want more leads; they may want enquiries screened and booked without staff time. The pitch has to be "intake handled", not "more leads".
- A visible trigger: firms hiring bilingual intake staff. Examples of open postings: [Lisinski Law Firm, virtual intake](https://ats.rippling.com/lisinski-law-firm/jobs/1bdb84b3-5fb8-46b7-89c6-c936554b690e), [remote LATAM intake specialist](https://recruiting.paylocity.com/Recruiting/Jobs/Details/4089540).

**Ability to pay $997 a month (cited, then estimated).**
- Family-based green-card cases are commonly quoted as flat fees of about $2,400 to $6,000; consultations at $100 to $400: [Nolo](https://www.nolo.com/legal-encyclopedia/better-pay-immigration-attorney-flat-fee-hourly.html), [Visa-Pros](https://visa-pros.com/how-much-does-an-immigration-lawyer-cost-2026-flat-fee-pricing-guide/), [CitizenPath](https://citizenpath.com/immigration-lawyer-cost/). Mostly law-firm and marketing sites; rough.
- Estimated: $997 is 997 / 2,400 = 42% of one retained case at the low end. One extra retained case a month covers it more than twice over. In consultation fees alone it is 997 / 400 = 2.5 to 997 / 100 = 10 paid consultations.
- What they pay for the alternative: a remote bilingual intake specialist from a staffing vendor starts at $2,227 a month ([Legal Soft](https://www.legalsoft.com/intake-specialist-remote)) or $26,520 a year, which is $2,210 a month ([Uassist](https://www.uassistme.com/lp/legal-admin)). One Miami immigration firm posted a direct LATAM hire at $700 to $1,000 a month in wages (reported in a search summary of job postings; I could not tell which posting it came from, so **unverified**; one candidate: [posting](https://careers-page.com/reclatam/job/3W83YV7V)). WhatsApp inbox tools with AI replies run about $139 to $349 a month before usage and Meta fees ([third-party SleekFlow pricing guide](https://www.eesel.ai/blog/sleekflow-pricing); sources conflict).
- Reading: $997 sits above do-it-yourself software and at or just under a hired person. Clio's all-practice data puts solo lawyers at $83,219 average annual billables ([secondary summary](https://medium.com/@marcapple/2025-legal-trends-report-the-solo-and-small-firm-efficiency-revolution-3e0cc73dad1e)); estimated, $997 x 12 = $11,964 is 14% of that, so solos are doubtful buyers and firms of roughly 3 or more staff are the target (an assumption to test).

**How countable the outcome is.** Strong. Enquiry, response time and booking all sit in one WhatsApp thread plus a calendar entry. Firms that charge for consultations add a payment record. "Retained client" depends on the lawyer and should not be the promised unit.

**Delivery risks.**
- **Half the channel at best.** About 54% of Hispanic adults use WhatsApp (Pew 2023). Phone calls and web forms are out of scope by the owner's choice; the firm keeps handling those.
- **No call-backs to US numbers** on WhatsApp (Meta page above) and no promotional re-engagement after the 24-hour window closes. Follow-up must happen inside the window or by utility template with opt-in.
- **Language.** Enquiries arrive in Spanish, and for some firms Portuguese, Haitian Creole or others. The buyer conversation is in English, but the agent and any human backup must work in the clients' language. `business.md` says "English"; see open questions.
- **Fear and trust.** Prospects are discussing immigration status with a bot on a Meta product during an enforcement surge. Firms may refuse on client-safety grounds. Not researched; raise it in the first conversations.
- **Integration.** Booking needs write access to the firm's calendar or case system (Docketwise, Clio and others).
- **Message costs** now apply to service replies (table above).

**Regulatory flags (the customer's lawyer must clear each; I am not giving legal advice).**
- **Solicitation.** ABA Model Rule 7.3 bars live person-to-person solicitation; commentary says written messages a recipient can easily disregard, including texts and chat, fall outside "live" contact, but each state adopts its own version: [ABA Law Practice Magazine](https://www.americanbar.org/groups/law_practice/publications/law_practice_magazine/2023/january-february/ethics-avoiding-prohibited-lawyer-solicitation/), [NC Lawyers Weekly](https://nclawyersweekly.com/2024/12/12/navigating-the-ethics-of-digital-advertising-and-solicitation/). An inbound-only service mostly avoids this.
- **Unauthorised practice.** Commentary says Model Rule 5.5 puts the duty on the lawyer to understand what a chatbot tells people. The agent must screen and book only.
- **Disclosure and confidentiality.** Arizona guidance says a chatbot should make clear it is not a real person and be tested before going live: [State Bar of Arizona](https://www.azbar.org/for-legal-professionals/ethics/best-practices/er-7-1-communications-concerning-a-lawyer-s-services-and-er-7-3-solicitation-of-new-clients). An Oregon opinion (2026-208) addresses chatbots for intake and requires the lawyer to confirm confidentiality protections first: [Oregon State Bar](https://www.osbar.org/_docs/ethics/2026-208.pdf).
- **Pricing structure. Unverified, not searched:** lawyer conduct rules generally restrict sharing legal fees with non-lawyers and paying for referrals. A flat $997 a month is the safer shape; a price per signed client or a share of fees may not be allowed. Check before any per-result pricing is offered to a law firm.
- **Who the buyer is.** Sell only to licensed attorneys or accredited representatives. Unlicensed "notario" or immigration-consultant businesses are a fraud-risk category (not researched; my caution).

## 2. Consumer law firms marketing to Hispanic clients (personal injury first): qualified case enquiries

**Who.** Personal-injury, workers' compensation and similar firms that advertise in Spanish.

**Evidence.** Vendor only. A Spanish-language legal marketing agency recommends WhatsApp for following up warm leads and promotes WhatsApp ad formats to reach Spanish-speaking audiences: [Abogados Now](https://www.abogadosnow.com/?p=10009), [Abogados Now](https://www.abogadosnow.com/?p=24546). FindLaw sells Spanish-language marketing to law firms: [FindLaw](https://www.findlaw.com/lawyer-marketing/services/law-firm-marketing-spanish-speaking-clients/).

**Size.** Number of US personal-injury firms, and the share marketing in Spanish: **not found.**

**Ability to pay.** Strongest of the five in principle (contingency cases are high value; no figure searched, unverified). These firms already buy from agencies and intake call centres.

**Countability.** Medium. An enquiry is countable; "qualified" needs criteria agreed with the firm; a signed case depends on the firm.

**Risks.** Same conduct-rule flags as segment 1, sharper for solicitation because accident victims are a classic protected group. Competes with established agencies. Injury enquiries are urgent and often come by phone, which is out of scope.

**Why second.** It is the natural expansion from segment 1 (same buyer type, same rules, same agent design) rather than a separate bet. I would not pilot it first because I could not size it or find non-vendor channel evidence.

## 3. South Florida real-estate teams and developers selling to Latin American buyers: qualified buyer appointments

**Evidence.** Indirect. Global buyers bought 5,300 South Florida properties in 2025 (4,000 the year before): [MIAMI Realtors, January 2026](https://www.miamirealtors.com/wp-content/uploads/bsk-pdf-manager/2026/01/2025-MIAMI-International-Report.pdf). About 86% of South Florida new-construction sales to global buyers were to Latin Americans, and international buyers took 49% of new-construction sales over 18 months to July 2025: [MIAMI Realtors, November 2025](https://www.miamirealtors.com/2025/11/11/new-international-report-global-buyer-share-increases-for-miami-new-construction-units-buyers-from-73-countries/). Those buyers live in countries where WhatsApp is near-universal (vendor figure, first-pass file). **Not found:** any source saying how agents and these buyers actually communicate.

**Why it is interesting.** Leads have non-US numbers, so the US marketing pause does not apply to them.

**Size (cited, then estimated).** Nationally, foreign buyers bought 78,100 existing homes in April 2024 to March 2025, and 67,100 in the newer edition: [NAR](https://www.nar.realtor/newsroom/international-buyers-purchased-56-billion-worth-of-u-s-homes-from-april-24-to-march-25), [NAR](https://www.nar.realtor/news/real-estate-news/foreign-buyer-activity-rebounds-and-agents-are-taking-notice). 767 of 6,771 surveyed Realtors reported an international buyer: 767 / 6,771 = 11.3% (estimated). MIAMI Realtors has nearly 60,000 members: 5,300 / 60,000 = 0.09 global-buyer purchases per member per year (estimated). The business is concentrated in a small number of specialist teams and developer sales offices; count not found. My inference: payers number in the hundreds, not thousands (unverified).

**Ability to pay.** Medium to good per deal (median foreign purchase $494,400, NAR), but income is lumpy.

**Countability.** Weak for outcome selling: an appointment is countable, the commission arrives months later and depends on the agent.

**Regulatory.** Fair-housing rules on how buyers are screened; state licensing limits on what an unlicensed assistant may say about property (not researched).

## 4. Independent and buy-here-pay-here car dealers serving Hispanic buyers: appointments and finance applications

**Evidence.** A Dallas-based dealer group serving Hispanic buyers launched WhatsApp messaging in 2019, and its executive is quoted calling WhatsApp the go-to messaging application in the Latino community: [Auto Remarketing](https://www.autoremarketing.com/bhph/tricolor-and-ganas-leverage-whatsapp-integration-reach-hispanic-car-shoppers/), [LivePerson release](https://pr.liveperson.com/index.php?item=578). Seven years old, from a press release; whether it still runs is unknown, and I did not check that company's current status. A dealer-software vendor reports more leads and funded deals for a WhatsApp-enabled group (vendor analysis, not specific to Hispanic buyers, and published by a UK trade title): [AM Online](https://www.am-online.com/news/whatsapp-leads-deliver-twice-as-many-funded-dealer-sales).

**Size.** Nearly 117,000 licensed independent dealer locations in 2025 (secondary summary of NIADA's report; NIADA itself says the licensee count overstates active dealers): [Blue & Co.](https://www.blueandco.com/independent-auto-dealers/), [NIADA](https://niada.com/dashboard/how-many-dealers-are-there-really/). Share serving mainly Hispanic buyers: **not found.** Without it the segment cannot be sized.

**Ability to pay.** Medium; per-vehicle margins not searched (unverified).

**Countability.** Medium. Appointments and applications are countable; shows and funded deals depend on the dealer.

**Risks.** Credit conversations bring lending and advertising rules (not researched). Dealers already buy from several chat and lead vendors.

## 5. Clinics and dental practices with Spanish-speaking patients: booked and kept appointments

Listed because the team's earlier Version B was clinics. **Not recommended in the US.** Meta reportedly states its WhatsApp Business Platform is not HIPAA compliant and that it is not a business associate; appointment details count as protected health information; guidance is to move patients to a channel covered by a BAA: [Paubox](https://www.paubox.com/blog/whatsapp-hipaa-compliant), [HIPAA Journal](https://www.hipaajournal.com/?p=8073). Evidence of US patient preference for WhatsApp is thin: a review notes about half of US Hispanic adults use it ([PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC6900568/)) and one commentary describes a physician receiving readings by WhatsApp ([CHCF](https://www.chcf.org/blog/national-latino-physician-day-focus-bridging-digital-divide)). A WhatsApp-only booking service for a US clinic would put the customer in breach on the first appointment message.

## Looked at and not ranked

- **Freight forwarders and couriers shipping to Latin America (Miami).** One forwarder advertises WhatsApp chat ([GM International](https://www.gmfreight.com/about-us.php)); directories list only 26 to 36 Miami forwarders ([Clutch](https://clutch.co/logistics/freight-forwarders/miami)). No national count found. Not enough to rank.
- **Remittance agents, diaspora travel agencies, tax preparers, insurance agencies serving immigrant communities.** Not researched this pass. My expectation that few can pay $997 a month is unverified.
- **International student recruitment and medical tourism.** Not researched. In both, the paying business is often outside the US, which the owner has ruled out.
- **Hispanic-owned businesses as a whole.** 406,086 Hispanic-owned employer firms in 2021 ([Census](https://census.gov/library/stories/2024/10/hispanic-owned-businesses.html)); a Brookings analysis gives 465,202 for 2022 ([Brookings](https://www.brookings.edu/articles/charting-the-surge-in-latino-or-hispanic-owned-businesses-in-the-us/)). This is not a segment: owner ethnicity does not show that customers enquire by WhatsApp, and construction is the largest sector.

## Can this reach the goal? An honest answer

Goal arithmetic from `config.json` (assumed inputs): $1,000,000 / $997 = 1,003.01, so 1,004 active customers.

- **Immigration law alone: no, not on the evidence I have.** 1,004 / 19,969 = 5.0% of every immigration-law business in the country, including corporate practices and solos, paying $997 every month. The first-pass home-services segment needed 0.52% of its pool; this needs nearly ten times that share.
- **Illustration only (assumed penetration, no source):** 1% of 19,969 = 200 customers = $199,400 a month. 2% = 399 customers = $397,803 a month. I have no data to say which, if either, is achievable.
- **Largest realistic pool.** The largest pool I can count with channel evidence is those ~20,000 businesses. Adding segment 2 would enlarge it, but I could not count it. A cross-industry pool of "US businesses whose customers enquire in Spanish on WhatsApp" may be large enough in principle; nobody publishes a count and I will not invent one.
- **What would change the answer:** a higher price for multi-lawyer firms; adding phone and SMS later (reopens the 194,549-location home-services pool from the first pass); or selling to businesses abroad. All three are the owner's decisions.

The pilot of 3 to 5 firms is unaffected by this ceiling. The $1M-a-month goal is.

## Where the first 15 conversations come from (immigration law firms)

Method notes only. No list was built, no one was contacted. Team rules apply: WhatsApp outreach needs opt-in, so first contact is by email or in person, with a business reason and an opt-out, queued for owner approval.

**Pick firms that already show the trigger (public signals):**
1. A WhatsApp number or "WhatsApp us" button on the firm's own website. This is the qualifying test: no existing WhatsApp enquiries, no fit.
2. Active click-to-WhatsApp or Spanish-language ads, visible in Meta's public Ad Library (method; not checked this pass).
3. An open job post for a bilingual intake specialist, like the two linked in segment 1 (I did not open them; whether those two firms practise immigration law is unverified).

**Directories to build the list from:**
- AILA's public lawyer search, filterable by language and location: [ailalawyer.com](https://ailalawyer.com/).
- FindLaw's immigration attorney directory: [FindLaw](https://www.findlaw.com/immigration/immigration-attorneys.html).
- App directories that show which firms' tools exist around intake: [Docketwise integrations](https://www.docketwise.com/integrations/), [Clio app directory](https://www.clio.com/app-directory/docketwise/).
- Start with metros where both Spanish-speaking clients and firms are dense (Miami, Houston, Los Angeles, New York are my assumption, not sourced).

**Associations and events:**
- AILA Annual Conference, 23 to 26 June 2027, National Harbor, Maryland: [AILA](https://www.aila.org/conferences/annual-conference).
- AILA Nevada Chapter Law Practice Management Conference 2027 (practice-management audience, the closest fit): [AILA](https://www.aila.org/shop/products/view/aila-nevada-chapter-law-practice-management-conference).
- AILA Spring Conference, Washington DC, 9 April 2027, and Fall Conference, Philadelphia, 16 to 17 September 2027: [AILA conferences](https://www.aila.org/conferences/in-person).
- AILA local chapters. Number and contacts not found this pass.

**Communities and shows where firm owners discuss running the practice:**
- The Immigration Lawyers Podcast, with practice-management episodes; its notes point to a lawyers-only community and to a Skool community called "Power Hub": [Apple Podcasts](https://podcasts.apple.com/us/podcast/id1111797806), [episode 401](https://immigrationlawyerspodcast.libsyn.com/401-practice-management-w-ruby-lichte-powers-esq-aug-2025). Community sizes not found.
- Immigration Uncovered (Docketwise's podcast on building an immigration practice): [Apple Podcasts](https://podcasts.apple.com/us/podcast/id1696185999).
- Law Firm Growth Lab podcast (immigration and family-law firm owners on marketing): [Pocket Casts](https://pocketcasts.com/podcast/law-firm-growth-lab/0e8db770-9655-013e-8024-0affdb99cfd5).
- Abogados Now webinars for firms marketing to Hispanic clients; an audience of the right firms, and also a possible competitor or partner: [abogadosnow.com](https://www.abogadosnow.com/?p=26317).
- Facebook groups for immigration lawyers: none verified this pass.

**Search terms prospects' own clients use (to find firms advertising on them; no volume data, the Ahrefs and Similarweb connectors failed to connect):** "abogado de inmigración WhatsApp", "abogado de inmigración cerca de mí", "consulta de inmigración". These are my suggestions, unmeasured.

**What the first conversations must find out (not sell):** how many WhatsApp enquiries arrive a week; who answers and how fast; what share become consultations; whether the firm would let an AI agent make first contact; and what the firm's bar rules require. These numbers replace every vendor figure in this file.

## Questions only the owner can answer

1. **Language.** `business.md` says "United States, English". The best-fit customers' own clients write in Spanish (and sometimes Portuguese or Haitian Creole). Can you deliver AI agents and human backup in Spanish? If not, I have no strong segment to offer.
2. **Is the 5.0% ceiling acceptable?** If the $1M-a-month goal is firm, WhatsApp-only in the US probably cannot reach it from this segment. Would you raise the price for larger firms, add phone and SMS later, or serve businesses abroad?
3. **Law firms as first customers.** Are you willing to work under lawyer conduct rules (bot disclosure, no legal advice, confidentiality terms, flat fee only)? Do you have a lawyer to review the service terms?
4. **Sensitive data.** Are you prepared to handle immigration-status information, and where is conversation data stored?
5. **Calling.** Do you depend on calling leads back over WhatsApp? Meta's page says business-initiated calls are not available in the US. Please confirm on your own account what your numbers can do.
6. **Meta charges.** Service replies have been billed since 1 October 2026. Who pays Meta's fees, you or the customer?
7. **Ads.** The outcome needs inbound conversations. Will customers run their own click-to-WhatsApp ads, or is that part of the $997? Ad spend is outside the team's zero budget.
8. **Network access for research.** Allowing developers.facebook.com, pewresearch.org, aila.org and ibisworld.com would let me confirm the policy table, the usage figures and the pool size instead of relying on search summaries.
