"use client";

import { useState } from "react";
import { BRAND_LABELS, CAPABILITY_LABELS, AIRCRAFT_LABELS } from "../types";

export interface Filters {
  brands: string[];
  verifiedOnly: boolean;
  capabilities: string[];
  aircraftTypes: string[];
  garminTier: string;
}

interface Props {
  onChange: (filters: Filters) => void;
}

const ALL_BRANDS = Object.keys(BRAND_LABELS);
const ALL_CAPS = Object.keys(CAPABILITY_LABELS);
const ALL_AIRCRAFT = Object.keys(AIRCRAFT_LABELS);
const GARMIN_TIERS = ["platinum", "gold", "authorized"];

export default function FilterSidebar({ onChange }: Props) {
  const [filters, setFilters] = useState<Filters>({
    brands: [],
    verifiedOnly: false,
    capabilities: [],
    aircraftTypes: [],
    garminTier: "",
  });

  function update(partial: Partial<Filters>) {
    const next = { ...filters, ...partial };
    setFilters(next);
    onChange(next);
  }

  function toggleArray(key: "brands" | "capabilities" | "aircraftTypes", val: string) {
    const arr = filters[key];
    update({ [key]: arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val] });
  }

  return (
    <aside className="w-64 flex-shrink-0 space-y-6">
      <div>
        <h3 className="font-semibold text-gray-800 mb-2 text-sm uppercase tracking-wide">Brand Authorization</h3>
        <label className="flex items-center gap-2 text-sm text-gray-700 mb-2 cursor-pointer">
          <input
            type="checkbox"
            checked={filters.verifiedOnly}
            onChange={(e) => update({ verifiedOnly: e.target.checked })}
            className="accent-blue-600"
          />
          Verified dealers only
        </label>
        <div className="space-y-1">
          {ALL_BRANDS.map((b) => (
            <label key={b} className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.brands.includes(b)}
                onChange={() => toggleArray("brands", b)}
                className="accent-blue-600"
              />
              {BRAND_LABELS[b]}
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-gray-800 mb-2 text-sm uppercase tracking-wide">Garmin Tier</h3>
        <div className="space-y-1">
          {GARMIN_TIERS.map((tier) => (
            <label key={tier} className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer capitalize">
              <input
                type="radio"
                name="garmin_tier"
                checked={filters.garminTier === tier}
                onChange={() => update({ garminTier: tier })}
                className="accent-blue-600"
              />
              {tier}
            </label>
          ))}
          <label className="flex items-center gap-2 text-sm text-gray-500 cursor-pointer">
            <input
              type="radio"
              name="garmin_tier"
              checked={filters.garminTier === ""}
              onChange={() => update({ garminTier: "" })}
              className="accent-blue-600"
            />
            Any
          </label>
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-gray-800 mb-2 text-sm uppercase tracking-wide">Capabilities</h3>
        <div className="space-y-1">
          {ALL_CAPS.map((c) => (
            <label key={c} className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.capabilities.includes(c)}
                onChange={() => toggleArray("capabilities", c)}
                className="accent-blue-600"
              />
              {CAPABILITY_LABELS[c]}
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-gray-800 mb-2 text-sm uppercase tracking-wide">Aircraft Type</h3>
        <div className="space-y-1">
          {ALL_AIRCRAFT.map((a) => (
            <label key={a} className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.aircraftTypes.includes(a)}
                onChange={() => toggleArray("aircraftTypes", a)}
                className="accent-blue-600"
              />
              {AIRCRAFT_LABELS[a]}
            </label>
          ))}
        </div>
      </div>
    </aside>
  );
}
