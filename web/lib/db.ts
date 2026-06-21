import { supabaseAdmin } from "./supabase";
import type { Shop } from "../types";

function getDb() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SERVICE_KEY) {
    return null;
  }
  return supabaseAdmin();
}

export async function getAllShops(): Promise<Shop[]> {
  const db = getDb();
  if (!db) return [];
  const { data, error } = await db
    .from("shops")
    .select(`*, shop_brands(*), shop_capabilities(*), shop_aircraft_types(*), shop_images(*)`)
    .eq("site_dead", false)
    .order("featured", { ascending: false })
    .order("rating", { ascending: false });
  if (error) return [];
  return (data as Shop[]) ?? [];
}

export async function getShopBySlug(slug: string): Promise<Shop | null> {
  const db = getDb();
  if (!db) return null;
  const { data, error } = await db
    .from("shops")
    .select(`*, shop_brands(*), shop_capabilities(*), shop_aircraft_types(*), shop_images(*)`)
    .eq("slug", slug)
    .single();
  if (error) return null;
  return data as Shop;
}

export async function getShopsByState(state: string): Promise<Shop[]> {
  const db = getDb();
  if (!db) return [];
  const { data, error } = await db
    .from("shops")
    .select(`*, shop_brands(*), shop_capabilities(*), shop_aircraft_types(*), shop_images(*)`)
    .eq("state", state.toUpperCase())
    .order("featured", { ascending: false })
    .order("rating", { ascending: false });
  if (error) return [];
  return (data as Shop[]) ?? [];
}

export async function getShopsByStateCity(state: string, city: string): Promise<Shop[]> {
  const db = getDb();
  if (!db) return [];
  const { data, error } = await db
    .from("shops")
    .select(`*, shop_brands(*), shop_capabilities(*), shop_aircraft_types(*), shop_images(*)`)
    .eq("state", state.toUpperCase())
    .ilike("city", city.replace(/-/g, " "))
    .order("featured", { ascending: false });
  if (error) return [];
  return (data as Shop[]) ?? [];
}

export async function getShopsByBrand(brand: string): Promise<Shop[]> {
  const db = getDb();
  if (!db) return [];
  const { data, error } = await db
    .from("shop_brands")
    .select(`brand, verified, shops(*, shop_brands(*), shop_capabilities(*), shop_aircraft_types(*))`)
    .eq("brand", brand);
  if (error) return [];
  return (data?.map((r: any) => r.shops).filter(Boolean) as Shop[]) ?? [];
}

export async function getShopsByBrandState(brand: string, state: string): Promise<Shop[]> {
  const db = getDb();
  if (!db) return [];
  const { data: brandShopIds, error: e1 } = await db
    .from("shop_brands")
    .select("shop_id")
    .eq("brand", brand);
  if (e1) return [];
  const ids = brandShopIds?.map((r: any) => r.shop_id) ?? [];
  if (!ids.length) return [];
  const { data, error } = await db
    .from("shops")
    .select(`*, shop_brands(*), shop_capabilities(*), shop_aircraft_types(*)`)
    .in("id", ids)
    .eq("state", state.toUpperCase())
    .order("featured", { ascending: false });
  if (error) return [];
  return (data as Shop[]) ?? [];
}

export async function getShopsByCapability(capability: string): Promise<Shop[]> {
  const db = getDb();
  if (!db) return [];
  const { data: capShopIds, error: e1 } = await db
    .from("shop_capabilities")
    .select("shop_id")
    .eq("capability", capability);
  if (e1) return [];
  const ids = capShopIds?.map((r: any) => r.shop_id) ?? [];
  if (!ids.length) return [];
  const { data, error } = await db
    .from("shops")
    .select(`*, shop_brands(*), shop_capabilities(*), shop_aircraft_types(*)`)
    .in("id", ids)
    .order("featured", { ascending: false });
  if (error) return [];
  return (data as Shop[]) ?? [];
}

export async function getShopsByCapabilityState(capability: string, state: string): Promise<Shop[]> {
  const db = getDb();
  if (!db) return [];
  const { data: capShopIds, error: e1 } = await db
    .from("shop_capabilities")
    .select("shop_id")
    .eq("capability", capability);
  if (e1) return [];
  const ids = capShopIds?.map((r: any) => r.shop_id) ?? [];
  if (!ids.length) return [];
  const { data, error } = await db
    .from("shops")
    .select(`*, shop_brands(*), shop_capabilities(*), shop_aircraft_types(*)`)
    .in("id", ids)
    .eq("state", state.toUpperCase())
    .order("featured", { ascending: false });
  if (error) return [];
  return (data as Shop[]) ?? [];
}

export async function submitLead(lead: {
  shop_id: string;
  name: string;
  email: string;
  phone?: string;
  aircraft?: string;
  project?: string;
  message: string;
}) {
  const db = getDb();
  if (!db) throw new Error("Database not configured");
  const { error } = await db.from("leads").insert(lead);
  if (error) throw error;
}
