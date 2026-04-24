"use client";

import { useQuery } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import type { GeoResult } from "@/lib/domain/weather.types";

export function useCitySearch(query: string) {
  const [debouncedQuery, setDebouncedQuery] = useState(query);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), 300);
    return () => clearTimeout(timer);
  }, [query]);

  return useQuery({
    queryKey: ["city-search", debouncedQuery],
    queryFn: async () => {
      const res = await fetch(
        `/api/geo/search?q=${encodeURIComponent(debouncedQuery)}`
      );
      if (!res.ok) throw new Error("Failed to search cities");
      return res.json() as Promise<GeoResult[]>;
    },
    enabled: debouncedQuery.length >= 2,
    staleTime: 60 * 1000,
  });
}
