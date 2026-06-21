import type { MetadataRoute } from "next";
import { getAllShops } from "../lib/db";
import { US_STATES, BRAND_LABELS, CAPABILITY_LABELS } from "../types";

export const revalidate = 86400;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = "https://avionicsdirectory.com";
  const entries: MetadataRoute.Sitemap = [];

  entries.push({ url: base, lastModified: new Date(), priority: 1 });

  // State pages
  Object.keys(US_STATES).forEach((abbr) => {
    entries.push({ url: `${base}/${abbr.toLowerCase()}`, priority: 0.8 });
  });

  // Brand pages
  Object.keys(BRAND_LABELS).forEach((brand) => {
    entries.push({ url: `${base}/brand/${brand}`, priority: 0.8 });
    Object.keys(US_STATES).forEach((abbr) => {
      entries.push({ url: `${base}/brand/${brand}/${abbr.toLowerCase()}`, priority: 0.7 });
    });
  });

  // Capability pages
  Object.keys(CAPABILITY_LABELS).forEach((cap) => {
    entries.push({ url: `${base}/services/${cap}`, priority: 0.8 });
    Object.keys(US_STATES).forEach((abbr) => {
      entries.push({ url: `${base}/services/${cap}/${abbr.toLowerCase()}`, priority: 0.7 });
    });
  });

  // Shop pages
  try {
    const shops = await getAllShops();
    shops.forEach((shop) => {
      entries.push({ url: `${base}/shops/${shop.slug}`, priority: 0.9, lastModified: new Date(shop.created_at) });
    });
    // City pages
    const cityCombos = [...new Set(shops.map((s) => `${s.state.toLowerCase()}/${s.city.toLowerCase().replace(/\s+/g, "-")}`))];
    cityCombos.forEach((combo) => {
      entries.push({ url: `${base}/${combo}`, priority: 0.7 });
    });
  } catch {
    // DB not connected during build — sitemap will just omit shop pages
  }

  return entries;
}
