import type { Coords, GeoResult } from "@/lib/domain/weather.types";
import { parseGeoResults } from "@/lib/domain/weather.schema";
import type { GeoPort } from "@/lib/ports/geo.port";

const BASE = "https://api.openweathermap.org/geo/1.0";

export class GeoAdapter implements GeoPort {
  constructor(private readonly apiKey: string) {}

  async geocode(query: string): Promise<GeoResult[]> {
    const url = `${BASE}/direct?q=${encodeURIComponent(query)}&limit=5&appid=${this.apiKey}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Geo error: ${res.status} ${res.statusText}`);
    return parseGeoResults(await res.json());
  }

  async reverseGeocode(coords: Coords): Promise<GeoResult> {
    const url = `${BASE}/reverse?lat=${coords.lat}&lon=${coords.lon}&limit=1&appid=${this.apiKey}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Geo error: ${res.status} ${res.statusText}`);
    const results = parseGeoResults(await res.json());
    if (results.length === 0) throw new Error("No location found for coords");
    return results[0];
  }
}
