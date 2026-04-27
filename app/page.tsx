"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AnimatedSky } from "@/components/AnimatedSky";
import { SearchBar } from "@/components/SearchBar";
import { GeolocationButton } from "@/components/GeolocationButton";
import { CurrentWeather } from "@/components/CurrentWeather";
import { ForecastList } from "@/components/ForecastList";
import { PopularCities } from "@/components/PopularCities";
import { LocalWeatherBanner } from "@/components/LocalWeatherBanner";
import { useWeather } from "@/lib/hooks/use-weather";
import { useForecast } from "@/lib/hooks/use-forecast";
import { getWeatherCode } from "@/lib/utils";
import { useGlassStyles } from "@/lib/hooks/use-glass-styles";
import type { Coords } from "@/lib/domain/weather.types";

export default function HomePage() {
  const [selectedCity, setSelectedCity] = useState<string | null>(null);
  const [selectedCoords, setSelectedCoords] = useState<Coords | null>(null);
  const glass = useGlassStyles();

  const { data: weather, isLoading: weatherLoading } = useWeather(selectedCoords);
  const { data: forecast, isLoading: forecastLoading } = useForecast(selectedCoords);

  const hasCity = !!selectedCoords;
  const weatherCode = weather?.icon ? getWeatherCode(weather.icon) : undefined;

  function handleCitySelect(name: string, coords: Coords) {
    setSelectedCity(name);
    setSelectedCoords(coords);
  }

  function handleClear() {
    setSelectedCity(null);
    setSelectedCoords(null);
  }

  return (
    <>
      <AnimatedSky weatherCode={weatherCode} />

      <div className="h-screen flex flex-col overflow-hidden">
        <main className="flex-1 flex flex-col items-center justify-center px-4 pt-14 pb-2 overflow-hidden">
          <AnimatePresence mode="wait">
            {!hasCity ? (
              <motion.div
                key="initial"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -20, transition: { duration: 0.3 } }}
                className="flex flex-col items-center justify-center w-full max-w-lg"
              >
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                  className="text-xs uppercase tracking-[3px] mb-2"
                  style={{ color: glass.isDark ? "rgba(255,255,255,0.4)" : "rgba(0,0,0,0.35)" }}
                >
                  Sprawdź pogodę
                </motion.p>

                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                  className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight mb-2 drop-shadow-sm"
                  style={{ color: glass.textPrimary }}
                >
                  WeatherNow
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6, duration: 0.6 }}
                  className="text-sm mb-6"
                  style={{ color: glass.isDark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.4)" }}
                >
                  Aktualna pogoda i prognoza 5-dniowa
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.6 }}
                  className="w-full mb-3"
                >
                  <SearchBar onSelect={handleCitySelect} className="w-full" />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.0, duration: 0.6 }}
                  className="mb-6"
                >
                  <GeolocationButton onLocate={handleCitySelect} />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2, duration: 0.6 }}
                  className="w-full"
                >
                  <PopularCities onSelect={handleCitySelect} className="w-full" />
                </motion.div>
              </motion.div>
            ) : (
              <motion.div
                key="results"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex flex-col w-full max-w-2xl gap-3"
              >
                <SearchBar
                  onSelect={handleCitySelect}
                  onClear={handleClear}
                  initialValue={selectedCity}
                  className="w-full max-w-md self-center"
                />

                <CurrentWeather
                  weather={weather}
                  isLoading={weatherLoading}
                  compact
                />

                <ForecastList
                  forecast={forecast}
                  isLoading={forecastLoading}
                  compact
                />

                <PopularCities
                  onSelect={handleCitySelect}
                  compact
                  className="w-full mt-auto"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <LocalWeatherBanner onSelect={handleCitySelect} />
      </div>
    </>
  );
}
