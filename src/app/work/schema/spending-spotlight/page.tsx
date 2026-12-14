import type { Metadata } from "next";
import BeforeAfter from "@/components/BeforeAfter";
import { Body, CardGrid, CaseStudyHeader, CaseStudyPage, Figure, Section, Spacer, Statement, faint } from "@/components/CaseStudy";
import FloatIn from "@/components/FloatIn";

export const metadata: Metadata = {
  title: "Spending Spotlight — Schema — Phu Nguyen",
};

// Draft copy verified against 1:1 notes and client meeting notes (Dec 12, 2025 – Mar 20, 2026),
// summarized in the schema-portfolio source pack. Phu was the designer; a senior teammate reviewed.
// The working web prototype (Apr 2026) was built by a teammate after this design phase.
// Handoff card and stat images are cropped from the Spending Spotlight Design System file (engineering
// handoff); cards with layout bugs in that file are left out. Do not edit that Figma file.
// Images exported from the Spending Spotlight Figma file. Screens with political copy, real-company
// ratings, or news photos are left out on purpose (see the held exports outside public/).

const meta = [
  { label: "Role", value: "Product Designer" },
  { label: "Client", value: "Spending Spotlight" },
  { label: "Timeframe", value: "Dec 2025 - Mar 2026" },
  { label: "Tools", value: "Figma" },
];

const onboarding = [
  { tag: "Length", name: "Three Steps or Four", body: "Fewer steps get people in faster. More steps let each question breathe. I laid out both so the client could see what each one asked of a new member." },
  { tag: "Location", name: "Its Own Step, or Not", body: "I explored giving location a dedicated step against folding it into another one." },
  { tag: "Input", name: "Map or Text Fields", body: "I designed both an interactive map and plain text fields, so the client could compare them." },
  { tag: "Escape hatch", name: "A Way to Skip", body: "A skip option so people who want to look around first aren’t forced through every question." },
];

const structure = [
  { tag: "Navigation", name: "Sitemap and IA Recommendations", body: "A sitemap of the product with recommendations for how its sections should be organized and named." },
  { tag: "Content", name: "Two-Level Categories", body: "A category hierarchy two levels deep, so people can browse broadly and still get specific." },
  { tag: "Home", name: "The Logged-In Homepage", body: "The homepage a returning, logged-in member sees first." },
  { tag: "Account", name: "Support and Avoid", body: "A My Account dashboard where members manage the businesses they want to support and the ones they want to avoid." },
];

const cards = [
  { tag: "Taxonomy", name: "Named Card Types", body: "One list of card types, so the same kind of content always looks and behaves the same way." },
  { tag: "Variants", name: "Boolean Toggles", body: "Optional parts switch on and off with boolean toggles, instead of a new variant for every combination." },
  { tag: "Rhythm", name: "Fixed Padding and Line Caps", body: "16px padding everywhere and two-line caps on text, so a grid of cards stays even no matter what’s inside." },
];

// The sitemap, rebuilt as HTML from Phu's Figma export so the labels stay sharp and readable at any width.
// Labels copied exactly from the export.
type Page = { name: string; child?: string };
const sitemap: { root: string; pages: Page[] }[] = [
  { root: "Home", pages: [{ name: "Create Account" }, { name: "The Spot" }, { name: "Methodology" }, { name: "Explore" }] },
  { root: "Explore", pages: [{ name: "Most Support", child: "Showcase" }, { name: "Most Avoided", child: "Showcase" }, { name: "Categories", child: "specific category" }] },
  { root: "Methodology", pages: [{ name: "Donate" }, { name: "Newsletter" }, { name: "Account Creation" }] },
  { root: "The Spot", pages: [{ name: "Company" }, { name: "Corporations" }, { name: "Issues" }, { name: "News" }] },
  { root: "Dashboard", pages: [{ name: "News" }, { name: "News" }, { name: "News" }] },
];

const navy = "#2E3A80";
const box: React.CSSProperties = { backgroundColor: navy, color: "#FFFFFF", fontSize: "0.8125rem", lineHeight: 1.2, padding: "10px 14px", textAlign: "center", whiteSpace: "nowrap" };
const arrow = <span aria-hidden style={{ display: "block", textAlign: "center", fontSize: "0.875rem", lineHeight: 1, margin: "6px 0", color: "#38383B" }}>↓</span>;

function Sitemap() {
  return (
    <FloatIn>
      <figure style={{ margin: 0 }}>
        <div style={{ backgroundColor: "#E4E5E8", padding: "clamp(20px, 4vw, 40px)" }}>
          <ul className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2" style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {sitemap.map((s) => (
              <li key={s.root}>
                <div className="flex justify-center">
                  <span style={{ ...box, fontWeight: 600 }}>{s.root}</span>
                </div>
                {arrow}
                <ul className="flex flex-wrap justify-center gap-2" style={{ listStyle: "none", margin: 0, padding: 0 }}>
                  {s.pages.map((pg, i) => (
                    <li key={i} className="flex flex-col items-center">
                      <span style={box}>{pg.name}</span>
                      {pg.child && (
                        <>
                          {arrow}
                          <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
                            <li style={box}>{pg.child}</li>
                          </ul>
                        </>
                      )}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
        <figcaption style={{ fontSize: "0.8125rem", color: faint, marginTop: "12px" }}>
          The sitemap, from Home through Explore, Methodology, The Spot, and the member dashboard.
        </figcaption>
      </figure>
    </FloatIn>
  );
}

export default function SpendingSpotlightPage() {
  return (
    <CaseStudyPage>
      <CaseStudyHeader
        title="Spending Spotlight"
        summary="Designing an early-stage website that helps people spend in line with their values, from first sign-up to the system its builders would pick up."
        meta={meta}
      />

      <Section title="The Product">
        <Body>
          Spending Spotlight helps people see where their money goes and spend it with businesses that match their
          values. When it came to Schema it was early: a clear idea, but no settled structure, look, or onboarding.
        </Body>
        <Body last>
          I was the designer from December 2025 through March 2026, with a senior teammate reviewing my work. I
          presented my work directly to the client, and my job was to turn an open brief into decisions they could
          react to and build on.
        </Body>
      </Section>

      <Section title="Choosing a Color Direction" layout="stack">
        <Body last>
          I explored three palettes and recommended the third. It kept the brand color separate from the call-to-action
          color, used indigo as the primary, gave ratings a clear red, yellow, and green, and kept text and backgrounds
          neutral so the data could carry the color. The client’s feedback was to use less orange.
        </Body>
        <Spacer />
        <div className="flex flex-col gap-6">
          <Figure src="/schema/spotlight/palette-1.png" alt="Palette 1: a transparency blue primary with neutrals, rating colors, and accents" width={2400} height={554} caption="Palette 1, built on a transparency blue." from="left" />
          <Figure src="/schema/spotlight/palette-2.png" alt="Palette 2: a civic trust green primary with neutrals, rating colors, and accents" width={2400} height={542} caption="Palette 2, built on a civic trust green." from="right" />
          <Figure src="/schema/spotlight/palette-3.png" alt="Palette 3: an indigo primary with copper accents, neutrals, red, yellow, and green ratings, and chart colors" width={2400} height={552} caption="Palette 3, the one I recommended: indigo primary, a separate accent for calls to action, and rating and chart colors." from="left" />
        </div>
      </Section>

      <Section title="Onboarding, Weighed in the Open" layout="stack">
        <Body last>
          Onboarding was the first thing a new member would see, so I didn’t want to hand over a single answer. I
          presented the account creation flow to the client and laid out the choices inside it side by side, each with
          what it gained and what it cost.
        </Body>
        <Spacer />
        <CardGrid items={onboarding} />
        <Spacer />
        <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2">
          <Figure src="/schema/spotlight/location-map-and-fields.png" frame alt="Location step with an interactive map of U.S. regions above state, city, and zip code fields" width={945} height={1400} caption="The location step with an interactive map of regions, plus text fields." from="left" />
          <Figure src="/schema/spotlight/location-fields.png" frame alt="Location step with only state, city, and zip code fields and a skip button" width={1000} height={1114} caption="The same step with text fields only. Both versions include a way to skip." from="right" delay={0.06} />
        </div>
      </Section>

      <Section title="Structure Before Screens" layout="stack">
        <Body last>
          Before polishing screens I mapped the product: a sitemap, a category model, and the two screens people would
          return to most. I also recommended real pages with their own URLs instead of modals for key steps, so the
          team could measure where people converted and where they dropped off.
        </Body>
        <Spacer />
        <CardGrid items={structure} />
        <Spacer />
        <div className="flex flex-col gap-10">
          <Sitemap />
          <Figure src="/schema/spotlight/dashboard.png" frame alt="Member dashboard with spending impact, monthly, total, and community impact, and spending categories showing what the member supports and avoids" width={1440} height={1656} caption="The member dashboard: spending impact up top, then each category with what the member supports and avoids." from="right" />
        </div>
      </Section>

      <Statement>Every option came with its trade-off, so the client was choosing, not guessing.</Statement>

      <Section title="A Card System That Scales" layout="stack">
        <Body last>
          Much of the product is built from cards. I standardized them into one system so new
          screens wouldn’t need new card designs.
        </Body>
        <Spacer />
        <CardGrid items={cards} />
        <Spacer />
        <Body last>
          For handoff, I built a foundational UI set for engineering: color tokens, a type scale, and the product’s
          components.
        </Body>
        <Spacer />
        <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2">
          <Figure src="/schema/spotlight/handoff-card-red.png" frame alt="Company card with a red rating header, a placeholder logo, sub-brand tags, average monthly spend, and Add to Avoid List and Add to Support List buttons" width={360} height={373} caption="A company card with a red rating." from="left" />
          <Figure src="/schema/spotlight/handoff-card-yellow.png" frame alt="The same company card with a yellow rating header" width={360} height={373} caption="The same card with a yellow rating. Only the rating changes." from="right" delay={0.06} />
        </div>
        <Spacer />
        <Figure src="/schema/spotlight/handoff-stat-cards.png" frame alt="Four stat cards: 62% spending impact, $124 a month monthly impact, $1,488 total impact, and $2.4M community impact" width={708} height={153} caption="Stat cards for the member dashboard, from the same handoff set." />
      </Section>

      <Section title="Changing the Foundation">
        <Body>
          I started on Material 3. Partway through, I recommended moving the foundation to USWDS, the U.S. Web Design
          System. The product needed to work well on the web, and USWDS came with stronger developer references, which
          mattered for whoever would build it next.
        </Body>
        <Body last>
          Switching foundations mid-project is a hard thing to tell a client, so I planned how to explain it before
          bringing it to them: what changed, why it served the product, and what it meant for the work already done.
        </Body>
      </Section>

      <Section title="Presenting the Direction" layout="stack">
        <Body>
          The final presentation went through major revisions before it was ready. The key win was the reasoning: I walked
          the client through the design direction and why each decision was made.
        </Body>
        <Body last>
          The design phase met its goals and gave the client plenty to work with. A teammate later built a working web
          prototype from it.
        </Body>
        <Spacer />
        <BeforeAfter
          ratio="1450 / 1389"
          surface="#F5F1E8"
          before={{
            label: "Before",
            src: "/schema/spotlight/home-before.jpg",
            width: 1450,
            height: 1389,
            alt: "The Spending Spotlight homepage in early 2025: a large thin headline, a flashlight illustration beside three bold orange statements and a paragraph of linked text, and issue cards below",
            caption: "Before: the site in early 2025. One long message, links inside the paragraph, and no clear first step.",
          }}
          after={{
            label: "After",
            src: "/schema/spotlight/home-after.jpg",
            width: 1440,
            height: 1379,
            alt: "The redesigned Spending Spotlight homepage: a short headline and subhead, two clear buttons to explore companies or see how ratings work, and rated company cards below",
            caption: "After: the homepage I designed. A short pitch, two clear next steps, and rated companies right under the fold.",
          }}
        />
      </Section>

      <Section title="What I Took Away" last>
        <CardGrid
          items={[
            { name: "Show the Trade-Off, Not Just the Option", body: "Clients decide faster and more confidently when each option comes with what it costs." },
            { name: "Design for Measurement Early", body: "Choosing pages over modals was a small call that decided whether the team could learn from real use." },
            { name: "Change Course Out Loud", body: "Switching foundations was the right call, and explaining it well mattered as much as making it." },
          ]}
        />
      </Section>
    </CaseStudyPage>
  );
}
