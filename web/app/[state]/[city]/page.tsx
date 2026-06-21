import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getShopsByStateCity, getShopsByState } from "../../../lib/db";
import ShopCard from "../../../components/ShopCard";
import { US_STATES } from "../../../types";

export const revalidate = 3600;

export async function generateStaticParams() {
  try {
    const states = Object.keys(US_STATES);
    const params: { state: string; city: string }[] = [];
    for (const abbr of states) {
      const shops = await getShopsByState(abbr);
      const cities = [...new Set(shops.map((s) => s.city.toLowerCase().replace(/\s+/g, "-")))];
      cities.forEach((city) => params.push({ state: abbr.toLowerCase(), city }));
    }
    return params;
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: { params: Promise<{ state: string; city: string }> }): Promise<Metadata> {
  const { state, city } = await params;
  const stateName = US_STATES[state.toUpperCase()];
  const cityName = city.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  if (!stateName) return {};
  return {
    title: `Avionics Shops in ${cityName}, ${stateName}`,
    description: `Find GA avionics installation shops in ${cityName}, ${stateName}. Compare dealer authorization, capabilities, and reviews.`,
    alternates: { canonical: `/${state}/${city}` },
  };
}

export default async function CityPage({ params }: { params: Promise<{ state: string; city: string }> }) {
  const { state, city } = await params;
  const abbr = state.toUpperCase();
  const stateName = US_STATES[abbr];
  if (!stateName) notFound();

  const cityName = city.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  const shops = await getShopsByStateCity(abbr, city);

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <nav className="text-sm text-gray-500 mb-4 flex gap-2">
        <Link href="/" className="hover:underline">Home</Link>
        <span>›</span>
        <Link href={`/${state}`} className="hover:underline">{stateName}</Link>
        <span>›</span>
        <span className="text-gray-700">{cityName}</span>
      </nav>

      <h1 className="text-3xl font-bold text-gray-900">
        Avionics Shops in {cityName}, {stateName}
      </h1>
      <p className="text-gray-500 mt-2 mb-6">
        {shops.length} avionics shop{shops.length !== 1 ? "s" : ""} in {cityName}, {stateName}.
      </p>

      {shops.length === 0 ? (
        <div>
          <p className="text-gray-500">No shops listed in {cityName} yet.</p>
          <Link href={`/${state}`} className="mt-4 inline-block text-blue-600 hover:underline">
            View all {stateName} shops →
          </Link>
        </div>
      ) : (
        <div className="grid gap-4">
          {shops.map((shop) => <ShopCard key={shop.id} shop={shop} />)}
        </div>
      )}
    </div>
  );
}
