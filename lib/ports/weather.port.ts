import type { Coords, Weather, Forecast } from "@/lib/domain/weather.types";

export interface WeatherPort {
  getCurrentWeather(coords: Coords): Promise<Weather>;
  getForecast(coords: Coords): Promise<Forecast>;
}
