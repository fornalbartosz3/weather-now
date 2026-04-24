"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { WeatherDetails } from "@/components/WeatherDetails";
import type { Weather } from "@/lib/domain/weather.types";

interface Props {
  weather: Weather;
}

export function CurrentWeather({ weather }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Card className="bg-white/80 dark:bg-zinc-900/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-xl">
            {weather.city}, {weather.country}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <Image
              src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
              alt={weather.description}
              width={64}
              height={64}
            />
            <div>
              <p className="text-5xl font-bold">{Math.round(weather.temp)}°C</p>
              <p className="capitalize text-muted-foreground">{weather.description}</p>
            </div>
          </div>
          <WeatherDetails weather={weather} />
        </CardContent>
      </Card>
    </motion.div>
  );
}
