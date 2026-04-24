import { searchCity } from "../search-city";
import { FakeGeoAdapter } from "@/lib/adapters/fake-geo.adapter";

const geo = new FakeGeoAdapter();

test("returns results for 'Bydg'", async () => {
  const results = await searchCity("Bydg", geo);
  expect(results).toHaveLength(1);
  expect(results[0].name).toBe("Bydgoszcz");
});

test("returns empty array for query shorter than 2 chars", async () => {
  expect(await searchCity("B", geo)).toEqual([]);
  expect(await searchCity("", geo)).toEqual([]);
});

test("returns empty array for unknown city", async () => {
  const results = await searchCity("Tokio", geo);
  expect(results).toEqual([]);
});
