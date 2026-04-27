"use client";

import { useEffect } from "react";
import { MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { useGeolocation } from "@/lib/hooks/use-geolocation";
import { useWeather } from "@/lib/hooks/use-weather";
import type { Coords } from "@/lib/domain/weather.types";

interface Props {
  onLocate: (name: string, coords: Coords) => void;
}

export function GeolocationButton({ onLocate }: Props) {
  const { coords, loading, error, requestLocation } = useGeolocation();
  const { data: weather } = useWeather(coords);

  useEffect(() => {
    if (weather && coords) {
      onLocate(weather.city, coords);
    }
  }, [weather, coords, onLocate]);

  return (
    <div className="flex flex-col items-center gap-2">
      <motion.button
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        onClick={requestLocation}
        disabled={loading}
        className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium disabled:opacity-50"
        style={{
          background: "rgba(255, 255, 255, 0.4)",
          backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)",
          border: "1px solid rgba(255, 255, 255, 0.3)",
          color: "#4b5563",
        }}
      >
        {loading ? (
          <motion.span
            animate={{ scale: [1, 1.25, 1] }}
            transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <MapPin size={14} />
          </motion.span>
        ) : (
          <MapPin size={14} />
        )}
        Użyj mojej lokalizacji
      </motion.button>
      {error && (
        <p className="text-sm text-red-500 text-center max-w-xs">{error}</p>
      )}
    </div>
  );
}
