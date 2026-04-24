import { z } from "zod";
import type { Weather, Forecast, GeoResult } from "./weather.types";

const currentWeatherSchema = z
  .object({
    name: z.string(),
    sys: z.object({ country: z.string() }),
    main: z.object({
      temp: z.number(),
      feels_like: z.number(),
      humidity: z.number(),
      pressure: z.number(),
    }),
    wind: z.object({ speed: z.number() }),
    weather: z.array(
      z.object({ description: z.string(), icon: z.string() })
    ),
    coord: z.object({ lat: z.number(), lon: z.number() }),
  })
  .transform((d): Weather => ({
    city: d.name,
    country: d.sys.country,
    temp: d.main.temp,
    feelsLike: d.main.feels_like,
    humidity: d.main.humidity,
    pressure: d.main.pressure,
    windSpeed: d.wind.speed,
    description: d.weather[0].description,
    icon: d.weather[0].icon,
    coords: { lat: d.coord.lat, lon: d.coord.lon },
  }));

const forecastItemSchema = z.object({
  dt_txt: z.string(),
  main: z.object({ temp_min: z.number(), temp_max: z.number() }),
  weather: z.array(z.object({ description: z.string(), icon: z.string() })),
});

const forecastSchema = z
  .object({
    city: z.object({ name: z.string(), country: z.string() }),
    list: z.array(forecastItemSchema),
  })
  .transform((d): Forecast => {
    const byDay = new Map<string, typeof d.list>();
    for (const item of d.list) {
      const day = item.dt_txt.slice(0, 10);
      if (!byDay.has(day)) byDay.set(day, []);
      byDay.get(day)!.push(item);
    }

    const days = Array.from(byDay.entries()).map(([date, items]) => {
      const noon = items.find((i) => i.dt_txt.includes("12:00")) ?? items[0];
      const tempMin = Math.min(...items.map((i) => i.main.temp_min));
      const tempMax = Math.max(...items.map((i) => i.main.temp_max));
      return {
        date,
        tempMin,
        tempMax,
        description: noon.weather[0].description,
        icon: noon.weather[0].icon,
      };
    });

    return { city: d.city.name, country: d.city.country, days };
  });

const geoResultsSchema = z
  .array(
    z.object({
      name: z.string(),
      country: z.string(),
      state: z.string().optional(),
      lat: z.number(),
      lon: z.number(),
    })
  )
  .transform((items): GeoResult[] =>
    items.map((i) => ({
      name: i.name,
      country: i.country,
      state: i.state,
      coords: { lat: i.lat, lon: i.lon },
    }))
  );

export function parseCurrentWeather(raw: unknown): Weather {
  return currentWeatherSchema.parse(raw);
}

export function parseForecast(raw: unknown): Forecast {
  return forecastSchema.parse(raw);
}

export function parseGeoResults(raw: unknown): GeoResult[] {
  return geoResultsSchema.parse(raw);
}
