import type { GeoPort } from "@/lib/ports/geo.port";
import type { WeatherPort } from "@/lib/ports/weather.port";
import type { Coords, GeoResult, Weather } from "@/lib/domain/weather.types";

export async function geolocate(
  coords: Coords,
  geo: GeoPort,
  weather: WeatherPort
): Promise<{ location: GeoResult; weather: Weather }> {
  const [location, currentWeather] = await Promise.all([
    geo.reverseGeocode(coords),
    weather.getCurrentWeather(coords),
  ]);
  return { location, weather: currentWeather };
}
