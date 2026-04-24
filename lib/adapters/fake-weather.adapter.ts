import type { Coords, Weather, Forecast } from "@/lib/domain/weather.types";
import type { WeatherPort } from "@/lib/ports/weather.port";

export class FakeWeatherAdapter implements WeatherPort {
  calls: Array<{ method: string; args: unknown[] }> = [];

  reset() {
    this.calls = [];
  }

  async getCurrentWeather(coords: Coords): Promise<Weather> {
    this.calls.push({ method: "getCurrentWeather", args: [coords] });
    return {
      city: "Bydgoszcz",
      country: "PL",
      temp: 18,
      feelsLike: 17,
      humidity: 65,
      pressure: 1013,
      windSpeed: 3.5,
      description: "częściowe zachmurzenie",
      icon: "02d",
      coords,
    };
  }

  async getForecast(coords: Coords): Promise<Forecast> {
    this.calls.push({ method: "getForecast", args: [coords] });
    const days = Array.from({ length: 5 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() + i);
      return {
        date: d.toISOString().slice(0, 10),
        tempMin: 12 + i,
        tempMax: 20 + i,
        description: "częściowe zachmurzenie",
        icon: "02d",
      };
    });
    return { city: "Bydgoszcz", country: "PL", days };
  }
}
