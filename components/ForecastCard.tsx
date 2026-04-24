"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import type { ForecastDay } from "@/lib/domain/weather.types";

interface Props {
  day: ForecastDay;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("pl-PL", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

export function ForecastCard({ day }: Props) {
  return (
    <motion.div whileHover={{ scale: 1.03 }} transition={{ type: "spring", stiffness: 300 }}>
      <Card className="bg-white/80 dark:bg-zinc-900/80 backdrop-blur-sm text-center">
        <CardContent className="p-3 flex flex-col items-center gap-1">
          <p className="text-xs text-muted-foreground capitalize">{formatDate(day.date)}</p>
          <Image
            src={`https://openweathermap.org/img/wn/${day.icon}@2x.png`}
            alt={day.description}
            width={48}
            height={48}
          />
          <p className="text-xs capitalize text-muted-foreground">{day.description}</p>
          <p className="text-sm font-medium">
            {Math.round(day.tempMax)}° / {Math.round(day.tempMin)}°
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
}
