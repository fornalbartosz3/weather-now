import type { GeoPort } from "@/lib/ports/geo.port";
import type { GeoResult } from "@/lib/domain/weather.types";

export async function searchCity(query: string, geo: GeoPort): Promise<GeoResult[]> {
  if (query.trim().length < 2) return [];
  return geo.geocode(query.trim());
}
