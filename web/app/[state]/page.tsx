import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getShopsByState } from "../../lib/db";
import ShopCard from "../../components/ShopCard";
import { US_STATES, BRAND_LABELS } from "../../types";

export const revalidate = 3600;

export async function generateStaticParams() {
  return Object.keys(US_STATES).map((abbr) => ({ state: abbr.toLowerCase() }));
}

export async function generateMetadata({ params }: { params: Promise<{ state: string }> }): Promise<Metadata> {
  const { state } = await params;
  const abbr = state.toUpperCase();
  const stateName = US_STATES[abbr];
  if (!stateName) return {};
  return {
    title: `Avionics Shops in ${stateName} — GA Avionics Installers`,
    description: `Find verified general-aviation avionics installation and upgrade shops in ${stateName}. Compare Garmin dealers, ADS-B installers, and glass-cockpit shops.`,
    alternates: { canonical: `/${state}` },
  };
}

export default async function StatePage({ params }: { params: Promise<{ state: string }> }) {
  const { state } = await params;
  const abbr = state.toUpperCase();
  const stateName = US_STATES[abbr];
  if (!stateName) notFound();

  const shops = await getShopsByState(abbr);

  // Group by city for city sub-links
  const cities = [...new Set(shops.map((s) => s.city))].sort();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Avionics Shops in ${stateName}`,
    numberOfItems: shops.length,
    itemListElement: shops.slice(0, 10).map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: s.name,
      url: `/shops/${s.slug}`,
    })),
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <nav className="text-sm text-gray-500 mb-4 flex gap-2">
        <Link href="/" className="hover:underline">Home</Link>
        <span>›</span>
        <span className="text-gray-700">{stateName}</span>
      </nav>

      <h1 className="text-3xl font-bold text-gray-900">
        Avionics Shops in {stateName}
      </h1>
      <p className="text-gray-500 mt-2 mb-6">
        {shops.length} general-aviation avionics installation shops in {stateName}.
        Compare dealer authorizations, capabilities, and aircraft types.
      </p>

      {/* Brand filter links */}
      <div className="flex flex-wrap gap-2 mb-8">
        {["garmin", "avidyne", "dynon"].map((b) => (
          <Link key={b} href={`/brand/${b}/${state}`}
            className="text-sm px-3 py-1 bg-white border border-gray-200 rounded-full hover:border-blue-400 hover:text-blue-700">
            {BRAND_LABELS[b]} dealers in {stateName}
          </Link>
        ))}
      </div>

      {shops.length === 0 ? (
        <p className="text-gray-500">No shops found yet for {stateName}. Check back as we expand coverage.</p>
      ) : (
        <div className="grid gap-4">
          {shops.map((shop) => <ShopCard key={shop.id} shop={shop} />)}
        </div>
      )}

      {/* City sub-links */}
      {cities.length > 1 && (
        <div className="mt-10 border-t pt-6">
          <h2 className="font-semibold text-gray-800 mb-3">Browse by City in {stateName}</h2>
          <div className="flex flex-wrap gap-2">
            {cities.map((city) => (
              <Link key={city} href={`/${state}/${city.toLowerCase().replace(/\s+/g, "-")}`}
                className="text-sm text-blue-600 hover:underline">
                {city}
              </Link>
            ))}
          </div>
        </div>
      )}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </div>
  );
}
