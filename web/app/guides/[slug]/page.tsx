import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";

const GUIDES: Record<string, { title: string; description: string; content: string }> = {
  "how-much-does-a-glass-cockpit-upgrade-cost": {
    title: "How Much Does a Glass Cockpit Upgrade Cost?",
    description: "Glass cockpit upgrade costs range from $15,000 to $80,000+ depending on display system, aircraft, and installation complexity. Here's a detailed breakdown.",
    content: `
## Overview

A glass cockpit upgrade — replacing steam gauges with modern EFIS displays — is one of the largest investments an aircraft owner can make. Costs vary enormously based on the display system chosen, the aircraft, and labor.

## Typical Cost Ranges

| System | Hardware Cost | Install Labor | Total Estimate |
|--------|--------------|---------------|----------------|
| Garmin G3X Touch (experimental) | $8,000–$15,000 | $3,000–$6,000 | $11,000–$21,000 |
| Garmin G5 (single backup EFIS) | $2,500–$3,500 | $1,500–$2,500 | $4,000–$6,000 |
| Garmin G500 TXi (IFR certified) | $18,000–$28,000 | $8,000–$15,000 | $26,000–$43,000 |
| Garmin G3000 (twin/turboprop) | $45,000–$80,000+ | $20,000–$40,000+ | $65,000–$120,000+ |
| Dynon Skyview HDX (experimental) | $6,000–$12,000 | $3,000–$5,000 | $9,000–$17,000 |

*Note: Prices are estimates as of 2024–2025. Get a specific quote from a certified installer.*

## What Drives Cost

**Aircraft type** is the biggest factor. A Cessna 172 panel upgrade is far simpler than a pressurized twin. Certified aircraft require STC-approved avionics and FAA-approved installations, adding cost.

**Certification vs. experimental** — Experimental aircraft (RV, Kitfox, etc.) can use the Garmin G3X or Dynon Skyview without STC paperwork, dramatically cutting cost.

**Existing avionics** — If you're replacing a full IFR stack (nav/comm, autopilot, ADF, DME), the total package can reach $80,000+ for a Garmin G3000 suite.

**Labor rates** — Avionics shops charge $85–$150/hr. A full panel upgrade takes 40–150+ hours of labor depending on complexity.

## What to Ask Your Shop

1. Is this an STC-approved installation for my aircraft model?
2. What's included — harness fabrication, decommissioning old equipment, documentation?
3. Will you do a pitot-static and transponder recheck after install?
4. What's the warranty on parts and labor?

[Find certified avionics shops near you →](/)
    `,
  },
  "ads-b-installation-cost": {
    title: "ADS-B Installation Cost by Aircraft Type",
    description: "ADS-B Out installation costs range from $2,000 to $8,000+ depending on aircraft and equipment. The FAA mandate deadline has passed — here's what to know.",
    content: `
## ADS-B Out: What It Costs Now

The FAA ADS-B Out mandate (effective Jan 1, 2020) required ADS-B Out in Class A, B, C, and most Class E airspace. If you haven't complied, you're grounded in those areas.

## Cost by System

| System | Hardware | Labor | Total |
|--------|----------|-------|-------|
| uAvionix tailBeacon (Cessna/Piper) | $1,700–$2,000 | $500–$1,500 | $2,200–$3,500 |
| Garmin GTS 345 transponder with ADS-B | $3,000–$5,000 | $1,500–$3,000 | $4,500–$8,000 |
| Garmin GTX 345 (all-in-one) | $3,500–$5,500 | $1,500–$2,500 | $5,000–$8,000 |
| Dynon / uAvionix skyBeacon wingtip | $1,500–$1,800 | $500–$1,000 | $2,000–$2,800 |

## Aircraft-Specific Notes

**Single-engine piston** — The uAvionix tailBeacon and skyBeacon are popular drop-in solutions that minimize labor. Total cost $2,000–$4,000.

**Twin piston** — More complex wiring; expect $4,000–$7,000.

**Turboprop / jet** — Typically integrated with existing avionics suite; $8,000–$15,000+.

**Experimental** — Broad choice of systems; often the lowest cost.

[Find ADS-B installers near you →](/services/ads_b_install)
    `,
  },
  "garmin-g3x-vs-g500-txi": {
    title: "Garmin G3X vs G500 TXi: Which Fits Your Panel?",
    description: "The Garmin G3X is for experimental aircraft; the G500 TXi is FAA-certified for type-certificated aircraft. Here's how to choose.",
    content: `
## The Core Difference

**Garmin G3X** is designed for experimental/amateur-built (E-AB) aircraft. It cannot legally be installed in a type-certificated (certified) aircraft as a primary flight display.

**Garmin G500 TXi** is a certified EFIS covered by STC for many type-certificated aircraft. It's the right choice for a Cessna 172, Piper Arrow, Beechcraft Bonanza, etc.

## G3X: Pros and Cons

✓ Lower cost ($8,000–$15,000 for a full panel)
✓ Touch-screen with highly integrated autopilot (GFC 500)
✓ Excellent training resources and community support
✗ Not FAA-certified for type-certificated aircraft
✗ No TSO — not legal for IFR in certificated aircraft

## G500 TXi: Pros and Cons

✓ TSO-certified, STC-approved for most GA aircraft
✓ Fully IFR legal in certificated aircraft
✓ Integrates with Garmin GTN 650/750 navigators
✗ $26,000–$43,000 fully installed
✗ Less flexible layout than G3X

## Bottom Line

If your aircraft is experimental: G3X almost every time.
If your aircraft is certified: G500 TXi (or G3000 for twins/turboprops).

[Find Garmin dealers near you →](/brand/garmin)
    `,
  },
  "autopilot-install-vs-repair": {
    title: "Autopilot Install vs. Repair: What to Expect",
    description: "New autopilot installations run $8,000–$25,000. Autopilot repairs are more variable. Here's what to know before calling a shop.",
    content: `
## New Autopilot Installation

Modern two-axis autopilots (Garmin GFC 500, Genesys S-TEC, BendixKing AeroCruze) can transform safety and workload in a single-engine piston.

**Typical install costs:**

- Garmin GFC 500 (single-engine): $8,000–$14,000 installed
- Garmin GFC 600 (twin/complex): $15,000–$25,000+ installed
- Genesys S-TEC 3100: $12,000–$18,000 installed
- BendixKing AeroCruze 100: $6,000–$10,000 installed

Install includes: servo installation, wiring harness, pitot-static integration, softkey integration with existing avionics, and ground/flight test.

## Autopilot Repair

Older autopilots (Century, S-TEC 20/30/40, King KAP 140) can be repaired but parts availability is shrinking.

**When to repair vs. replace:** If repair cost exceeds 40–50% of replacement cost, replacement often makes more sense given the reliability improvement and warranty.

Common repair issues: servo wear, computer failures, annunciator faults. A shop with autopilot troubleshooting experience is essential.

[Find autopilot shops →](/services/autopilot_install)
    `,
  },
  "questions-to-ask-avionics-shop": {
    title: "Questions to Ask Before Choosing an Avionics Shop",
    description: "Before committing to a $10,000–$80,000 avionics project, ask these questions to separate quality shops from the rest.",
    content: `
## Before You Sign Anything

Avionics work is expensive and the quality gap between shops is wide. Here are the questions that reveal a shop's capability and ethics.

### 1. Are you a certified/authorized dealer for the brand I want?

Dealers get factory training, direct tech support, and warranty support. Non-dealers may install the same equipment but without those resources. [Learn what Garmin dealer tiers mean →](/guides/what-is-a-garmin-platinum-dealer)

### 2. Is this installation covered by an STC for my specific aircraft?

Ask for the STC number. If they can't provide it, walk away. Installation without a valid STC for your aircraft makes the plane non-airworthy.

### 3. What's your experience with my aircraft type?

A shop that does 50 King Air upgrades per year is very different from one that has done three. Ask to see photos of comparable work.

### 4. What does the quote include vs. exclude?

Common exclusions: harness fabrication, removal/decommissioning of old equipment, IFR certification flight check, post-install pitot-static cert. Confirm all are included.

### 5. What's your current turnaround time and availability?

Popular shops can be booked out 3–6 months. Plan your project accordingly.

### 6. Do you do your own pitot-static and transponder certification?

Part 91.413 requires transponder recertification after most transponder or ADS-B work. Some shops outsource this — confirm it's in the quote.

### 7. What warranty do you provide?

Labor warranty should be at least 90 days. Manufacturer warranty varies (Garmin: 1 year on most avionics).

[Find vetted shops near you →](/)
    `,
  },
  "what-is-a-garmin-platinum-dealer": {
    title: "What Is a Garmin Platinum Dealer and Does It Matter?",
    description: "Garmin's dealer tiers — Platinum, Gold, and Authorized — reflect training, inventory, and factory support. Here's what they mean for your installation.",
    content: `
## Garmin's Dealer Tier System

Garmin Aviation divides its authorized dealers into three tiers:

### Platinum Dealer

The highest tier. Platinum dealers must maintain:
- Dedicated avionics technicians with current Garmin factory training
- Minimum annual sales volume in Garmin avionics
- Full inventory of current Garmin products
- Direct line to Garmin Aviation technical support

Platinum dealers typically handle the most complex installations (G3000, GFC 600, integrated panel builds) and often have the fastest turnaround on warranty support.

### Gold Dealer

Gold dealers are certified and trained but with slightly lower volume and inventory requirements than Platinum. Excellent for most GA upgrades.

### Authorized Dealer

The base level of Garmin authorization. Can sell and install Garmin avionics but with fewer factory support resources. Fine for simpler installs (single G5, ADS-B transponder).

## Does Tier Matter for My Project?

**Yes, for complex projects.** If you're doing a full G3000 or G500 TXi + GFC 600 install, a Platinum or Gold dealer's factory support relationship can mean faster troubleshooting and warranty resolution.

**Less critical for simple projects.** Installing a GTX 345 transponder or a single G5? An Authorized dealer is fine.

## How We Verify

We cross-reference each shop in this directory against Garmin's official dealer locator. Shops receive a "Verified Garmin Platinum Dealer" badge only when confirmed — not based on self-reporting.

[Find verified Garmin dealers →](/brand/garmin)
    `,
  },
};

export async function generateStaticParams() {
  return Object.keys(GUIDES).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = GUIDES[slug];
  if (!guide) return {};
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: `/guides/${slug}` },
  };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = GUIDES[slug];
  if (!guide) notFound();

  const lines = guide.content.trim().split("\n");

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <nav className="text-sm text-gray-500 mb-6 flex gap-2">
        <Link href="/" className="hover:underline">Home</Link>
        <span>›</span>
        <span className="text-gray-700">Guides</span>
        <span>›</span>
        <span className="text-gray-700">{guide.title}</span>
      </nav>

      <h1 className="text-3xl font-bold text-gray-900 mb-4">{guide.title}</h1>
      <p className="text-lg text-gray-500 mb-8">{guide.description}</p>

      <div className="prose prose-gray max-w-none">
        {lines.map((line, i) => {
          if (line.startsWith("## ")) return <h2 key={i} className="text-xl font-semibold text-gray-800 mt-8 mb-3">{line.slice(3)}</h2>;
          if (line.startsWith("### ")) return <h3 key={i} className="text-lg font-semibold text-gray-800 mt-6 mb-2">{line.slice(4)}</h3>;
          if (line.startsWith("| ")) return null; // table rows — simplified
          if (line.startsWith("✓") || line.startsWith("✗")) return <p key={i} className="text-sm text-gray-700 ml-2">{line}</p>;
          if (line.startsWith("- ")) return <li key={i} className="text-gray-700 ml-4 text-sm">{line.slice(2)}</li>;
          if (line.startsWith("**") && line.endsWith("**")) return <p key={i} className="font-semibold text-gray-800 mt-4">{line.slice(2, -2)}</p>;
          if (line.trim() === "") return <div key={i} className="mb-3" />;
          // Handle markdown links
          const linkedLine = line.replace(
            /\[([^\]]+)\]\(([^)]+)\)/g,
            (_, text, href) => `<a href="${href}" class="text-blue-600 hover:underline">${text}</a>`
          );
          return <p key={i} className="text-gray-700 text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: linkedLine }} />;
        })}
      </div>

      <div className="mt-12 border-t pt-6">
        <h2 className="font-semibold text-gray-800 mb-3">Related Guides</h2>
        <ul className="space-y-2">
          {Object.entries(GUIDES)
            .filter(([s]) => s !== slug)
            .map(([s, g]) => (
              <li key={s}>
                <Link href={`/guides/${s}`} className="text-blue-600 hover:underline text-sm">{g.title}</Link>
              </li>
            ))}
        </ul>
      </div>
    </div>
  );
}
