"use client";

import { seasonForMonth } from "@/data/kb";
import { useCurrentMonth } from "@/lib/useCurrentMonth";

export default function SeasonBanner({ dark = false }: { dark?: boolean }) {
  const month = useCurrentMonth();
  const season = seasonForMonth(month);

  const pill = dark
    ? "border border-white/25 bg-white/10 text-white backdrop-blur-sm"
    : "border border-clay-100 bg-clay-50 text-clay-700";

  const icon =
    season.name === "summer"
      ? "☀️"
      : season.name === "monsoon"
        ? "🌧️"
        : season.name === "winter"
          ? "❄️"
          : "🍂";
  return (
    <p className={`mt-6 inline-block rounded-full px-4 py-1.5 text-sm font-medium ${pill}`}>
      {icon} {season.name} care active: {season.watering}
    </p>
  );
}
