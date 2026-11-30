import Link from "next/link";
import { ArticleSection } from "@/components/Article";
import { ReviewsSection } from "@/components/Blocks";
import { Button } from "@/components/Button";
import { OpenCallBox } from "@/components/CallBox";
import { ChipLink } from "@/components/Cards";
import { FinalCta } from "@/components/FinalCta";
import { Banner, LocationLayout } from "@/components/LocationLayout";
import { BUSINESS } from "@/lib/constants";
import { buildMetadata } from "@/lib/metadata";
import { pageSchema } from "@/lib/schema";

const PATH = "/movers-and-packers-in-umm-al-quwain/";
const TITLE = "Movers in Umm Al Quwain | Movers and Packers UAQ";
const DESCRIPTION =
  "Need movers in Umm Al Quwain? Al Hatem Movers and Packers Umm Al Quwain handles home, villa and office moves with safe packing. Free quote.";
const IMG = "/images/movers-and-packers-in-umm-al-quwain";
const IMAGE = `${IMG}/movers-packers-umm-al-quwain.webp`;
const IMAGE_ALT = "Movers and packers in Umm Al Quwain with a moving truck and crew outside a villa";

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  image: IMAGE,
  imageAlt: IMAGE_ALT,
});

const faqs = [
  [
    "How much do movers cost in Umm Al Quwain?",
    "A move in Umm Al Quwain typically costs AED 150–15,000 or more. Local apartments typically cost AED 700–4,500 transport-only depending on size, a single item AED 150–250, and a 3-bedroom villa AED 3,500–6,000 before packing. A move between Umm Al Quwain and Dubai, Sharjah or Ajman is quoted as one flat figure for the whole route. The exact price is confirmed in a written, itemised estimate before you commit.",
  ],
  [
    "Do you move from Dubai to Umm Al Quwain?",
    "Yes. We handle Dubai to UAQ and UAQ to Dubai moves with one crew and one quote.",
  ],
  [
    "Do you move between Sharjah, Ajman and Umm Al Quwain?",
    "Yes. Moves between Sharjah, Ajman and UAQ are short routes and are often possible on the same day, subject to availability.",
  ],
  [
    "Can you move a full villa in one day?",
    "Many villa moves can be completed in a day with a large enough crew and an early start. For larger homes, we may recommend packing the day before.",
  ],
  ["Do you provide packing materials?", "Yes. Cartons, wrap, blankets, tape and covers are available."],
  [
    "Do you dismantle and reassemble furniture?",
    "Yes, including beds, wardrobes, majlis seating, dining sets and office desks.",
  ],
  [
    "Are my items insured?",
    "Ask us for the terms that apply to your move and we will confirm them in writing. Al Hatem Movers is licensed and insured.",
  ],
  [
    "Which areas of Umm Al Quwain do you serve?",
    "Al Salamah, Al Salam City, Al Ramlah, Umm Al Quwain Marina, Siniyah Island, Al Haditha, Al Humrah, Al Maidan, Al Raas, Al Riqqah, the Old Town, Falaj Al Mualla, the industrial area and the free zone.",
  ],
  [
    "Do you store furniture?",
    "Yes. Short and long term storage is available in the warehouse we operate.",
  ],
  ["How do I get a quote?", "Call or WhatsApp +971 56 626 4074 with your addresses, date and a few photos."],
] as const;

const schema = pageSchema({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
  image: IMAGE,
  imageAlt: IMAGE_ALT,
  crumbs: [
    ["Areas We Serve", "/areas-we-serve/"],
    ["Movers and Packers in Umm Al Quwain", PATH],
  ],
  service: {
    name: "Movers and Packers in Umm Al Quwain",
    serviceType: "Moving and packing services",
    description:
      "Need movers and packers in Umm Al Quwain? Get professional packing, villa, apartment, office and inter-emirate moving services. Request a free quote.",
    areaServed: { "@type": "City", name: "Umm Al Quwain" },
  },
  faqs,
});

function QuoteButtons() {
  return (
    <div className="not-prose flex flex-wrap gap-3">
      <Button href={BUSINESS.phoneHref} variant="secondary">
        Call +971 56 626 4074
      </Button>
      <Button href={BUSINESS.whatsappHref} variant="whatsapp">
        Chat on WhatsApp
      </Button>
      <Button href="/contacts/">Request a Free Quote</Button>
    </div>
  );
}

export default function UmmAlQuwainPage() {
  return (
    <LocationLayout
      schema={schema}
      crumbLabel="Movers and Packers in Umm Al Quwain"
      title="Trusted Movers in Umm Al Quwain – Safe & Affordable Home, Villa and Office Relocation"
      heroImage={{ src: IMAGE, alt: IMAGE_ALT, ratio: "16:9" }}
      intro={
        <p>
          As trusted movers in Umm Al Quwain, Al Hatem Furniture Moving Company provides
          professional packing, transport, furniture assembly and storage — from family villas in Al
          Salamah and Al Raas to homes at Umm Al Quwain Marina and offices in the industrial and
          free zone areas — plus moves between UAQ and Dubai, Sharjah, Ajman and Ras Al Khaimah.
          Call <a href={BUSINESS.phoneHref}>+971 56 626 4074</a> for a free written quote.
        </p>
      }
      actions={
        <>
          <Button href="/contacts/" size="lg">
            Get a Free Moving Quote
          </Button>
          <Button href={BUSINESS.phoneHref} variant="secondary" size="lg">
            Call Now +971 56 626 4074
          </Button>
          <Button href={BUSINESS.whatsappHref} variant="whatsapp" size="lg">
            WhatsApp Us
          </Button>
        </>
      }
      faqId="uaq-faq-title"
      faqTitle="Frequently Asked Questions About Movers in Umm Al Quwain"
      faqs={faqs}
      nearby={
        <>
          <ChipLink href="/movers-and-packers-in-sharjah/">Movers in Sharjah</ChipLink>
          <ChipLink href="/movers-and-packers-in-ajman/">Movers in Ajman</ChipLink>
          <ChipLink href="/movers-and-packers-in-ras-al-khaimah/">Movers in Ras Al Khaimah</ChipLink>
          <ChipLink href="/areas-we-serve/">All Areas We Serve</ChipLink>
        </>
      }
      after={
        <>
          <ArticleSection id="uaq-explore" title="Explore Our Other Moving Locations">
            <p>
              We also serve <Link href="/movers-and-packers-in-sharjah/">Sharjah</Link>,{" "}
              <Link href="/movers-and-packers-in-ajman/">Ajman</Link>,{" "}
              <Link href="/movers-and-packers-in-ras-al-khaimah/">Ras Al Khaimah</Link>,{" "}
              <Link href="/movers-and-packers-in-fujairah/">Fujairah</Link>,{" "}
              <Link href="/movers-and-packers-in-abu-dhabi/">Abu Dhabi</Link> and{" "}
              <Link href="/movers-and-packers-in-al-ain/">Al Ain</Link>. For Dubai, see our{" "}
              <Link href="/home-movers-and-packers-in-dubai/">home movers</Link>,{" "}
              <Link href="/office-movers-in-dubai/">office movers</Link> and{" "}
              <Link href="/services/">all services</Link>.
            </p>
          </ArticleSection>
          <FinalCta
            id="uaq-final-title"
            title="Book Your Umm Al Quwain Move Today"
            actions={[
              { kind: "call", label: "Call +971 56 626 4074" },
              { kind: "whatsapp", label: "Chat on WhatsApp" },
              { kind: "contact", label: "Request a Free Quote" },
            ]}
          >
            <p>
              Call our Movers in Umm Al Quwain team on +971 56 626 4074 or message us on WhatsApp for
              a free quote.
            </p>
          </FinalCta>
        </>
      }
    >
      <ArticleSection
        id="uaq-quick"
        title="Quick Answer: Who Are the Best Movers and Packers in Umm Al Quwain?"
      >
        <p>
          <strong>Al Hatem Movers</strong> provides home, villa, apartment and office moving in Umm
          Al Quwain (UAQ) and between UAQ and Dubai, Sharjah, Ajman, Ras Al Khaimah and Abu Dhabi.
          Services include packing, loading, transport, dismantling and reassembly of furniture,
          unpacking and storage, carried out by our own crew in our own trucks. Quotes are written
          and itemised, and depend on inventory, access, distance and date. Call{" "}
          <a href={BUSINESS.phoneHref}>+971 56 626 4074</a> to get a free estimate.
        </p>
        <p>
          Below you will find how moving in Umm Al Quwain differs from moving in Dubai, which
          communities we serve, how inter-emirate moves are planned, what affects pricing and how to
          prepare, written for UAQ residents, new homeowners and local businesses.
        </p>
        <div className="not-prose flex flex-wrap gap-3">
          <Button href={BUSINESS.phoneHref} variant="secondary">
            Call +971 56 626 4074
          </Button>
          <Button href="/contacts/">Get a Free Quote</Button>
        </div>
      </ArticleSection>

      <ArticleSection
        id="uaq-local"
        tone="neutral"
        title="Local Movers in Umm Al Quwain Who Plan for Villas, Coastal Homes and Commutes"
      >
        <p>
          Umm Al Quwain is the quietest of the seven emirates, and its housing reflects that. Most
          homes are villas and low-rise apartments on wide residential streets, with large family
          plots in Al Salamah, Al Raas and Al Humrah, villa communities at Umm Al Quwain Marina, and
          new waterfront projects rising on Siniyah Island. Many residents commute to Sharjah, Ajman
          or Dubai, and many families move to UAQ for more space at a lower rent.
        </p>
        <p>
          That means moves in UAQ usually involve more furniture per home, more outdoor items and
          longer drives from other emirates than a typical Dubai apartment move. Our approach is to
          plan those factors first: the size of the truck, the number of movers, the packing scope,
          the route from your origin and a start time that avoids the morning traffic on the roads
          into Sharjah and Dubai.
        </p>
        <p>
          Because many UAQ moves start or finish in another emirate, we treat the drive as part of
          the job, not an extra. One crew, one plan and one quote cover packing, the journey and
          unloading. If your move starts in Dubai, our{" "}
          <Link href="/home-movers-and-packers-in-dubai/">home movers and packers in Dubai</Link> can
          collect from any Dubai community.
        </p>
        <ul className="check-list grid gap-2">
          <li>Written estimate covering the full route</li>
          <li>Own trucks and own permanent crew, no subcontracting</li>
          <li>Strong experience with villa and townhouse relocations</li>
          <li>Heat-aware scheduling for summer moves</li>
          <li>Same-day and short-notice slots, subject to availability</li>
        </ul>
      </ArticleSection>

      <ArticleSection
        id="uaq-who"
        title="Who We Move in Umm Al Quwain"
        banner={
          <Banner
            src={`${IMG}/umm-al-quwain-villa-move.webp`}
            alt="Movers loading wrapped majlis furniture from a villa in Umm Al Quwain"
            ratio="3:2"
          />
        }
      >
        <p>
          UAQ’s customer mix is wider than most people expect. These are the groups we hear from most
          often.
        </p>
        <h3>Families Moving for More Space</h3>
        <p>
          Households moving from apartments in Sharjah, Ajman or Dubai into larger villas with
          gardens, majlis rooms and more storage.
        </p>
        <h3>Commuters Working in Sharjah or Dubai</h3>
        <p>
          Professionals who live in UAQ for the space and the price, and need a move planned around a
          working week.
        </p>
        <h3>Buyers Moving Into New Homes</h3>
        <p>
          Owners collecting keys at new waterfront and villa developments, often furnishing a home
          for the first time.
        </p>
        <h3>Long-Term Residents Upgrading Villas</h3>
        <p>
          Families moving between UAQ districts, such as from Al Raas to Al Salamah, with large
          inventories collected over years.
        </p>
        <h3>Small Businesses and Workshops</h3>
        <p>
          Offices, shops, workshops and warehouses moving within the industrial area, the free zone
          or the city.
        </p>
        <h3>Landlords and Property Managers</h3>
        <p>Move-out and move-in cycles between tenants, including furniture, appliance and storage handling.</p>
      </ArticleSection>

      <ArticleSection id="uaq-services" tone="neutral" title="Moving Services We Provide in Umm Al Quwain">
        <p>
          Choose a single step or the complete service. As movers and packers in Umm Al Quwain that
          families rely on, every quote lists what is included and what is optional.
        </p>
        <h3>Villa and House Moving</h3>
        <p>
          Room-by-room inventory, a larger crew, protected doorways and garden furniture handling.
          See our <Link href="/villa-movers-in-dubai/">villa moving service</Link>.
        </p>
        <h3>Apartment Moving</h3>
        <p>
          Lift booking, corridor protection and efficient loading for apartment buildings across the
          city. Compare our <Link href="/apartment-movers-in-dubai/">apartment movers</Link> service.
        </p>
        <h3>Office and Commercial Moves</h3>
        <p>
          Desks, cabinets, IT equipment, shop fixtures and light workshop equipment moved with
          minimal downtime. See <Link href="/office-movers-in-dubai/">office movers</Link>.
        </p>
        <h3>Packing and Unpacking</h3>
        <p>
          Professional materials and room-by-room labelling. More on{" "}
          <Link href="/packing-and-unpacking-services-in-dubai/">packing services</Link>.
        </p>
        <h3>Furniture Dismantling and Assembly</h3>
        <p>
          Beds, wardrobes, majlis seating, dining sets and TV units dismantled and reassembled on
          arrival. Read about our <Link href="/furniture-movers-in-dubai/">furniture movers</Link>.
        </p>
        <h3>Storage Between Homes</h3>
        <p>
          Short and long term storage in the warehouse we operate when move-out and move-in dates do
          not align. See <Link href="/storage-solutions-in-dubai/">storage solutions</Link>.
        </p>
      </ArticleSection>

      <ArticleSection id="uaq-where" title="Where in Umm Al Quwain Do We Work?">
        <p>
          We cover the whole emirate, from the old town on the peninsula to the inland villa
          districts. These are the areas customers ask about most.
        </p>
        <h3>Al Salamah and Al Salam City</h3>
        <p>
          Large residential districts with family villas and newer apartment buildings, close to the
          main roads toward Ajman and Sharjah. Good truck access in most streets.
        </p>
        <h3>Al Ramlah and Umm Al Quwain Marina</h3>
        <p>
          Villa communities near Al Ittihad Road (E11), including the Mistral villas at Umm Al
          Quwain Marina. Expect community rules for trucks and working hours.
        </p>
        <h3>Siniyah Island</h3>
        <p>
          A new waterfront development with apartments and villas being handed over in phases. Moves
          here are planned around developer move-in rules, access points and new-home protection.
        </p>
        <h3>Al Haditha, Al Humrah and Al Maidan</h3>
        <p>
          Established residential areas with villas and low-rise apartments. Streets are quieter, but
          narrow lanes in some blocks need a smaller truck or a longer carry.
        </p>
        <h3>Al Raas, Al Riqqah and the Old Town</h3>
        <p>
          The historic heart of UAQ near the Corniche and museum, with traditional villas on generous
          plots. Planning parking and the walk from the door to the truck matters here.
        </p>
        <h3>Falaj Al Mualla</h3>
        <p>
          The inland agricultural and residential area. Longer drives within the emirate, so route
          and timing are agreed in advance.
        </p>
        <h3>Industrial Area and Free Zone</h3>
        <p>
          Offices, warehouses and workshops. Moves are planned around business hours, loading docks
          and site access.
        </p>
      </ArticleSection>

      <ArticleSection
        id="uaq-route"
        tone="neutral"
        title="How Does a Move Between Umm Al Quwain and Dubai Work?"
        footer={
          <div className="table-wrap rich">
            <table>
              <caption className="sr-only">Common routes for Umm Al Quwain moves</caption>
              <thead>
                <tr>
                  <th scope="col">Route</th>
                  <th scope="col">Planning notes</th>
                  <th scope="col">Ask us about</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <Link href="/movers-and-packers-in-dubai-marina/">Dubai Marina</Link>,{" "}
                    <Link href="/movers-and-packers-in-jvc/">JVC</Link> or{" "}
                    <Link href="/movers-and-packers-in-al-barsha/">Al Barsha</Link> to Umm Al Quwain
                    Marina
                  </td>
                  <td>Apartment to villa, longest Dubai route</td>
                  <td>Early start and villa crew</td>
                </tr>
                <tr>
                  <td>Deira, Mirdif or Al Qusais to Al Salamah</td>
                  <td>Shorter route via E311</td>
                  <td>Same-day options</td>
                </tr>
                <tr>
                  <td>Sharjah (Al Nahda or Al Taawun) to Al Raas</td>
                  <td>Tower to villa, lift booking at pickup</td>
                  <td>Off-peak loading</td>
                </tr>
                <tr>
                  <td>Ajman to Al Haditha or Al Humrah</td>
                  <td>Short route, flexible timing</td>
                  <td>Same-day options</td>
                </tr>
                <tr>
                  <td>Umm Al Quwain to Ras Al Khaimah</td>
                  <td>Coastal route north</td>
                  <td>Full-route flat quote</td>
                </tr>
              </tbody>
            </table>
          </div>
        }
      >
        <p>
          Many moves into UAQ begin in Dubai, Sharjah or Ajman, so the journey is a central part of
          the plan. The key differences are time, route and traffic, which we cover in your quote.
        </p>
        <h3>Which roads are used for Dubai to UAQ moves?</h3>
        <p>
          Trucks generally travel on Sheikh Mohammed bin Zayed Road (E311) or Emirates Road (E611)
          for most Dubai pickups, or along Al Ittihad Road (E11) through Sharjah and Ajman for
          coastal addresses. We choose the route on the morning of the move based on live traffic,
          and we start early to avoid the peak commuter windows.
        </p>
        <h3>How long does the drive take?</h3>
        <p>
          Without heavy traffic, the drive from northern Dubai to UAQ is typically around an hour,
          and longer from Dubai Marina or Dubai Hills. From Sharjah or Ajman it is usually much
          shorter. The full move takes longer once packing, loading and unloading are added, so we
          give you a time window in the quote and confirm it the day before.
        </p>
        <h3>Can a Dubai to Umm Al Quwain move be done in one day?</h3>
        <p>
          For apartments and most villas, yes, with an early start. For large villas or offices, we
          may recommend packing the day before and loading and moving the next morning. The best
          option depends on your inventory, so we decide it during the assessment.
        </p>
      </ArticleSection>

      <ArticleSection id="uaq-planning" title="Planning a Move to or Within Umm Al Quwain?">
        <p>
          Send us your addresses, moving date and a few photos. We reply with a written quote. Call
          +971 56 626 4074 or chat on WhatsApp.
        </p>
        <QuoteButtons />
      </ArticleSection>

      <ArticleSection
        id="uaq-cost"
        tone="neutral"
        title="What Affects Moving Costs in Umm Al Quwain?"
        footer={<OpenCallBox tone="light" prompt="Request a Free Moving Estimate" />}
      >
        <p>
          A fair price depends on the job, not on a fixed rate card. These are the elements that
          determine the cost of a UAQ move, and the ones we discuss with you before quoting.
        </p>
        <p>
          A move in Umm Al Quwain typically costs AED 150–15,000 or more, depending on move type,
          distance, packing scope and access. A local apartment typically costs AED 700–1,200 for a
          studio, AED 1,000–1,800 for a 1-bedroom, AED 1,800–3,000 for a 2-bedroom, and AED
          2,800–4,500 for a 3-bedroom, transport-only, or AED 1,000–1,600, AED 1,500–2,400, AED
          2,500–3,800, and AED 3,800–5,500 with full packing. A 2-bedroom villa typically costs AED
          1,500–2,500, and a 3-bedroom villa AED 3,500–6,000 before packing. A single item typically
          costs AED 150–250, and a small office typically costs AED 1,000–2,500. A move between Umm
          Al Quwain and Dubai, Sharjah or Ajman is quoted as one flat figure for the whole route,
          confirmed in writing before work begins, with distance and return travel included, not
          added later. The exact price is confirmed in a written, itemised estimate before you
          commit.
        </p>
        <div className="table-wrap">
          <table>
            <caption className="sr-only">Umm Al Quwain starting prices by move type</caption>
            <thead>
              <tr>
                <th scope="col">Move type</th>
                <th scope="col">What usually drives the price</th>
                <th scope="col">Starting price</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1 bedroom apartment</td>
                <td>Lift access, distance, packing scope</td>
                <td>AED 1,000–1,800</td>
              </tr>
              <tr>
                <td>2 to 3 bedroom apartment</td>
                <td>Furniture volume, floor level</td>
                <td>AED 1,800–4,500</td>
              </tr>
              <tr>
                <td>Villa or townhouse</td>
                <td>Number of rooms, outdoor items, crew size</td>
                <td>AED 1,500–6,000</td>
              </tr>
              <tr>
                <td>Office or shop</td>
                <td>Workstations, equipment, after-hours needs</td>
                <td>AED 1,000–2,500</td>
              </tr>
              <tr>
                <td>Inter-emirate (from Dubai, Sharjah or Ajman)</td>
                <td>Distance, time on road, return trip</td>
                <td>Quoted as one flat figure for the whole route</td>
              </tr>
            </tbody>
          </table>
        </div>
        <h3>Why do villa and inter-emirate moves cost more?</h3>
        <p>
          They need more crew hours, more truck space and longer travel. A UAQ villa can hold two or
          three times the volume of an apartment, with majlis furniture, garden sets and
          storage-room items, and a longer route adds driving time and return travel. We include
          those in the written estimate so you can plan.
        </p>
        <h3>How can I reduce the cost of my move?</h3>
        <ul className="check-list grid gap-2">
          <li>Declutter before packing so you move less.</li>
          <li>Pack non-fragile items yourself and ask us to handle fragile ones.</li>
          <li>Choose a mid-week, mid-month date.</li>
          <li>Confirm access and community rules at both addresses in advance.</li>
          <li>Send photos so the estimate is accurate.</li>
        </ul>
        <p>
          For more ways to save, see our guide to{" "}
          <Link href="/affordable-movers-in-dubai/">affordable movers in Dubai</Link>.
        </p>
      </ArticleSection>

      <ArticleSection id="uaq-process" title="Our Umm Al Quwain Moving Process">
        <h3>1. Free Quote</h3>
        <p>Call or WhatsApp with your addresses, date and inventory.</p>
        <h3>2. Survey and Plan</h3>
        <p>We confirm the crew, truck size, route and time window.</p>
        <h3>3. Pack and Protect</h3>
        <p>Furniture blankets, cartons and wrap protect every item.</p>
        <h3>4. Load and Travel</h3>
        <p>Secure loading, then a planned route with regular updates.</p>
        <h3>5. Deliver and Set Up</h3>
        <p>Unloading, furniture assembly and box placement room by room.</p>
        <h3>6. Final Check</h3>
        <p>A walkthrough with you before the crew leaves.</p>
      </ArticleSection>

      <ArticleSection
        id="uaq-coastal"
        tone="neutral"
        title="Protecting Coastal Homes and Belongings in Umm Al Quwain"
      >
        <p>
          Much of UAQ sits along the lagoons and the coast, so humidity, sea air and summer heat are
          part of every move. We plan for them rather than react to them.
        </p>
        <h3>How do you protect furniture and electronics from heat and humidity?</h3>
        <p>
          We wrap wood, leather and upholstery in breathable covers, keep electronics padded and
          upright, and avoid leaving a loaded truck in direct midday sun. Early starts and shaded
          parking are used wherever we can.
        </p>
        <h3>What about garden furniture, outdoor items and sports gear?</h3>
        <p>
          Outdoor furniture is cleaned, dismantled where needed and wrapped so it does not scratch
          indoor items. Fishing gear, kayaks, bicycles and gym equipment are loaded in a separate
          zone of the truck.
        </p>
        <h3>Can you move majlis furniture, artwork and antiques?</h3>
        <p>
          Yes. Majlis seating, framed art, mirrors and antiques are wrapped with rigid protection and
          transported upright and secure. Tell us in advance so we allocate the right materials.
        </p>
      </ArticleSection>

      <ArticleSection
        id="uaq-new-home"
        title="Moving Into a New Waterfront Home in Umm Al Quwain"
        banner={
          <Banner
            src={`${IMG}/umm-al-quwain-waterfront-new-home-move.webp`}
            alt="Movers protecting furniture during a move into a new waterfront home in Umm Al Quwain"
            ratio="2:1"
          />
        }
      >
        <p>
          New developments such as Umm Al Quwain Marina and Siniyah Island bring a different kind of
          move: brand-new floors, fresh paint and community rules that are still being applied.
        </p>
        <ul className="check-list grid gap-2">
          <li>
            <strong>Check the move-in rules.</strong> Developers and community management usually set
            move-in hours, truck access points and a permit process. Ask for them before you book the
            date.
          </li>
          <li>
            <strong>Protect new finishes.</strong> We lay floor protection, guard door frames and pad
            lifts so you do not start life in your new home with scratches.
          </li>
          <li>
            <strong>Plan deliveries in order.</strong> If new furniture is arriving from shops, we can
            coordinate so your existing items go in first and the rooms are not blocked.
          </li>
          <li>
            <strong>Use storage while snagging is finished.</strong> If handover is delayed, we can
            store your furniture and deliver it when the home is ready.
          </li>
        </ul>
      </ArticleSection>

      <ArticleSection
        id="uaq-business"
        tone="neutral"
        title="Business and Commercial Moves in Umm Al Quwain"
      >
        <p>
          UAQ’s industrial area and free zone host offices, trading companies, workshops and
          warehouses. Commercial moves need careful sequencing to protect uptime.
        </p>
        <h3>How do you move an office with minimal downtime?</h3>
        <p>
          We prepare a floor plan, label each workstation and move in phases. IT equipment is
          disconnected, packed, moved and reconnected by your IT team or ours, and furniture is
          reassembled in the new layout. Moves can be done after hours or over the weekend.
        </p>
        <h3>Do you relocate shops, workshops and warehouses?</h3>
        <p>
          Yes. We handle retail fixtures, shelving, stock, office furniture and light workshop
          equipment, subject to a site visit and an inventory.
        </p>
      </ArticleSection>

      <ArticleSection id="uaq-timing" title="When Is the Best Time to Move in Umm Al Quwain?">
        <p>
          Timing affects comfort, price and availability. UAQ follows the same seasonal rhythm as the
          rest of the UAE.
        </p>
        <h3>Is winter the easiest season for a UAQ move?</h3>
        <p>
          Generally, yes. From roughly November to March the weather is mild, crews work faster and
          outdoor loading is comfortable. Popular weekend dates fill up, so book early.
        </p>
        <h3>Can I still move in the summer months?</h3>
        <p>
          Yes. Summer moves are common because leases end and school years change. We start early,
          keep crews hydrated, load heat-sensitive items last and avoid leaving a loaded truck in the
          sun.
        </p>
        <h3>Which days are usually cheapest and easiest?</h3>
        <p>
          Mid-month weekdays outside public holidays usually have the widest slot choice, and
          building and community management are easier to reach. Month-end and weekend dates are the
          busiest.
        </p>
        <h3>Can I move during Ramadan or Eid?</h3>
        <p>
          Yes. During Ramadan we adjust working hours and plan earlier starts. Around Eid holidays,
          community offices may close for several days, so arrange permits before the holiday begins.
        </p>
      </ArticleSection>

      <ArticleSection
        id="uaq-ask"
        tone="neutral"
        title="What to Ask Before Hiring Movers and Packers in Umm Al Quwain"
      >
        <h3>Is the quote written and itemised?</h3>
        <p>
          A verbal price is easy to change. Ask for a written quote that lists crew size, truck,
          packing, dismantling and any extra charges.
        </p>
        <h3>Does the price include the drive from another emirate?</h3>
        <p>
          For moves from Dubai, Sharjah or Ajman, confirm that distance and return travel are
          included, not added later.
        </p>
        <h3>Will the company’s own crew do the move?</h3>
        <p>
          Ask whether the movers are the company’s own staff and whether the same team that loads
          will also unload at your new home.
        </p>
        <h3>How will the crew protect the house or building?</h3>
        <p>
          Look for floor protection, door frame guards and lift padding. These prevent the small
          damages that lead to deposit disputes.
        </p>
      </ArticleSection>

      <ArticleSection id="uaq-checklist" title="Umm Al Quwain Moving Checklist">
        <ol className="step-list">
          <li>Confirm your move date with your landlord or community management.</li>
          <li>Ask about truck access, gate passes and working-hour limits at both addresses.</li>
          <li>Arrange electricity, water and internet at the new address.</li>
          <li>Declutter, donate and label boxes by room.</li>
          <li>Photograph valuables and note existing damage.</li>
          <li>Keep essentials, documents and chargers in a personal bag.</li>
          <li>Empty and defrost fridges and freezers a day before.</li>
          <li>Send photos of large items to your mover.</li>
          <li>Confirm parking and the route for the truck.</li>
          <li>Walk through every room with the crew leader on the day.</li>
        </ol>
      </ArticleSection>

      <ArticleSection id="uaq-why" tone="neutral" title="Why Choose Al Hatem Movers in Umm Al Quwain">
        <h3>One Plan From Door to Door</h3>
        <p>Packing, transport and unloading are handled by one team.</p>
        <h3>Own Trucks and Own Crew</h3>
        <p>Every move is carried out by our permanent crew in our own 3-ton trucks, with no subcontracting.</p>
        <h3>Clear, Written Pricing</h3>
        <p>An itemised estimate before you commit.</p>
        <h3>Villa and Inter-Emirate Experience</h3>
        <p>Crews and trucks matched to larger homes and longer routes.</p>
        <h3>Quality Materials</h3>
        <p>Cartons, blankets, wrap and covers selected for each item.</p>
        <h3>Licence and Insurance</h3>
        <p>
          Trade licence details available on request. Insurance: Al Hatem Movers is licensed and
          insured, and insurance options are discussed during your quotation.
        </p>
      </ArticleSection>

      <ReviewsSection id="uaq-reviews-title" title="What Umm Al Quwain Customers Say" />
    </LocationLayout>
  );
}
