export type GarminTier = "platinum" | "gold" | "authorized" | "none" | "unknown";

export type Brand =
  | "garmin" | "avidyne" | "dynon" | "bendixking" | "uavionix"
  | "genesys_stec" | "aspen" | "electronics_international"
  | "appareo" | "ps_engineering" | "jpi";

export type Capability =
  | "panel_upgrade" | "autopilot_install" | "autopilot_service"
  | "ads_b_install" | "pitot_static_cert" | "custom_panel_fab"
  | "engine_monitor_install" | "part_145" | "mobile_service";

export type AircraftType =
  | "single_piston" | "twin_piston" | "turboprop" | "jet"
  | "experimental_lsa" | "helicopter" | "warbird_vintage";

export interface ShopBrand {
  brand: Brand;
  verified: boolean;
}

export interface Shop {
  id: string;
  slug: string;
  name: string;
  street?: string;
  city: string;
  state: string;
  postal_code?: string;
  latitude?: number;
  longitude?: number;
  phone?: string;
  email?: string;
  website?: string;
  contact_form_url?: string;
  booking_url?: string;
  nearest_airport?: string;
  rating?: number;
  reviews_count?: number;
  fit_confidence?: number;
  garmin_tier_verified: GarminTier;
  site_dead: boolean;
  claimed: boolean;
  featured: boolean;
  created_at: string;
  shop_brands?: ShopBrand[];
  shop_capabilities?: { capability: Capability }[];
  shop_aircraft_types?: { aircraft_type: AircraftType }[];
  shop_images?: { url: string; rank: number }[];
}

export const BRAND_LABELS: Record<string, string> = {
  garmin: "Garmin",
  avidyne: "Avidyne",
  dynon: "Dynon",
  bendixking: "BendixKing",
  uavionix: "uAvionix",
  genesys_stec: "Genesys/S-TEC",
  aspen: "Aspen Avionics",
  electronics_international: "Electronics International",
  appareo: "Appareo",
  ps_engineering: "PS Engineering",
  jpi: "JPI",
};

export const CAPABILITY_LABELS: Record<string, string> = {
  panel_upgrade: "Panel Upgrade / Glass Cockpit",
  autopilot_install: "Autopilot Install",
  autopilot_service: "Autopilot Service/Repair",
  ads_b_install: "ADS-B Install",
  pitot_static_cert: "Pitot-Static & Transponder Cert",
  custom_panel_fab: "Custom Panel Fabrication",
  engine_monitor_install: "Engine Monitor Install",
  part_145: "Part 145 Repair Station",
  mobile_service: "Mobile / On-Site Service",
};

export const AIRCRAFT_LABELS: Record<string, string> = {
  single_piston: "Single-Engine Piston",
  twin_piston: "Twin Piston",
  turboprop: "Turboprop",
  jet: "Jet",
  experimental_lsa: "Experimental / LSA",
  helicopter: "Helicopter",
  warbird_vintage: "Warbird / Vintage",
};

export const US_STATES: Record<string, string> = {
  AL: "Alabama", AK: "Alaska", AZ: "Arizona", AR: "Arkansas",
  CA: "California", CO: "Colorado", CT: "Connecticut", DE: "Delaware",
  FL: "Florida", GA: "Georgia", HI: "Hawaii", ID: "Idaho",
  IL: "Illinois", IN: "Indiana", IA: "Iowa", KS: "Kansas",
  KY: "Kentucky", LA: "Louisiana", ME: "Maine", MD: "Maryland",
  MA: "Massachusetts", MI: "Michigan", MN: "Minnesota", MS: "Mississippi",
  MO: "Missouri", MT: "Montana", NE: "Nebraska", NV: "Nevada",
  NH: "New Hampshire", NJ: "New Jersey", NM: "New Mexico", NY: "New York",
  NC: "North Carolina", ND: "North Dakota", OH: "Ohio", OK: "Oklahoma",
  OR: "Oregon", PA: "Pennsylvania", RI: "Rhode Island", SC: "South Carolina",
  SD: "South Dakota", TN: "Tennessee", TX: "Texas", UT: "Utah",
  VT: "Vermont", VA: "Virginia", WA: "Washington", WV: "West Virginia",
  WI: "Wisconsin", WY: "Wyoming",
};
