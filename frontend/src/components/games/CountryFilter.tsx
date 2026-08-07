"use client";

import { countryFlag } from "@/lib/countries";

export interface CountryOption {
  code: string;
  name: string;
}

interface CountryFilterProps {
  countries: CountryOption[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export function CountryFilter({
  countries,
  value,
  onChange,
  className,
}: CountryFilterProps) {
  return (
    <select
      aria-label="Filter by country"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={
        className ??
        "h-10 rounded-lg border border-input bg-surface px-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      }
    >
      <option value="">All countries</option>
      {countries.map((country) => (
        <option key={country.code} value={country.code}>
          {countryFlag(country.code)} {country.name}
        </option>
      ))}
    </select>
  );
}
