"use client";

import { useState, useEffect } from "react";
import { MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { useWeather } from "@/lib/hooks/use-weather";
import type { Coords } from "@/lib/domain/weather.types";

interface Props {
  onSelect: (name: string, coords: Coords) => void;
}

export function LocalWeatherBanner({ onSelect }: Props) {
  const [coords, setCoords] = useState<Coords | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!navigator.permissions) return;
    navigator.permissions
      .query({ name: "geolocation" })
      .then((result) => {
        if (result.state === "granted") {
          navigator.geolocation.getCurrentPosition(
            (pos) => {
              setCoords({ lat: pos.coords.latitude, lon: pos.coords.longitude });
              setReady(true);
            },
            () => {}
          );
        }
      })
      .catch(() => {});
  }, []);

  const { data: weather } = useWeather(coords);

  if (!ready || !weather) return null;

  return (
    <motion.div
      className="cursor-pointer shrink-0"
      style={{
        borderTop: "1px solid rgba(255, 255, 255, 0.2)",
        background: "rgba(255, 255, 255, 0.15)",
        height: "36px",
      }}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.5, duration: 0.6 }}
      whileHover={{ background: "rgba(255, 255, 255, 0.25)" }}
      onClick={() => onSelect(weather.city, coords!)}
    >
      <div className="h-full flex items-center justify-center gap-2 px-4">
        <MapPin className="h-3 w-3 shrink-0 text-gray-500" />
        <p className="text-[11px] text-gray-600">
          {weather.city} · {Math.round(weather.temp)}°C ·{" "}
          <span className="capitalize">{weather.description}</span>
        </p>
      </div>
    </motion.div>
  );
}
