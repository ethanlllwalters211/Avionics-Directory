import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getShopsByCapabilityState } from "../../../../lib/db";
import ShopCard from "../../../../components/ShopCard";
import { CAPABILITY_LABELS, US_STATES } from "../../../../types";

export const revalidate = 3600;

export async function generateStaticParams() {
  return Object.keys(CAPABILITY_LABELS).flatMap((capability) =>
    Object.keys(US_STATES).map((abbr) => ({ capability, state: abbr.toLowerCase() }))
  );
}

export async function generateMetadata({ params }: { params: Promise<{ capability: string; state: string }> }): Promise<Metadata> {
  const { capability, state } = await params;
  const label = CAPABILITY_LABELS[capability];
  const stateName = US_STATES[state.toUpperCase()];
  if (!label || !stateName) return {};
  return {
    title: `${label} in ${stateName} — Avionics Shops`,
    description: `Find GA avionics shops offering ${label.toLowerCase()} in ${stateName}. Compare dealer authorization, aircraft types, and get quotes.`,
    alternates: { canonical: `/services/${capability}/${state}` },
  };
}

export default async function CapabilityStatePage({ params }: { params: Promise<{ capability: string; state: string }> }) {
  const { capability, state } = await params;
  const label = CAPABILITY_LABELS[capability];
  const stateName = US_STATES[state.toUpperCase()];
  if (!label || !stateName) notFound();

  const shops = await getShopsByCapabilityState(capability, state);

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <nav className="text-sm text-gray-500 mb-4 flex gap-2">
        <Link href="/" className="hover:underline">Home</Link>
        <span>›</span>
        <Link href={`/services/${capability}`} className="hover:underline">{label}</Link>
        <span>›</span>
        <span className="text-gray-700">{stateName}</span>
      </nav>

      <h1 className="text-3xl font-bold text-gray-900">
        {label} in {stateName}
      </h1>
      <p className="text-gray-500 mt-2 mb-6">
        {shops.length} shop{shops.length !== 1 ? "s" : ""} offering {label.toLowerCase()} in {stateName}.
      </p>

      {shops.length === 0 ? (
        <div>
          <p className="text-gray-500">No shops found for this combination yet.</p>
          <Link href={`/services/${capability}`} className="mt-3 inline-block text-blue-600 hover:underline">
            View all {label} shops →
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
