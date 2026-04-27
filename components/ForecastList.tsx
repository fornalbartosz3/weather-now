"use client";

import { motion } from "framer-motion";
import { Skeleton } from "@/components/ui/skeleton";
import { ForecastCard } from "@/components/ForecastCard";
import { WeatherIcon } from "@/components/WeatherIcon";
import { staggerContainer, fadeInUpItem } from "@/lib/animations";
import type { Forecast } from "@/lib/domain/weather.types";

interface Props {
  forecast: Forecast | undefined;
  isLoading: boolean;
  compact?: boolean;
}

function formatDay(iso: string) {
  return new Date(iso).toLocaleDateString("pl-PL", { weekday: "short" });
}

const compactCard = {
  background: "rgba(255, 255, 255, 0.65)",
  backdropFilter: "blur(12px)",
  WebkitBackdropFilter: "blur(12px)",
  border: "1px solid rgba(255, 255, 255, 0.4)",
  boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
};

export function ForecastList({ forecast, isLoading, compact }: Props) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-5 gap-2 w-full">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className={compact ? "h-20 rounded-xl" : "h-32 rounded-2xl"} />
        ))}
      </div>
    );
  }

  if (!forecast) return null;

  const days = forecast.days.slice(0, 5);

  if (compact) {
    return (
      <motion.div
        className="grid grid-cols-5 gap-2 w-full"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        {days.map((day) => (
          <motion.div
            key={day.date}
            variants={fadeInUpItem}
            className="flex flex-col items-center rounded-xl py-2 px-1"
            style={compactCard}
          >
            <p className="text-[10px] sm:text-xs text-gray-500 mb-1 capitalize">
              {formatDay(day.date)}
            </p>
            <WeatherIcon iconCode={day.icon} size={28} />
            <p className="text-xs sm:text-sm font-semibold text-gray-800 mt-1">
              {Math.round(day.tempMax)}°
            </p>
            <p className="text-[10px] text-gray-400">{Math.round(day.tempMin)}°</p>
          </motion.div>
        ))}
      </motion.div>
    );
  }

  return (
    <motion.div
      className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
      variants={staggerContainer}
      initial="initial"
      animate="animate"
    >
      {days.map((day) => (
        <motion.div key={day.date} variants={fadeInUpItem}>
          <ForecastCard day={day} />
        </motion.div>
      ))}
    </motion.div>
  );
}
