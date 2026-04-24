"use client";

import { useQuery } from "@tanstack/react-query";
import type { Coords, Forecast } from "@/lib/domain/weather.types";

export function useForecast(coords: Coords | null) {
  return useQuery({
    queryKey: ["forecast", coords?.lat, coords?.lon],
    queryFn: async () => {
      const res = await fetch(
        `/api/weather/forecast?lat=${coords!.lat}&lon=${coords!.lon}`
      );
      if (!res.ok) throw new Error("Failed to fetch forecast");
      return res.json() as Promise<Forecast>;
    },
    enabled: !!coords,
    staleTime: 15 * 60 * 1000,
    refetchInterval: 15 * 60 * 1000,
  });
}
