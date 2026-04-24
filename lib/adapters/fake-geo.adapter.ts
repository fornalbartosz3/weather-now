import type { Coords, GeoResult } from "@/lib/domain/weather.types";
import type { GeoPort } from "@/lib/ports/geo.port";

const CITIES: GeoResult[] = [
  { name: "Bydgoszcz", country: "PL", coords: { lat: 53.1235, lon: 18.0076 } },
  { name: "Warszawa", country: "PL", coords: { lat: 52.2298, lon: 21.0118 } },
  { name: "Kraków", country: "PL", coords: { lat: 50.0647, lon: 19.945 } },
  { name: "Gdańsk", country: "PL", coords: { lat: 54.352, lon: 18.6466 } },
];

export class FakeGeoAdapter implements GeoPort {
  async geocode(query: string): Promise<GeoResult[]> {
    return CITIES.filter((c) =>
      c.name.toLowerCase().includes(query.toLowerCase())
    );
  }

  async reverseGeocode(_coords: Coords): Promise<GeoResult> {
    return CITIES[0];
  }
}
