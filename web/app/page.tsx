import Link from "next/link";
import { US_STATES, BRAND_LABELS, CAPABILITY_LABELS } from "../types";

export default function Home() {
  const featuredStates = ["AZ", "CA", "TX", "FL", "CO", "WA", "GA", "NC", "OH", "PA"];
  const featuredBrands = ["garmin", "avidyne", "dynon", "bendixking", "uavionix"];
  const featuredCaps = ["panel_upgrade", "ads_b_install", "autopilot_install", "pitot_static_cert"];

  return (
    <div>
      {/* Hero */}
      <section className="bg-white border-b border-gray-200 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-gray-900 leading-tight">
            Find a Verified GA Avionics Shop
          </h1>
          <p className="mt-4 text-xl text-gray-500 max-w-2xl mx-auto">
            The only directory with independently verified Garmin Platinum, Gold, and Authorized dealer badges —
            plus capability and aircraft-type filters for shops across the US.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/brand/garmin" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg">
              Find Garmin Dealers
            </Link>
            <Link href="/services/panel_upgrade" className="bg-white hover:bg-gray-50 text-blue-700 font-semibold px-6 py-3 rounded-lg border border-blue-300">
              Glass Cockpit Shops
            </Link>
          </div>
          <div className="mt-6 flex flex-wrap gap-2 justify-center">
            {featuredCaps.map((c) => (
              <Link key={c} href={`/services/${c}`}
                className="text-sm text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-full px-3 py-1">
                {CAPABILITY_LABELS[c]}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why this directory */}
      <section className="max-w-4xl mx-auto px-4 py-12">
        <div className="grid grid-cols-3 gap-6 text-center">
          {[
            { title: "Verified Dealer Badges", body: "We cross-reference each shop against manufacturer dealer locators — not just self-reported claims." },
            { title: "Capability Filters", body: "Filter by panel upgrade, ADS-B, autopilot, pitot-static cert, custom fabrication, and more." },
            { title: "Aircraft Type", body: "Single-engine, twin, turboprop, jet, experimental, helicopter, or vintage — find shops that work on your plane." },
          ].map((card) => (
            <div key={card.title} className="bg-white border border-gray-200 rounded-lg p-5">
              <h3 className="font-semibold text-gray-900">{card.title}</h3>
              <p className="mt-2 text-sm text-gray-500">{card.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Browse by brand */}
      <section className="max-w-4xl mx-auto px-4 pb-12">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Browse by Brand Authorization</h2>
        <div className="flex flex-wrap gap-2">
          {featuredBrands.map((b) => (
            <Link key={b} href={`/brand/${b}`}
              className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium hover:border-blue-400 hover:text-blue-700">
              {BRAND_LABELS[b]} Dealers
            </Link>
          ))}
        </div>
      </section>

      {/* Browse by state */}
      <section className="max-w-4xl mx-auto px-4 pb-16">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Browse by State</h2>
        <div className="grid grid-cols-5 gap-2">
          {featuredStates.map((abbr) => (
            <Link key={abbr} href={`/${abbr.toLowerCase()}`}
              className="text-sm text-center px-3 py-2 bg-white border border-gray-200 rounded hover:border-blue-400 hover:text-blue-700">
              {US_STATES[abbr] ?? abbr}
            </Link>
          ))}
        </div>
        <Link href="/az" className="block mt-4 text-sm text-blue-600 hover:underline">
          View all states →
        </Link>
      </section>

      {/* Ad slot — activate with Mediavine/AdThrive once traffic qualifies */}
      <div id="home-ad-slot" className="hidden max-w-4xl mx-auto px-4 pb-8" />
    </div>
  );
}
