import Link from "next/link";
import { Shell } from "@/components/Shell";
import { JsonLd } from "@/components/JsonLd";
import { Button } from "@/components/Button";
import { PageHeader } from "@/components/PageHeader";
import { Section, SectionHeading } from "@/components/Section";
import { SiteImage } from "@/components/SiteImage";
import { Callout, CardGrid, FeatureCard, ImageCard } from "@/components/Cards";
import {
  CardsSection,
  CostFactors,
  FaqSection,
  ProcessSection,
  ReviewsSection,
  SubHead,
  Tip,
  TipsSection,
  TrustBar,
} from "@/components/Blocks";
import { OpenCallBox } from "@/components/CallBox";
import { StripStep } from "@/components/ProcessSteps";
import { ArticleSection } from "@/components/Article";
import { FinalCta } from "@/components/FinalCta";
import { BUSINESS } from "@/lib/constants";
import { buildMetadata } from "@/lib/metadata";
import { pageSchema } from "@/lib/schema";

const PATH = "/affordable-movers-in-dubai/";
const TITLE = "Affordable Movers in Dubai | Cheap Movers and Packers";
const DESCRIPTION =
  "Looking for affordable movers in Dubai? Get cheap movers and packers with careful packing, written quotes and no hidden charges. Free quote.";
const IMG = "/images/affordable-movers-in-dubai";
const IMAGE = `${IMG}/affordable-movers-dubai-crew-and-truck.webp`;
const IMAGE_ALT = "Affordable movers in Dubai loading wrapped furniture into a moving truck";

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  image: IMAGE,
  imageAlt: IMAGE_ALT,
});

const faqs = [
  [
    "What is the cheapest way to move in Dubai?",
    "Choose transport only, pack non-fragile items yourself, declutter before the move and book a mid-week, mid-month date. Send photos so the quote is accurate and the price does not change on the day.",
  ],
  [
    "How much do cheap movers in Dubai charge?",
    "A transport-only apartment move typically costs AED 700–1,200 for a studio, AED 1,000–1,800 for a 1-bedroom, AED 1,800–3,000 for a 2-bedroom and AED 2,800–4,500 for a 3-bedroom. A single item typically costs AED 150–250. The final price is confirmed in a written quote after a free survey.",
  ],
  [
    "Are cheap movers and packers in Dubai safe to use?",
    "They can be, if the company is licensed and insured, uses its own trained crew, provides packing materials and gives a written, itemised quote. Al Hatem Movers is licensed and insured and uses its own trucks and permanent crew.",
  ],
  [
    "Do you charge extra for packing materials?",
    "Packing materials are listed in your quote. Blanket wrapping for furniture is included in every package, and cartons, bubble wrap and covers are included when you choose packing.",
  ],
  [
    "Can I get a cheaper price for a mid-week move?",
    "Mid-week, mid-month dates usually have the most availability and are the easiest to fit into the schedule, which helps keep your quote low. Weekends and month-end are the busiest days.",
  ],
  [
    "Do you offer same-day moves at affordable rates?",
    "Yes. Same-day moves are available, subject to crew and truck availability, and are quoted with the same transparent pricing.",
  ],
  [
    "Are my belongings insured during an affordable move?",
    "Al Hatem Movers is licensed and insured, and insurance options are discussed during your quotation. Ask us for the terms that apply to your move and we will confirm them in writing.",
  ],
  [
    "Do you move between Dubai and other emirates?",
    "Yes. We move between Dubai and Sharjah, Ajman, Abu Dhabi, Al Ain, Umm Al Quwain, Ras Al Khaimah and Fujairah, priced as one flat figure for the whole route.",
  ],
  [
    "How do I get a free quote?",
    "Call or WhatsApp +971 56 626 4074 with your addresses, moving date and a few photos. We reply with a written, itemised quote.",
  ],
] as const;

const schema = pageSchema({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
  image: IMAGE,
  imageAlt: IMAGE_ALT,
  crumbs: [
    ["Services", "/services/"],
    ["Affordable Movers in Dubai", PATH],
  ],
  service: {
    name: "Affordable Movers in Dubai",
    serviceType: "Affordable moving and packing",
    description:
      "Affordable movers in Dubai offering cheap moving and packing for apartments, villas, offices and single items, with written quotes and no hidden charges.",
    areaServed: { "@type": "City", name: "Dubai" },
  },
  faqs,
});

const quote = BUSINESS.whatsappQuoteHref;

export default function AffordableMoversPage() {
  return (
    <Shell>
      <JsonLd data={schema} />

      <PageHeader
        breadcrumb={[["Home", "/"], ["Services", "/services/"], ["Affordable Movers in Dubai"]]}
        title="Affordable Movers in Dubai – Cheap Movers and Packers You Can Trust"
        image={<SiteImage src={IMAGE} alt={IMAGE_ALT} ratio="3:2" priority />}
        actions={
          <>
            <Button href={quote} size="lg">
              Get a Free Moving Quote
            </Button>
            <Button href={BUSINESS.phoneHref} variant="secondary" size="lg">
              Call Now
            </Button>
          </>
        }
      >
        <p>
          Moving in Dubai already comes with a long list of costs: a new tenancy, a building
          deposit, Ejari, DEWA connection and sometimes school fees. The moving bill should not be
          the cost that keeps growing on the day. As affordable movers in Dubai, we keep prices low
          by planning every job properly, using our own trucks and our own permanent crew, and
          writing every charge down before we start.
        </p>
        <p>
          <Link href="/">Al Hatem Furniture Moving Company</Link> helps tenants, families and small
          businesses move across Dubai on a realistic budget. Whether you are moving a studio in
          JVC, a one-bedroom in Al Barsha or a family villa in Mirdif, you get a written, itemised
          quote, a crew sized to the job and a truck that fits your inventory.
        </p>
        <p>
          There are no middlemen, no labourers picked up on the way and no surprise charges when the
          last box comes off the truck. That is what makes a cheap move a good move.
        </p>
      </PageHeader>

      <TrustBar
        id="aff-trust-title"
        title="Affordable Movers in Dubai You Can Trust"
        action={<Button href={quote}>Get a Free Quote</Button>}
      >
        <li>12+ Years of Moving Experience (Since 2014)</li>
        <li>12,000+ Successful Relocations</li>
        <li>Own Trucks and Own Permanent Crew – No Subcontracting</li>
        <li>Written, Itemised Quotes With No Hidden Charges</li>
        <li>Licensed & Insured Moving Company</li>
        <li>Same-Day Moving Available</li>
      </TrustBar>

      <ArticleSection
        id="aff-risks-title"
        tone="neutral"
        title="Cheap Movers in Dubai Without the Usual Risks"
      >
        <p>
          Search for cheap movers in Dubai and you will find hundreds of offers, from
          pickup-and-labour listings to companies advertising moves “from AED 299”. Some of those
          prices are real. Many are only the starting point, and the final bill depends on what was
          left out of the first message.
        </p>
        <p>
          The problems with the cheapest offers are usually the same. The truck arrives with no
          blankets or wrap. Furniture is carried unprotected through the lobby. Beds and wardrobes
          are dismantled without labelling, and screws go missing. The building refuses entry
          because the company has no trade licence or insurance documents. Or the price changes once
          the crew sees the stairs, the walking distance or the extra boxes.
        </p>
        <p>
          Our approach is simple. We look at what you are moving before we quote, we write down
          exactly what is included, and the same crew that quoted the job turns up to do it. A low
          price only helps you if it is the price you actually pay, and if your furniture arrives in
          the same condition it left.
        </p>
      </ArticleSection>

      <Section labelledBy="aff-low-title">
        <div className="mb-12 grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <h2 id="aff-low-title">How We Keep Our Moving Prices Low</h2>
            <p className="mt-5">
              Affordable moving is not about cutting corners. It is about removing the costs that do
              not protect your belongings. These are the main reasons our quotes stay competitive.
            </p>
          </div>
          <SiteImage
            src={`${IMG}/written-moving-quote-no-hidden-charges.webp`}
            alt="Written, itemised moving quote reviewed with a customer before a Dubai move"
            ratio="3:2"
          />
        </div>
        <CardGrid cols={3}>
          <FeatureCard title="We Use Our Own Trucks">
            <p>
              We do not rent trucks for each job or pass you to another company. Our own 3-ton
              moving trucks are matched to your inventory, so you are not paying for a larger
              vehicle than you need.
            </p>
          </FeatureCard>
          <FeatureCard title="Our Own Permanent Crew, Not Hired Labour">
            <p>
              Every move is handled by our own trained, permanent crew. There is no agent margin and
              no subcontractor in the middle, and the team that packs your home knows how to load,
              drive and unload it safely.
            </p>
          </FeatureCard>
          <FeatureCard title="A Free Survey So You Pay for the Right Truck and Crew">
            <p>
              A short video call, a site visit or a set of photos tells us how many movers and how
              many hours the job really needs. An accurate plan is the fastest way to avoid wasted
              crew time on the day.
            </p>
          </FeatureCard>
          <FeatureCard title="Packing Only What Needs Packing">
            <p>
              You choose the packing level. Many customers pack clothes, books and kitchen items
              themselves and ask us to handle furniture, electronics and fragile pieces, which keeps
              the bill down without risking breakages.
            </p>
          </FeatureCard>
          <FeatureCard title="Efficient Routes and Scheduling">
            <p>
              We plan the route, the loading point and the time window in advance. Booking the
              service lift, the loading bay and the community permit early means the crew works
              instead of waiting.
            </p>
          </FeatureCard>
          <FeatureCard title="Storage in Our Own Warehouse">
            <p>
              If your new home is not ready, we can collect, wrap and store your furniture in the
              warehouse we operate, then deliver it when you are. One company for moving and{" "}
              <Link href="/storage-solutions-in-dubai/">storage</Link> is usually cheaper than two.
            </p>
          </FeatureCard>
        </CardGrid>
        <div className="mt-10 text-center">
          <Button href={quote} size="lg">
            Request Your Affordable Moving Quote
          </Button>
        </div>
      </Section>

      <CardsSection
        id="aff-services-title"
        tone="neutral"
        cols={4}
        title="Affordable Moving Services We Provide in Dubai"
        intro={
          <p>
            Whatever you are moving, the service is the same: a clear price, proper protection and a
            crew that finishes the job. As a cheap moving company Dubai residents rely on, we cover
            every common type of move.
          </p>
        }
      >
        <FeatureCard title="Cheap Apartment Moving">
          <p>
            Studios, one-bedroom and family apartments in towers and low-rise buildings, including
            lift booking and corridor protection. See our{" "}
            <Link href="/apartment-movers-in-dubai/">apartment movers in Dubai</Link>.
          </p>
        </FeatureCard>
        <FeatureCard title="Budget Villa Moving">
          <p>
            Room-by-room planning for villas and townhouses, with a crew size that matches the
            number of rooms and outdoor items. See our{" "}
            <Link href="/villa-movers-in-dubai/">villa movers in Dubai</Link>.
          </p>
        </FeatureCard>
        <FeatureCard title="Low-Cost Office Moving">
          <p>
            Desks, chairs, filing cabinets and IT equipment for small offices and shops, moved after
            hours if needed so your business keeps running. See our{" "}
            <Link href="/office-movers-in-dubai/">office movers in Dubai</Link>.
          </p>
        </FeatureCard>
        <FeatureCard title="Single Item and Small Furniture Moves">
          <p>
            A sofa, a bed, a fridge or a washing machine. Single item moves are quoted by size,
            floor level and distance. See our{" "}
            <Link href="/furniture-movers-in-dubai/">furniture movers in Dubai</Link>.
          </p>
        </FeatureCard>
        <FeatureCard title="Packing and Unpacking on a Budget">
          <p>
            Full packing, fragile-only packing or packing materials delivered for you to use. More on
            our{" "}
            <Link href="/packing-and-unpacking-services-in-dubai/">
              packing and unpacking services
            </Link>
            .
          </p>
        </FeatureCard>
        <FeatureCard title="Affordable Storage">
          <p>
            Short and long term storage when move-out and move-in dates do not match, with
            collection and delivery included in one quote.
          </p>
        </FeatureCard>
        <FeatureCard title="Moves Between Emirates">
          <p>
            Dubai to Sharjah, Ajman, Abu Dhabi, Umm Al Quwain and the other emirates, priced as one
            flat figure for the whole route. See all{" "}
            <Link href="/areas-we-serve/">areas we serve</Link>.
          </p>
        </FeatureCard>
        <FeatureCard title="Same-Day and Last-Minute Moves">
          <p>
            Tenancy deadlines and handovers do not always give notice. Same-day moves are available,
            subject to crew and truck availability, at the same transparent rates.
          </p>
        </FeatureCard>
      </CardsSection>

      <Section labelledBy="aff-packages-title">
        <SectionHeading
          id="aff-packages-title"
          eyebrow="Packages"
          title="Affordable Moving Packages: Choose the Level of Service You Need"
          intro={
            <p>
              Most people do not need every service. Choosing the right package is the easiest way to
              get cheap movers and packers in Dubai without paying for work you can do yourself.
            </p>
          }
        />
        <CardGrid cols={3} className="mb-8">
          <FeatureCard title="Transport-Only Package">
            <p>
              Our crew loads, transports and unloads your belongings. You pack your own boxes before
              we arrive, and large furniture is wrapped in moving blankets for the journey.
            </p>
          </FeatureCard>
          <FeatureCard title="Standard Package">
            <p>
              Transport plus furniture protection, dismantling and reassembly of beds, wardrobes and
              tables, and packing of fragile items such as glassware, mirrors and TVs. You pack the
              rest.
            </p>
          </FeatureCard>
          <FeatureCard title="Full Packing Package">
            <p>
              We pack the whole home with cartons, bubble wrap, paper and furniture covers, then
              load, transport, unload, reassemble furniture and place boxes in the right rooms.
            </p>
          </FeatureCard>
        </CardGrid>
        <div className="table-wrap">
          <table>
            <caption>Affordable moving packages compared</caption>
            <thead>
              <tr>
                <th scope="col">Package</th>
                <th scope="col">What is included</th>
                <th scope="col">Best for</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Transport only</th>
                <td>Loading, blanket wrapping, transport, unloading</td>
                <td>Students, single items, customers who pack themselves</td>
              </tr>
              <tr>
                <th scope="row">Standard</th>
                <td>Transport + dismantling, reassembly and fragile packing</td>
                <td>Most apartment moves</td>
              </tr>
              <tr>
                <th scope="row">Full packing</th>
                <td>Everything packed, moved, reassembled and placed</td>
                <td>Families, villas, busy professionals</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>

      <Section tone="neutral" labelledBy="aff-cost-title">
        <SectionHeading
          id="aff-cost-title"
          title="How Much Do Cheap Movers and Packers in Dubai Cost?"
          intro={
            <>
              <p>
                The most common question we get is simple: how much will my move cost? The honest
                answer depends on how much you are moving, the packing level, floor and lift access,
                and the distance between the two addresses.
              </p>
              <p>
                An apartment move in Dubai, transport only, typically costs AED 700–1,200 for a
                studio, AED 1,000–1,800 for a 1-bedroom, AED 1,800–3,000 for a 2-bedroom, and AED
                2,800–4,500 for a 3-bedroom. With full packing, a studio is typically AED
                1,000–1,600, a 1-bedroom AED 1,500–2,400, a 2-bedroom AED 2,500–3,800, and a
                3-bedroom AED 3,800–5,500. A single item typically costs AED 150–250, a 3-bedroom
                villa AED 3,500–6,000, and a small office AED 1,000–2,500. Very basic “starting
                from” offers in the market go as low as AED 299–499, but those are floors for
                minimal service, not a typical full move. Your final price is confirmed in writing
                after a free survey.
              </p>
            </>
          }
        />
        <div className="table-wrap mb-8">
          <table>
            <caption>Typical Dubai moving prices by move type</caption>
            <thead>
              <tr>
                <th scope="col">Move type</th>
                <th scope="col">Transport only</th>
                <th scope="col">With full packing</th>
                <th scope="col">Typical crew and time</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Single item</th>
                <td>AED 150–250</td>
                <td>–</td>
                <td>2 movers</td>
              </tr>
              <tr>
                <th scope="row">Studio</th>
                <td>AED 700–1,200</td>
                <td>AED 1,000–1,600</td>
                <td>2 movers, 3–4 hours</td>
              </tr>
              <tr>
                <th scope="row">1 bedroom</th>
                <td>AED 1,000–1,800</td>
                <td>AED 1,500–2,400</td>
                <td>2–3 movers, 4–6 hours</td>
              </tr>
              <tr>
                <th scope="row">2 bedroom</th>
                <td>AED 1,800–3,000</td>
                <td>AED 2,500–3,800</td>
                <td>3–4 movers, 5–8 hours</td>
              </tr>
              <tr>
                <th scope="row">3 bedroom</th>
                <td>AED 2,800–4,500</td>
                <td>AED 3,800–5,500</td>
                <td>4–5 movers, 6–9 hours</td>
              </tr>
              <tr>
                <th scope="row">3 bedroom villa</th>
                <td>AED 3,500–6,000 before packing</td>
                <td>Quoted after survey</td>
                <td>Set after survey</td>
              </tr>
            </tbody>
          </table>
        </div>
        <CardGrid cols={3}>
          <FeatureCard title="Single Items and Small Moves">
            <p>
              One sofa, one bed or a few boxes is the cheapest type of move. The price depends on the
              item size, whether it fits the lift, and the distance. Small moves are often possible
              on the same day.
            </p>
          </FeatureCard>
          <FeatureCard title="Studio and 1 Bedroom Apartments">
            <p>
              The most popular move in Dubai. Choosing transport only and packing your own boxes is
              usually the lowest-cost option, while fragile-only packing protects the items that
              break most often.
            </p>
          </FeatureCard>
          <FeatureCard title="2 and 3 Bedroom Apartments">
            <p>
              Family apartments need more crew, more truck space and more time on site. Dismantling
              large wardrobes and beds to fit the service lift is often the biggest variable, so
              photos of those items help us quote accurately.
            </p>
          </FeatureCard>
          <FeatureCard title="Villas and Townhouses">
            <p>
              Villa moves are priced by the number of rooms, outdoor items and the walking distance
              from the door to the truck. Moving garden furniture, gym equipment and storage-room
              items early can bring the price down.
            </p>
          </FeatureCard>
          <FeatureCard title="Small Offices">
            <p>
              Small office moves are priced by the number of workstations, the IT equipment and
              whether the move must happen after hours. Moving over a weekend usually avoids lost
              working time.
            </p>
          </FeatureCard>
          <FeatureCard title="What Is Not Included in a Moving Quote?">
            <p>
              Some costs are set by your building, not by the mover. A refundable building deposit,
              typically AED 1,000–2,000 in market listings, is paid directly to the building. Move-in
              and move-out permits, NOCs and parking permits are arranged with building or community
              management. We help you plan these, and we work with community permit processes for
              developers such as Nakheel, Emaar and DAMAC.
            </p>
          </FeatureCard>
        </CardGrid>
        <CostFactors
          title="Factors That Affect Your Moving Price"
          items={
            <>
              <li>Home size and number of items</li>
              <li>Packing level</li>
              <li>Floor level and service lift access</li>
              <li>Distance between the two addresses</li>
              <li>Furniture dismantling and reassembly</li>
              <li>Fragile, heavy or specialty items</li>
              <li>Moving date and time</li>
              <li>Storage requirements</li>
              <li>Same-day or urgent requests</li>
            </>
          }
        />
        <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-16">
          <OpenCallBox tone="light" prompt="Request a Free Moving Estimate" />
          <SiteImage
            src="/images/global/moving-cost-factors-dubai.webp"
            alt="Factors that affect moving costs in Dubai: home size, floor, distance and packing"
            ratio="3:2"
          />
        </div>
        <div className="mt-10">
          <Callout>
            <p>
              <strong>Important Note:</strong> Final costs depend on the specific requirements of the
              move and any site assessment conducted before moving day.
            </p>
          </Callout>
        </div>
      </Section>

      <TipsSection
        id="aff-tips-title"
        title="10 Ways to Make Your Dubai Move Cheaper"
        intro={
          <p>
            Small decisions before moving day make a real difference to the final bill. These are the
            tips we give every customer who asks for the cheapest way to move.
          </p>
        }
      >
        <ol className="step-list">
          <li>
            <strong>Declutter first.</strong> Sell, donate or throw away what you do not need. Fewer
            items means a smaller truck and fewer hours.
          </li>
          <li>
            <strong>Move mid-week and mid-month.</strong> Weekends and month-end are the busiest
            days. A Tuesday or Wednesday in the middle of the month usually has the best
            availability.
          </li>
          <li>
            <strong>Avoid the summer peak if you can.</strong> May to September is the busiest period
            for lease changes and school moves.
          </li>
          <li>
            <strong>Pack the easy things yourself.</strong> Clothes, books, linen and toys are simple
            to pack. Leave glass, electronics and furniture to the crew.
          </li>
          <li>
            <strong>Choose transport only or fragile-only packing.</strong> Pay for packing where it
            protects something, not where it does not.
          </li>
          <li>
            <strong>Send clear photos.</strong> Photos of every room and large item give you an
            accurate quote and avoid changes on the day.
          </li>
          <li>
            <strong>Book the lift and loading bay early.</strong> Waiting time costs money. Confirm
            the service lift, the loading bay and the move permit at both buildings.
          </li>
          <li>
            <strong>Empty drawers and wardrobes.</strong> Light furniture is faster to carry and less
            likely to be damaged.
          </li>
          <li>
            <strong>Be flexible with the time slot.</strong> A morning or afternoon window chosen by
            us can be easier to fit into the schedule.
          </li>
          <li>
            <strong>Use one company for moving and storage.</strong> Collection, storage and delivery
            quoted together is cheaper than booking each part separately.
          </li>
        </ol>
      </TipsSection>

      <TipsSection
        id="aff-check-title"
        tone="neutral"
        title="Cheap vs Too Cheap: What to Check Before You Book a Cheap Moving Company in Dubai"
        intro={
          <p>
            A low quote is only good value if it covers the whole job. Ask these questions before you
            book any mover, including us.
          </p>
        }
      >
        <Tip title="Is the quote written and itemised?">
          <p>
            A price given on the phone is easy to change. Ask for a written quote that lists crew
            size, truck, packing, dismantling, materials and any extras.
          </p>
        </Tip>
        <Tip title="Is the company licensed and insured?">
          <p>
            Many buildings ask for the mover’s trade licence and insurance before they issue a move
            permit. Al Hatem Movers is licensed and insured, and trade licence details are available
            on request.
          </p>
        </Tip>
        <Tip title="Who will actually do the move?">
          <p>
            Some companies take the booking and pass the job to whoever is free. Ask whether the crew
            are the company’s own staff and whether the same team will unload.
          </p>
        </Tip>
        <Tip title="Are packing materials included?">
          <p>
            Blankets, stretch film, cartons and bubble wrap should be listed in the quote. If they
            are “extra”, ask how much before the day.
          </p>
        </Tip>
        <Tip title="What happens if something is damaged?">
          <p>
            Ask how damage is reported and handled. A clear answer before the move is worth more than
            a cheap price after it.
          </p>
        </Tip>
        <Tip title="Is there a charge for floors, stairs or waiting time?">
          <p>
            Floors, lift access and walking distance should be assessed upfront. In our quotes they
            are included, so the price does not change because of the building.
          </p>
        </Tip>
      </TipsSection>

      <CardsSection
        id="aff-why-title"
        title="Why Dubai Residents Choose Al Hatem Movers"
        intro={
          <p>
            Customers looking for cheap movers in Dubai usually want two things at once: a fair price
            and a move that goes right the first time. We have built our service around both for more
            than 12 years.
          </p>
        }
      >
        <ImageCard
          image="/images/global/al-hatem-movers-crew-uniform.webp"
          alt="Trained movers in uniform preparing for a residential move in Dubai"
          title="Lower Cost Without Lower Standards"
        >
          <p>
            Our prices stay competitive because we run our own trucks and crew, not because we skip
            protection or packing materials.
          </p>
        </ImageCard>
        <ImageCard
          image="/images/global/moving-truck-safe-transport-dubai.webp"
          alt="Moving truck transporting secured furniture safely across Dubai"
          title="Clean, Well-Maintained Trucks"
        >
          <p>
            Our 3-ton moving trucks are maintained regularly and equipped with blankets, straps and
            trolleys for safe transport.
          </p>
        </ImageCard>
        <ImageCard
          image="/images/global/packing-household-items-dubai.webp"
          alt="Packers wrapping household items into cartons during a Dubai move"
          title="Proper Packing Materials"
        >
          <p>
            Double-wall cartons, bubble wrap, stretch film and furniture covers are used on every
            move where packing is included.
          </p>
        </ImageCard>
        <ImageCard
          image="/images/global/moving-consultation-palm-jumeirah-office.webp"
          alt="Moving consultation with a customer at the Al Hatem office in Palm Jumeirah"
          title="Transparent Pricing"
        >
          <p>You see the full price before work begins. What is in the quote is what you pay.</p>
        </ImageCard>
        <ImageCard
          image="/images/global/customer-support-whatsapp-moving-quote.webp"
          alt="Support team answering a moving enquiry on WhatsApp and phone"
          title="Clear Communication"
        >
          <p>
            You can reach our team by phone or WhatsApp 24 hours a day, before, during and after
            your move.
          </p>
        </ImageCard>
        <ImageCard
          image="/images/global/movers-building-entrance-loading.webp"
          alt="Movers coordinating furniture loading at a residential building entrance"
          title="Building Permit Support"
        >
          <p>
            We help you prepare for lift bookings, loading bays and community move permits, so the
            crew is not held at the gate.
          </p>
        </ImageCard>
      </CardsSection>

      <ReviewsSection
        id="aff-reviews-title"
        tone="neutral"
        title="What Our Customers Say"
        intro={
          <p>
            Price matters, but so does how the move is handled. Many of our customers mention both in
            their Google reviews.
          </p>
        }
        subheads={
          <SubHead title="Google Reviews">
            Our Google reviews come from customers who have moved with us across Dubai and the UAE.
          </SubHead>
        }
      />

      <Section labelledBy="aff-areas-title">
        <SectionHeading
          id="aff-areas-title"
          title="Affordable Movers Across Dubai"
          intro={
            <p>
              Our affordable moving service covers every Dubai community, from high-rise towers to
              villa communities. These are some of the areas where customers book us most often.
            </p>
          }
        />
        <CardGrid cols={3}>
          <ImageCard
            image="/images/areas/movers-dubai-marina.webp"
            alt="Movers handling a high-rise apartment move in Dubai Marina"
            title="Dubai Marina"
            href="/movers-and-packers-in-dubai-marina/"
            linkText="Movers in Dubai Marina"
          >
            <p>High-rise apartment moves with service lift booking and loading bay planning.</p>
          </ImageCard>
          <ImageCard
            image="/images/areas/movers-business-bay.webp"
            alt="Movers loading office and apartment furniture in Business Bay"
            title="Business Bay"
            href="/movers-and-packers-in-business-bay/"
            linkText="Movers in Business Bay"
          >
            <p>Apartment and office moves, including after-hours moves for businesses.</p>
          </ImageCard>
          <ImageCard
            image="/images/areas/movers-jvc.webp"
            alt="Movers moving furniture from a mid-rise building in JVC"
            title="Jumeirah Village Circle (JVC)"
            href="/movers-and-packers-in-jvc/"
            linkText="Movers in JVC"
          >
            <p>
              Budget-friendly apartment and townhouse moves in one of Dubai’s busiest rental
              communities.
            </p>
          </ImageCard>
          <ImageCard
            image="/images/areas/movers-al-barsha.webp"
            alt="Movers transporting household furniture in Al Barsha"
            title="Al Barsha"
            href="/movers-and-packers-in-al-barsha/"
            linkText="Movers in Al Barsha"
          >
            <p>Apartment, villa and office moves with careful packing and planned parking.</p>
          </ImageCard>
          <ImageCard
            image="/images/areas/movers-mirdif.webp"
            alt="Movers handling furniture outside a Mirdif villa"
            title="Mirdif"
            href="/movers-and-packers-in-mirdif/"
            linkText="Movers in Mirdif"
          >
            <p>Villa and townhouse moves for families, planned room by room.</p>
          </ImageCard>
          <ImageCard
            image="/images/areas/movers-dubai-hills-estate.webp"
            alt="Movers handling furniture at a Dubai Hills Estate home"
            title="Dubai Hills Estate"
            href="/movers-and-packers-in-dubai-hills-estate/"
            linkText="Movers in Dubai Hills"
          >
            <p>Villa and apartment moves with community permits arranged in advance.</p>
          </ImageCard>
        </CardGrid>
        <p className="rich mt-10 max-w-4xl">
          <span>
            We also move homes and offices in{" "}
            <Link href="/movers-and-packers-in-downtown-dubai/">Downtown Dubai</Link>,{" "}
            <Link href="/movers-and-packers-in-deira/">Deira</Link>,{" "}
            <Link href="/movers-and-packers-in-al-quoz/">Al Quoz</Link>,{" "}
            <Link href="/movers-and-packers-in-arabian-ranches/">Arabian Ranches</Link> and{" "}
            <Link href="/movers-and-packers-in-jumeirah/">Jumeirah</Link>, and between Dubai and{" "}
            <Link href="/movers-and-packers-in-sharjah/">Sharjah</Link>,{" "}
            <Link href="/movers-and-packers-in-ajman/">Ajman</Link>,{" "}
            <Link href="/movers-and-packers-in-abu-dhabi/">Abu Dhabi</Link> and{" "}
            <Link href="/movers-and-packers-in-umm-al-quwain/">Umm Al Quwain</Link>.
          </span>
        </p>
      </Section>

      <ProcessSection id="aff-process-title" title="Our 5-Step Affordable Moving Process">
        <StripStep number="01" title="Send Your Details">
          Call or WhatsApp your pickup and drop-off addresses, moving date and a few photos of your
          rooms and large items.
        </StripStep>
        <StripStep number="02" title="Free Survey and Written Quote">
          We confirm the inventory by photos, video call or a site visit, then send a written quote
          with the crew, truck and package listed.
        </StripStep>
        <StripStep number="03" title="Packing and Preparation">
          On moving day, the crew protects floors and doorways, wraps furniture and packs according
          to the package you chose.
        </StripStep>
        <StripStep number="04" title="Loading and Transport">
          Items are loaded in order, strapped and blanket-wrapped, and driven to your new address on
          a planned route.
        </StripStep>
        <StripStep number="05" title="Unloading and Setup">
          We unload, reassemble furniture, place boxes in the right rooms and walk through the home
          with you before we leave.
        </StripStep>
      </ProcessSection>

      <ArticleSection id="aff-checklist-title" title="Affordable Moving Checklist for Dubai">
        <ol className="step-list">
          <li>Get at least one written, itemised moving quote.</li>
          <li>Confirm your move date with your landlord and building management.</li>
          <li>Book the service lift and loading bay at both buildings.</li>
          <li>Apply for the move-out and move-in permits or NOCs.</li>
          <li>Declutter and decide what to sell, donate or store.</li>
          <li>Pack non-fragile items yourself if you chose transport only.</li>
          <li>Label every box with the room and contents.</li>
          <li>Keep documents, keys, chargers and medicines in a personal bag.</li>
          <li>Empty and defrost the fridge a day before.</li>
          <li>Arrange DEWA, internet and Ejari for the new address.</li>
        </ol>
      </ArticleSection>

      <FaqSection id="aff-faq-title" items={faqs} />

      <FinalCta
        id="aff-final-title"
        title="Get Your Affordable Moving Quote Today"
        actions={[
          { kind: "call", label: "Call Us Now: +971 56 626 4074" },
          { kind: "whatsapp", label: "WhatsApp Here: +971 56 626 4074" },
          { kind: "email", label: "Email Us" },
          { kind: "contact", label: "Get a Free Moving Quote" },
        ]}
        footnote={BUSINESS.email}
      >
        <p>
          Looking for cheap movers and packers in Dubai who still do the job properly? Send us your
          addresses, moving date and a few photos, and we will reply with a written quote that shows
          exactly what you pay.
        </p>
      </FinalCta>
    </Shell>
  );
}
