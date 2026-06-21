import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getShopsByCapability } from "../../../lib/db";
import ShopCard from "../../../components/ShopCard";
import { CAPABILITY_LABELS, US_STATES } from "../../../types";

export const revalidate = 3600;

export async function generateStaticParams() {
  return Object.keys(CAPABILITY_LABELS).map((capability) => ({ capability }));
}

export async function generateMetadata({ params }: { params: Promise<{ capability: string }> }): Promise<Metadata> {
  const { capability } = await params;
  const label = CAPABILITY_LABELS[capability];
  if (!label) return {};
  return {
    title: `${label} Shops — GA Avionics Installers`,
    description: `Find general-aviation shops that offer ${label.toLowerCase()} services. Compare dealer authorization, location, and aircraft types.`,
    alternates: { canonical: `/services/${capability}` },
  };
}

export default async function CapabilityPage({ params }: { params: Promise<{ capability: string }> }) {
  const { capability } = await params;
  const label = CAPABILITY_LABELS[capability];
  if (!label) notFound();

  const shops = await getShopsByCapability(capability);
  const statesWithShops = [...new Set(shops.map((s) => s.state))].sort();

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <nav className="text-sm text-gray-500 mb-4 flex gap-2">
        <Link href="/" className="hover:underline">Home</Link>
        <span>›</span>
        <span className="text-gray-700">{label}</span>
      </nav>

      <h1 className="text-3xl font-bold text-gray-900">
        {label} Shops
      </h1>
      <p className="text-gray-500 mt-2 mb-6">
        {shops.length} general-aviation shops offering {label.toLowerCase()} services.
      </p>

      {statesWithShops.length > 1 && (
        <div className="flex flex-wrap gap-2 mb-8">
          {statesWithShops.map((abbr) => (
            <Link key={abbr} href={`/services/${capability}/${abbr.toLowerCase()}`}
              className="text-sm px-3 py-1 bg-white border border-gray-200 rounded-full hover:border-blue-400 hover:text-blue-700">
              {US_STATES[abbr] ?? abbr}
            </Link>
          ))}
        </div>
      )}

      {shops.length === 0 ? (
        <p className="text-gray-500">No shops found for this capability yet.</p>
      ) : (
        <div className="grid gap-4">
          {shops.map((shop) => <ShopCard key={shop.id} shop={shop} />)}
        </div>
      )}
    </div>
  );
}
