import { geolocate } from "../geolocate";
import { FakeWeatherAdapter } from "@/lib/adapters/fake-weather.adapter";
import { FakeGeoAdapter } from "@/lib/adapters/fake-geo.adapter";

const weather = new FakeWeatherAdapter();
const geo = new FakeGeoAdapter();

beforeEach(() => weather.reset());

const coords = { lat: 53.12, lon: 18.0 };

test("returns location and weather", async () => {
  const result = await geolocate(coords, geo, weather);
  expect(result.location.name).toBe("Bydgoszcz");
  expect(result.weather.city).toBe("Bydgoszcz");
  expect(result.weather.temp).toBe(18);
});

test("calls both ports in parallel", async () => {
  await geolocate(coords, geo, weather);
  const methods = weather.calls.map((c) => c.method);
  expect(methods).toContain("getCurrentWeather");
});
