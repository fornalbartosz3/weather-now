import { render, screen } from "@testing-library/react";
import { CurrentWeather } from "@/components/CurrentWeather";
import type { Weather } from "@/lib/domain/weather.types";

const weather: Weather = {
  city: "Bydgoszcz",
  country: "PL",
  temp: 18.4,
  feelsLike: 17.1,
  humidity: 65,
  pressure: 1013,
  windSpeed: 3.5,
  description: "częściowe zachmurzenie",
  icon: "02d",
  coords: { lat: 53.12, lon: 18.0 },
};

test("renderuje temperaturę i miasto", () => {
  render(<CurrentWeather weather={weather} />);
  expect(screen.getByText("18°C")).toBeInTheDocument();
  expect(screen.getByText(/Bydgoszcz/)).toBeInTheDocument();
});

test("renderuje szczegóły pogody", () => {
  render(<CurrentWeather weather={weather} />);
  expect(screen.getByText("65%")).toBeInTheDocument();
  // windSpeed 3.5 m/s → 3.5 * 3.6 = 12.6 → rounded = 13 km/h
  expect(screen.getByText("13 km/h")).toBeInTheDocument();
});
