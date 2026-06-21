import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getShopsByBrand } from "../../../lib/db";
import ShopCard from "../../../components/ShopCard";
import { BRAND_LABELS, US_STATES } from "../../../types";

export const revalidate = 3600;

export async function generateStaticParams() {
  return Object.keys(BRAND_LABELS).map((brand) => ({ brand }));
}

export async function generateMetadata({ params }: { params: Promise<{ brand: string }> }): Promise<Metadata> {
  const { brand } = await params;
  const label = BRAND_LABELS[brand];
  if (!label) return {};
  return {
    title: `${label} Avionics Dealers — Certified Installers Directory`,
    description: `Find verified ${label} avionics dealers and installers across the US. Compare dealer tier, capabilities, and location.`,
    alternates: { canonical: `/brand/${brand}` },
  };
}

export default async function BrandPage({ params }: { params: Promise<{ brand: string }> }) {
  const { brand } = await params;
  const label = BRAND_LABELS[brand];
  if (!label) notFound();

  const shops = await getShopsByBrand(brand);

  // States with coverage for sub-links
  const statesWithShops = [...new Set(shops.map((s) => s.state))].sort();

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <nav className="text-sm text-gray-500 mb-4 flex gap-2">
        <Link href="/" className="hover:underline">Home</Link>
        <span>›</span>
        <span className="text-gray-700">{label} Dealers</span>
      </nav>

      <h1 className="text-3xl font-bold text-gray-900">
        {label} Avionics Dealers
      </h1>
      <p className="text-gray-500 mt-2 mb-6">
        {shops.filter((s) => s.shop_brands?.some((b) => b.brand === brand && b.verified)).length} shops with verified {label} dealer authorization
        out of {shops.length} total listing {label} as a brand.
      </p>

      {brand === "garmin" && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 text-sm text-blue-800">
          <strong>Garmin Dealer Tiers:</strong> Platinum dealers have the highest authorization level and direct factory training.
          Gold dealers carry full inventory. Authorized dealers are certified but may have limited scope.{" "}
          <Link href="/guides/what-is-a-garmin-platinum-dealer" className="underline">Learn more →</Link>
        </div>
      )}

      {/* State sub-navigation */}
      {statesWithShops.length > 1 && (
        <div className="flex flex-wrap gap-2 mb-8">
          {statesWithShops.map((abbr) => (
            <Link key={abbr} href={`/brand/${brand}/${abbr.toLowerCase()}`}
              className="text-sm px-3 py-1 bg-white border border-gray-200 rounded-full hover:border-blue-400 hover:text-blue-700">
              {US_STATES[abbr] ?? abbr}
            </Link>
          ))}
        </div>
      )}

      {shops.length === 0 ? (
        <p className="text-gray-500">No shops found for {label} yet.</p>
      ) : (
        <div className="grid gap-4">
          {shops.map((shop) => <ShopCard key={shop.id} shop={shop} />)}
        </div>
      )}
    </div>
  );
}
