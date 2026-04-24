"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { ForecastCard } from "@/components/ForecastCard";
import type { Forecast } from "@/lib/domain/weather.types";

interface Props {
  forecast: Forecast | undefined;
  loading: boolean;
}

export function ForecastList({ forecast, loading }: Props) {
  if (loading) {
    return (
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-32 rounded-xl" />
        ))}
      </div>
    );
  }

  if (!forecast) return null;

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {forecast.days.map((day) => (
        <ForecastCard key={day.date} day={day} />
      ))}
    </div>
  );
}
