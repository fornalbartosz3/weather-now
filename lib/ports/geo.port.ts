import type { Coords, GeoResult } from "@/lib/domain/weather.types";

export interface GeoPort {
  geocode(query: string): Promise<GeoResult[]>;
  reverseGeocode(coords: Coords): Promise<GeoResult>;
}
