import { Droplets, Wind, Gauge, Thermometer } from "lucide-react";
import type { Weather } from "@/lib/domain/weather.types";

interface Props {
  weather: Weather;
}

export function WeatherDetails({ weather }: Props) {
  const items = [
    { icon: Thermometer, label: "Odczuwalna", value: `${Math.round(weather.feelsLike)}°C` },
    { icon: Droplets, label: "Wilgotność", value: `${weather.humidity}%` },
    { icon: Wind, label: "Wiatr", value: `${weather.windSpeed} m/s` },
    { icon: Gauge, label: "Ciśnienie", value: `${weather.pressure} hPa` },
  ];

  return (
    <div className="grid grid-cols-2 gap-3">
      {items.map(({ icon: Icon, label, value }) => (
        <div key={label} className="flex items-center gap-2 rounded-lg bg-muted/50 p-3">
          <Icon className="h-4 w-4 text-muted-foreground shrink-0" />
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground">{label}</p>
            <p className="text-sm font-medium">{value}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
