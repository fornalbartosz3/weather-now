import type { Coords, Weather, Forecast } from "@/lib/domain/weather.types";
import { parseCurrentWeather, parseForecast } from "@/lib/domain/weather.schema";
import type { WeatherPort } from "@/lib/ports/weather.port";

const BASE = "https://api.openweathermap.org/data/2.5";

export class OpenWeatherAdapter implements WeatherPort {
  constructor(private readonly apiKey: string) {}

  async getCurrentWeather(coords: Coords): Promise<Weather> {
    const url = `${BASE}/weather?lat=${coords.lat}&lon=${coords.lon}&appid=${this.apiKey}&units=metric&lang=pl`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`OpenWeather error: ${res.status} ${res.statusText}`);
    return parseCurrentWeather(await res.json());
  }

  async getForecast(coords: Coords): Promise<Forecast> {
    const url = `${BASE}/forecast?lat=${coords.lat}&lon=${coords.lon}&appid=${this.apiKey}&units=metric&lang=pl`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`OpenWeather error: ${res.status} ${res.statusText}`);
    return parseForecast(await res.json());
  }
}
