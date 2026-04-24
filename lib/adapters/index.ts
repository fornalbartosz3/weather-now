import { OpenWeatherAdapter } from "./openweather.adapter";
import { GeoAdapter } from "./geo.adapter";
import type { WeatherPort } from "@/lib/ports/weather.port";
import type { GeoPort } from "@/lib/ports/geo.port";

export function createWeatherAdapter(): WeatherPort {
  const apiKey = process.env.OPENWEATHER_API_KEY;
  if (!apiKey) throw new Error("Missing OPENWEATHER_API_KEY");
  return new OpenWeatherAdapter(apiKey);
}

export function createGeoAdapter(): GeoPort {
  const apiKey = process.env.OPENWEATHER_API_KEY;
  if (!apiKey) throw new Error("Missing OPENWEATHER_API_KEY");
  return new GeoAdapter(apiKey);
}
