"use client";

import { motion } from "framer-motion";
import { WeatherIcon } from "@/components/WeatherIcon";
import type { ForecastDay } from "@/lib/domain/weather.types";

function formatDay(iso: string) {
  return new Date(iso).toLocaleDateString("pl-PL", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

export function ForecastCard({ day }: { day: ForecastDay }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -3 }}
      whileTap={{ scale: 0.97 }}
      className="rounded-2xl p-3 text-center"
      style={{
        background: "rgba(255, 255, 255, 0.65)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        border: "1px solid rgba(255, 255, 255, 0.4)",
        boxShadow: "0 2px 12px rgba(0, 0, 0, 0.06)",
      }}
    >
      <p className="text-xs font-medium text-gray-500 mb-1">{formatDay(day.date)}</p>
      <WeatherIcon iconCode={day.icon} size={32} />
      <p className="text-lg font-semibold text-gray-800 mt-1">{Math.round(day.tempMax)}°</p>
      <p className="text-xs text-gray-400">{Math.round(day.tempMin)}°</p>
    </motion.div>
  );
}
