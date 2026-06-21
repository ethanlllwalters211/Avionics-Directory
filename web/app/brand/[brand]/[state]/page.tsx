import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getShopsByBrandState } from "../../../../lib/db";
import ShopCard from "../../../../components/ShopCard";
import { BRAND_LABELS, US_STATES } from "../../../../types";

export const revalidate = 3600;

export async function generateStaticParams() {
  const brands = Object.keys(BRAND_LABELS);
  const states = Object.keys(US_STATES);
  return brands.flatMap((brand) =>
    states.map((abbr) => ({ brand, state: abbr.toLowerCase() }))
  );
}

export async function generateMetadata({ params }: { params: Promise<{ brand: string; state: string }> }): Promise<Metadata> {
  const { brand, state } = await params;
  const label = BRAND_LABELS[brand];
  const stateName = US_STATES[state.toUpperCase()];
  if (!label || !stateName) return {};
  return {
    title: `${label} Dealers in ${stateName} — Avionics Shops`,
    description: `Find verified ${label} avionics dealers in ${stateName}. Compare tier, capabilities, and get quotes.`,
    alternates: { canonical: `/brand/${brand}/${state}` },
  };
}

export default async function BrandStatePage({ params }: { params: Promise<{ brand: string; state: string }> }) {
  const { brand, state } = await params;
  const label = BRAND_LABELS[brand];
  const stateName = US_STATES[state.toUpperCase()];
  if (!label || !stateName) notFound();

  const shops = await getShopsByBrandState(brand, state);

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <nav className="text-sm text-gray-500 mb-4 flex gap-2">
        <Link href="/" className="hover:underline">Home</Link>
        <span>›</span>
        <Link href={`/brand/${brand}`} className="hover:underline">{label} Dealers</Link>
        <span>›</span>
        <span className="text-gray-700">{stateName}</span>
      </nav>

      <h1 className="text-3xl font-bold text-gray-900">
        {label} Dealers in {stateName}
      </h1>
      <p className="text-gray-500 mt-2 mb-6">
        {shops.length} shop{shops.length !== 1 ? "s" : ""} listing {label} authorization in {stateName}.
      </p>

      {shops.length === 0 ? (
        <div>
          <p className="text-gray-500">No {label} dealers found in {stateName} yet.</p>
          <Link href={`/brand/${brand}`} className="mt-3 inline-block text-blue-600 hover:underline">
            View all {label} dealers →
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
