import { getForecast } from "../get-forecast";
import { FakeWeatherAdapter } from "@/lib/adapters/fake-weather.adapter";

const weather = new FakeWeatherAdapter();

beforeEach(() => weather.reset());

test("returns Forecast with 5 days", async () => {
  const forecast = await getForecast({ lat: 53.12, lon: 18.0 }, weather);
  expect(forecast.days).toHaveLength(5);
});

test("forecast contains city and country", async () => {
  const forecast = await getForecast({ lat: 53.12, lon: 18.0 }, weather);
  expect(forecast.city).toBe("Bydgoszcz");
  expect(forecast.country).toBe("PL");
});
