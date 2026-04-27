"use client";

import { use } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Skeleton } from "@/components/ui/skeleton";
import { CurrentWeather } from "@/components/CurrentWeather";
import { ForecastList } from "@/components/ForecastList";
import { WeatherBackground } from "@/components/WeatherBackground";
import { useWeather } from "@/lib/hooks/use-weather";
import { useForecast } from "@/lib/hooks/use-forecast";
import { fadeInUp } from "@/lib/animations";

interface Props {
  params: Promise<{ city: string }>;
  searchParams: Promise<{ lat?: string; lon?: string }>;
}

export default function ForecastPage({ params, searchParams }: Props) {
  const { city } = use(params);
  const { lat, lon } = use(searchParams);

  const coords =
    lat && lon ? { lat: parseFloat(lat), lon: parseFloat(lon) } : null;

  const { data: weather, isLoading: weatherLoading } = useWeather(coords);
  const { data: forecast, isLoading: forecastLoading } = useForecast(coords);

  return (
    <>
      <WeatherBackground icon={weather?.icon} />
      <AnimatePresence mode="wait">
        <motion.div
          key={city}
          className="mx-auto max-w-5xl space-y-6 px-4 pt-20 pb-10"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div {...fadeInUp}>
            <Link
              href="/"
              className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Wróć do wyszukiwania
            </Link>
          </motion.div>

          <motion.h1 className="text-2xl font-bold capitalize drop-shadow-sm" {...fadeInUp}>
            {decodeURIComponent(city)}
          </motion.h1>

          {weatherLoading && <Skeleton className="h-48 rounded-2xl" />}
          {weather && <CurrentWeather weather={weather} />}

          <section>
            <motion.h2 className="mb-3 text-lg font-semibold drop-shadow-sm" {...fadeInUp}>
              Prognoza 5-dniowa
            </motion.h2>
            <ForecastList forecast={forecast} isLoading={forecastLoading} />
          </section>
        </motion.div>
      </AnimatePresence>
    </>
  );
}
