"use client";

import { useQueries } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Skeleton } from "@/components/ui/skeleton";
import { WeatherIcon } from "@/components/WeatherIcon";
import { staggerContainer, fadeInUpItem } from "@/lib/animations";
import type { Weather, Coords } from "@/lib/domain/weather.types";

const POPULAR_CITIES = [
  { name: "Warszawa",  coords: { lat: 52.2297, lon: 21.0122 } },
  { name: "Kraków",    coords: { lat: 50.0647, lon: 19.9450 } },
  { name: "Gdańsk",    coords: { lat: 54.3520, lon: 18.6466 } },
  { name: "Wrocław",   coords: { lat: 51.1079, lon: 17.0385 } },
  { name: "Bydgoszcz", coords: { lat: 53.1235, lon: 18.0084 } },
  { name: "Poznań",    coords: { lat: 52.4064, lon: 16.9252 } },
] as const;

async function fetchCityWeather(lat: number, lon: number): Promise<Weather> {
  const res = await fetch(`/api/weather/current?lat=${lat}&lon=${lon}`);
  if (!res.ok) throw new Error("Failed");
  return res.json();
}

const baseCard = {
  background: "rgba(255, 255, 255, 0.5)",
  backdropFilter: "blur(10px)",
  WebkitBackdropFilter: "blur(10px)",
  boxShadow: "0 2px 8px rgba(0, 0, 0, 0.04)",
};

interface Props {
  onSelect: (name: string, coords: Coords) => void;
  compact?: boolean;
  className?: string;
}

export function PopularCities({ onSelect, compact, className }: Props) {
  const results = useQueries({
    queries: POPULAR_CITIES.map((city) => ({
      queryKey: ["weather", city.coords.lat, city.coords.lon],
      queryFn: () => fetchCityWeather(city.coords.lat, city.coords.lon),
      staleTime: 15 * 60 * 1000,
    })),
  });

  return (
    <div className={className}>
      <p className={`${compact ? "text-[10px]" : "text-xs"} uppercase tracking-widest mb-2 text-gray-400`}>
        Popularne miasta
      </p>
      <motion.div
        className={
          compact
            ? "grid grid-cols-3 sm:grid-cols-6 gap-1.5"
            : "grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6"
        }
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        {POPULAR_CITIES.map((city, i) => {
          const { data, isLoading } = results[i];
          const isBydgoszcz = city.name === "Bydgoszcz";

          return (
            <motion.div
              key={city.name}
              variants={fadeInUpItem}
              whileHover={{ scale: 1.06, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="cursor-pointer rounded-xl text-center"
              style={{
                ...baseCard,
                border: isBydgoszcz
                  ? "1.5px solid rgba(59, 130, 246, 0.3)"
                  : "1px solid rgba(255, 255, 255, 0.35)",
                padding: compact ? "6px 8px" : "10px 8px",
              }}
              onClick={() => onSelect(city.name, city.coords)}
            >
              <p className={`${compact ? "text-[11px]" : "text-sm"} font-semibold text-gray-700 truncate mb-1`}>
                {city.name}
              </p>

              {isLoading ? (
                <Skeleton className="h-4 w-10 rounded mx-auto" />
              ) : data ? (
                <div className="flex items-center justify-center gap-1">
                  <WeatherIcon iconCode={data.icon} size={compact ? 16 : 20} />
                  <span className={`${compact ? "text-sm" : "text-base"} font-bold text-gray-800`}>
                    {Math.round(data.temp)}°
                  </span>
                </div>
              ) : (
                <p className="text-xs text-gray-400">—</p>
              )}
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
