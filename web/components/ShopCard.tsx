import Link from "next/link";
import type { Shop } from "../types";
import { BRAND_LABELS, CAPABILITY_LABELS } from "../types";

export default function ShopCard({ shop }: { shop: Shop }) {
  const verifiedBrands = shop.shop_brands?.filter((b) => b.verified) ?? [];
  const caps = shop.shop_capabilities?.slice(0, 3) ?? [];

  return (
    <div className={`border rounded-lg p-5 bg-white shadow-sm hover:shadow-md transition-shadow ${shop.featured ? "border-blue-500 ring-1 ring-blue-500" : "border-gray-200"}`}>
      {shop.featured && (
        <span className="text-xs font-semibold text-blue-600 uppercase tracking-wide">Featured</span>
      )}
      <h2 className="text-lg font-semibold text-gray-900 mt-1">
        <Link href={`/shops/${shop.slug}`} className="hover:text-blue-700">
          {shop.name}
        </Link>
      </h2>
      <p className="text-sm text-gray-500 mt-0.5">
        {shop.city}, {shop.state}
        {shop.nearest_airport && <span> · {shop.nearest_airport}</span>}
      </p>

      {shop.rating && (
        <p className="text-sm text-gray-600 mt-1">
          ★ {shop.rating.toFixed(1)}
          {shop.reviews_count && <span className="text-gray-400"> ({shop.reviews_count} reviews)</span>}
        </p>
      )}

      {verifiedBrands.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-2">
          {verifiedBrands.map((b) => (
            <span key={b.brand} className="text-xs bg-green-50 text-green-700 border border-green-200 rounded px-2 py-0.5 font-medium">
              ✓ {BRAND_LABELS[b.brand] ?? b.brand}
            </span>
          ))}
        </div>
      )}

      {caps.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-2">
          {caps.map((c) => (
            <span key={c.capability} className="text-xs bg-gray-100 text-gray-600 rounded px-2 py-0.5">
              {CAPABILITY_LABELS[c.capability] ?? c.capability}
            </span>
          ))}
        </div>
      )}

      <div className="mt-3 flex gap-3 text-sm">
        {shop.phone && (
          <a href={`tel:${shop.phone}`} className="text-blue-600 hover:underline">
            {shop.phone}
          </a>
        )}
        {shop.website && (
          <a href={shop.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
            Website
          </a>
        )}
        <Link href={`/shops/${shop.slug}`} className="text-blue-600 hover:underline ml-auto">
          View details →
        </Link>
      </div>
    </div>
  );
}
