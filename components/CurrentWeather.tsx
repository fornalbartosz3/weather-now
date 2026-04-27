"use client";

import { motion } from "framer-motion";
import { Skeleton } from "@/components/ui/skeleton";
import { WeatherIcon } from "@/components/WeatherIcon";
import { fadeInUp } from "@/lib/animations";
import type { Weather } from "@/lib/domain/weather.types";

interface Props {
  weather: Weather | undefined;
  isLoading?: boolean;
  compact?: boolean;
}

const glassCard = {
  background: "rgba(255, 255, 255, 0.55)",
  backdropFilter: "blur(20px)",
  WebkitBackdropFilter: "blur(20px)",
  border: "1px solid rgba(255, 255, 255, 0.3)",
  boxShadow: "0 4px 24px rgba(0, 0, 0, 0.08)",
};

export function CurrentWeather({ weather, isLoading, compact }: Props) {
  if (isLoading) {
    return (
      <Skeleton
        className="w-full rounded-3xl"
        style={{ height: compact ? "140px" : "180px" }}
      />
    );
  }

  if (!weather) return null;

  return (
    <motion.div
      {...fadeInUp}
      className="w-full rounded-3xl"
      style={{ ...glassCard, padding: compact ? "16px 20px" : "24px 28px" }}
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <h2 className={`font-semibold text-gray-800 ${compact ? "text-base" : "text-xl"}`}>
            {weather.city}, {weather.country}
          </h2>
          <p className="text-sm text-gray-500 capitalize mt-0.5">{weather.description}</p>
        </div>
        <WeatherIcon iconCode={weather.icon} size={compact ? 44 : 52} />
      </div>

      <div className="flex items-baseline gap-3 mb-4">
        <span className={`font-bold text-gray-900 ${compact ? "text-4xl" : "text-5xl"}`}>
          {Math.round(weather.temp)}°C
        </span>
        <span className="text-sm text-gray-400">
          Odczuwalna {Math.round(weather.feelsLike)}°C
        </span>
      </div>

      <div className="grid grid-cols-3 divide-x divide-gray-200">
        {[
          { label: "Wilgotność", value: `${weather.humidity}%` },
          { label: "Wiatr", value: `${Math.round(weather.windSpeed * 3.6)} km/h` },
          { label: "Ciśnienie", value: `${weather.pressure} hPa` },
        ].map(({ label, value }) => (
          <div key={label} className="text-center px-2">
            <p className="text-[10px] uppercase tracking-wider text-gray-400 mb-0.5">{label}</p>
            <p className="text-sm font-semibold text-gray-700">{value}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
