import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getShopBySlug, getAllShops } from "../../../lib/db";
import LeadForm from "../../../components/LeadForm";
import {
  BRAND_LABELS, CAPABILITY_LABELS, AIRCRAFT_LABELS, US_STATES,
} from "../../../types";

export const revalidate = 3600;

export async function generateStaticParams() {
  try {
    const shops = await getAllShops();
    return shops.map((s) => ({ slug: s.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const shop = await getShopBySlug(slug);
  if (!shop) return {};
  const stateName = US_STATES[shop.state] ?? shop.state;
  return {
    title: `${shop.name} — Avionics Shop in ${shop.city}, ${stateName}`,
    description: `${shop.name} is a GA avionics installation shop in ${shop.city}, ${stateName}. ${shop.shop_brands?.some((b) => b.verified) ? "Verified dealer authorization." : ""} Get a quote today.`,
    alternates: { canonical: `/shops/${slug}` },
  };
}

export default async function ShopPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const shop = await getShopBySlug(slug);
  if (!shop) notFound();

  const stateName = US_STATES[shop.state] ?? shop.state;
  const verifiedBrands = shop.shop_brands?.filter((b) => b.verified) ?? [];
  const unverifiedBrands = shop.shop_brands?.filter((b) => !b.verified) ?? [];
  const caps = shop.shop_capabilities ?? [];
  const aircraft = shop.shop_aircraft_types ?? [];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: shop.name,
    address: {
      "@type": "PostalAddress",
      streetAddress: shop.street,
      addressLocality: shop.city,
      addressRegion: shop.state,
      postalCode: shop.postal_code,
      addressCountry: "US",
    },
    telephone: shop.phone,
    url: shop.website,
    ...(shop.rating && {
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: shop.rating,
        reviewCount: shop.reviews_count ?? 1,
      },
    }),
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 mb-6 flex gap-2">
        <Link href="/" className="hover:underline">Home</Link>
        <span>›</span>
        <Link href={`/${shop.state.toLowerCase()}`} className="hover:underline">{stateName}</Link>
        <span>›</span>
        <Link href={`/${shop.state.toLowerCase()}/${shop.city.toLowerCase().replace(/\s+/g, "-")}`} className="hover:underline">{shop.city}</Link>
        <span>›</span>
        <span className="text-gray-700">{shop.name}</span>
      </nav>

      <div className="grid grid-cols-3 gap-8">
        {/* Main */}
        <div className="col-span-2 space-y-6">
          <div>
            {shop.featured && (
              <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">Featured</span>
            )}
            <h1 className="text-3xl font-bold text-gray-900 mt-1">{shop.name}</h1>
            <p className="text-gray-500 mt-1">{shop.street && `${shop.street}, `}{shop.city}, {shop.state} {shop.postal_code}</p>
            {shop.rating && (
              <p className="text-gray-600 mt-1">★ {shop.rating.toFixed(1)} ({shop.reviews_count ?? 0} Google reviews)</p>
            )}
          </div>

          {/* Verified badges */}
          {verifiedBrands.length > 0 && (
            <div>
              <h2 className="font-semibold text-gray-800 mb-2">Verified Dealer Authorization</h2>
              <div className="flex flex-wrap gap-2">
                {verifiedBrands.map((b) => (
                  <span key={b.brand} className="bg-green-50 text-green-700 border border-green-300 rounded-lg px-3 py-1 text-sm font-semibold flex items-center gap-1">
                    ✓ Verified {BRAND_LABELS[b.brand] ?? b.brand} Dealer
                    {b.brand === "garmin" && shop.garmin_tier_verified && shop.garmin_tier_verified !== "unknown" && shop.garmin_tier_verified !== "none" && (
                      <span className="ml-1 text-xs text-green-600 capitalize">({shop.garmin_tier_verified})</span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          )}

          {unverifiedBrands.length > 0 && (
            <div>
              <h2 className="font-semibold text-gray-800 mb-2 text-sm">Also Lists (Self-Reported, Unverified)</h2>
              <div className="flex flex-wrap gap-2">
                {unverifiedBrands.map((b) => (
                  <span key={b.brand} className="bg-gray-50 text-gray-500 border border-gray-200 rounded px-2 py-0.5 text-xs">
                    {BRAND_LABELS[b.brand] ?? b.brand}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Capabilities */}
          {caps.length > 0 && (
            <div>
              <h2 className="font-semibold text-gray-800 mb-2">Capabilities</h2>
              <div className="flex flex-wrap gap-2">
                {caps.map((c) => (
                  <Link key={c.capability} href={`/services/${c.capability}`}
                    className="bg-blue-50 text-blue-700 border border-blue-200 rounded px-3 py-1 text-sm hover:bg-blue-100">
                    {CAPABILITY_LABELS[c.capability] ?? c.capability}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Aircraft types */}
          {aircraft.length > 0 && (
            <div>
              <h2 className="font-semibold text-gray-800 mb-2">Aircraft Types Serviced</h2>
              <div className="flex flex-wrap gap-2">
                {aircraft.map((a) => (
                  <span key={a.aircraft_type} className="bg-gray-100 text-gray-700 rounded px-3 py-1 text-sm">
                    {AIRCRAFT_LABELS[a.aircraft_type] ?? a.aircraft_type}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Internal links */}
          <div className="text-sm text-gray-500 border-t pt-4">
            <p>
              Browse more shops: {" "}
              <Link href={`/${shop.state.toLowerCase()}`} className="text-blue-600 hover:underline">{stateName} avionics shops</Link>
              {verifiedBrands.map((b) => (
                <span key={b.brand}>
                  {" · "}
                  <Link href={`/brand/${b.brand}/${shop.state.toLowerCase()}`} className="text-blue-600 hover:underline">
                    {BRAND_LABELS[b.brand]} dealers in {stateName}
                  </Link>
                </span>
              ))}
            </p>
          </div>

          {/* Claim listing CTA */}
          {!shop.claimed && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-sm text-yellow-800">
              <strong>Own this shop?</strong> Claim this listing to add photos, correct details, and get direct leads.{" "}
              <a href={`mailto:claim@avionicsdirectory.com?subject=Claim listing: ${shop.name}`} className="underline">
                Claim your listing →
              </a>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="bg-white border border-gray-200 rounded-lg p-5 space-y-3">
            <h2 className="font-semibold text-gray-800">Contact</h2>
            {shop.phone && (
              <a href={`tel:${shop.phone}`} className="block text-blue-600 font-semibold hover:underline text-lg">
                {shop.phone}
              </a>
            )}
            {shop.website && (
              <a href={shop.website} target="_blank" rel="noopener noreferrer"
                className="block text-blue-600 text-sm hover:underline">
                Visit Website →
              </a>
            )}
            {shop.email && (
              <a href={`mailto:${shop.email}`} className="block text-blue-600 text-sm hover:underline">
                {shop.email}
              </a>
            )}
            {shop.contact_form_url && (
              <a href={shop.contact_form_url} target="_blank" rel="noopener noreferrer"
                className="block text-blue-600 text-sm hover:underline">
                Contact Form →
              </a>
            )}
            {shop.latitude && shop.longitude && (
              <a href={`https://maps.google.com/?q=${shop.latitude},${shop.longitude}`}
                target="_blank" rel="noopener noreferrer"
                className="block text-blue-600 text-sm hover:underline">
                Open in Maps →
              </a>
            )}
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-5">
            <LeadForm shopId={shop.id} shopName={shop.name} />
          </div>
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </div>
  );
}
