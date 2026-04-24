"use client";

import { useQuery } from "@tanstack/react-query";
import type { Coords, Weather } from "@/lib/domain/weather.types";

export function useWeather(coords: Coords | null) {
  return useQuery({
    queryKey: ["weather", coords?.lat, coords?.lon],
    queryFn: async () => {
      const res = await fetch(
        `/api/weather/current?lat=${coords!.lat}&lon=${coords!.lon}`
      );
      if (!res.ok) throw new Error("Failed to fetch weather");
      return res.json() as Promise<Weather>;
    },
    enabled: !!coords,
    staleTime: 5 * 60 * 1000,
    refetchInterval: 10 * 60 * 1000,
  });
}
