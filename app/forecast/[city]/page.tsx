"use client";

import Link from "next/link";
import { use } from "react";
import { ArrowLeft } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { CurrentWeather } from "@/components/CurrentWeather";
import { ForecastList } from "@/components/ForecastList";
import { useWeather } from "@/lib/hooks/use-weather";
import { useForecast } from "@/lib/hooks/use-forecast";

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
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8">
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Wróć do wyszukiwania
      </Link>

      <h1 className="text-2xl font-bold capitalize">{decodeURIComponent(city)}</h1>

      {weatherLoading && <Skeleton className="h-48 rounded-xl" />}
      {weather && <CurrentWeather weather={weather} />}

      <section>
        <h2 className="mb-3 text-lg font-semibold">Prognoza 5-dniowa</h2>
        <ForecastList forecast={forecast} loading={forecastLoading} />
      </section>
    </div>
  );
}
