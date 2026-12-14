import type { Metadata } from "next";
import Link from "next/link";
import { Body, CaseStudyPage, Section, faint, muted } from "@/components/CaseStudy";
import Reveal from "@/components/Reveal";
import PrTickets from "@/components/PrTickets";

export const metadata: Metadata = {
  title: "Schema — Phu Nguyen",
};

const subProjects = [
  { href: "/work/schema/mobile", label: "Mobile Work", category: "Product Design · Mobile", year: "2024 - 2026", image: "/schema/mobile.svg", preview: "/schema/mobile/collage-still.jpg", blurb: "Visual course progress, and the shared design file behind the Open edX app." },
  { href: "/work/schema/agentic-design", label: "Agentic Design", category: "Product Design · AI", year: "2026", image: "/schema/agentic.svg", blurb: "Designing through AI agents, and designing the AI interfaces themselves." },
  { href: "/work/schema/design-system", label: "Design System Work", category: "Design Systems", year: "2025 - 2026", image: "/schema/designsystem.svg", preview: "/schema/design-system/collage-still.jpg", blurb: "Components and modules for a retail analytics platform, plus Paragon and more." },
  { href: "/work/schema/spending-spotlight", label: "Spending Spotlight", category: "Product Design · Web", year: "2025 - 2026", image: "", preview: "/schema/spotlight/dashboard.png", blurb: "Palettes, onboarding, and structure for an early-stage values-based spending website, each decision shown with its trade-offs." },
];

// A tall still that pans from top to bottom on hover or focus, like scrolling the page.
function Pan({ src }: { src: string }) {
  return (
    <div
      aria-hidden
      className="absolute inset-0 bg-top transition-[background-position] duration-[6000ms] ease-in-out group-hover:bg-bottom group-focus-visible:bg-bottom motion-reduce:transition-none motion-reduce:group-hover:bg-top"
      style={{ backgroundColor: "#DFE0E1", backgroundImage: `url('${src}')`, backgroundSize: "100% auto", backgroundRepeat: "no-repeat" }}
    />
  );
}

export default function SchemaPage() {
  return (
    <CaseStudyPage>
      {/* Hero band in palette teal */}
      <section style={{ backgroundColor: "#0F6B6D", padding: "calc(var(--nav-height) + 96px) var(--page-pad-x) 96px" }}>
        <div className="mx-auto max-w-[1200px]">
          <Link href="/work" style={{ fontSize: "0.8125rem", color: "rgba(250,250,248,0.75)", textDecoration: "none", display: "inline-block", marginBottom: "48px" }}>
            ← Work
          </Link>
          <h1 style={{ color: "#FAFAF8", fontFamily: "var(--font-display)", fontSize: "clamp(3rem, 9vw, 8rem)", fontWeight: 600, lineHeight: 0.92, letterSpacing: "-0.045em", marginBottom: "20px" }}>
            Schema Education
          </h1>
          <p className="font-instrument-serif italic" style={{ color: "rgba(250,250,248,0.9)", fontSize: "clamp(1.5rem, 3vw, 2.5rem)" }}>
            Product design, 2024 to now.
          </p>
        </div>
      </section>

      <Section title="Overview">
        <Body>
          I’ve been a product designer at Schema, a design and product agency, since April 2024. My client work spans
          Open edX, ClearDemand, and Factor AE, from the native Open edX mobile learning experience to component libraries
          for data-heavy B2B products.
        </Body>
        <Body last>
          My work covers a lot of ground: product thinking and client conversations, interaction design, design systems,
          keeping shared design files people can trust, and more recently designing directly in code with AI agents.
          Whatever the project, I bring a visual eye to it, with type, color, and hierarchy that make dense screens feel
          coherent.
        </Body>
      </Section>

      {/* Four projects, one card each: same preview size, same text order, same link */}
      <section style={{ padding: "0 var(--page-pad-x) 160px" }}>
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-10 flex items-baseline justify-between gap-4" style={{ borderTop: "1px solid rgba(56,56,59,0.16)", paddingTop: "24px" }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.5rem, 2.6vw, 2rem)", fontWeight: 600, letterSpacing: "-0.02em" }}>Projects</h2>
            <p style={{ fontSize: "0.875rem", color: faint }}>{subProjects.length} case studies</p>
          </div>
          <ul className="grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-2" style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {subProjects.map((p, i) => (
              <li key={p.href}>
                <Reveal>
                  <Link href={p.href} className="group block" style={{ textDecoration: "none", color: "inherit" }}>
                    <div className="relative overflow-hidden" style={{ aspectRatio: "4/3", backgroundColor: "#A8A6A1" }}>
                      {p.preview ? (
                        <Pan src={p.preview} />
                      ) : (
                        // Agentic Design: my merged PRs as tickets; they scroll only while this card is hovered
                        <div className="absolute inset-0" style={{ padding: "0 14px" }}>
                          <PrTickets columns={2} />
                        </div>
                      )}
                    </div>
                    <div className="mt-6 flex items-baseline gap-4">
                      <span style={{ fontSize: "0.75rem", letterSpacing: "0.18em", color: faint }}>{String(i + 1).padStart(2, "0")}</span>
                      <div className="min-w-0">
                        <h3 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.5rem, 2.6vw, 2rem)", fontWeight: 600, letterSpacing: "-0.03em", lineHeight: 1.05 }} className="transition-colors group-hover:text-[#0F6B6D]">{p.label}</h3>
                        <p style={{ fontSize: "0.875rem", color: faint, marginTop: "8px" }}>{p.category} · {p.year}</p>
                        <p style={{ fontSize: "1rem", lineHeight: 1.6, color: muted, marginTop: "12px", maxWidth: "46ch" }}>{p.blurb}</p>
                        <p style={{ fontSize: "0.875rem", fontWeight: 600, marginTop: "16px", color: "#0F6B6D" }}>
                          View case study <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">→</span>
                        </p>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </CaseStudyPage>
  );
}
