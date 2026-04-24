import type { WeatherPort } from "@/lib/ports/weather.port";
import type { Coords, Forecast } from "@/lib/domain/weather.types";

export async function getForecast(coords: Coords, weather: WeatherPort): Promise<Forecast> {
  return weather.getForecast(coords);
}
