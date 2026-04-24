"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { MapPin, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useGeolocation } from "@/lib/hooks/use-geolocation";
import { useWeather } from "@/lib/hooks/use-weather";

export function GeolocationButton() {
  const router = useRouter();
  const { coords, loading, error, requestLocation } = useGeolocation();
  const { data: weather } = useWeather(coords);

  useEffect(() => {
    if (weather) {
      router.push(
        `/forecast/${encodeURIComponent(weather.city)}?lat=${coords!.lat}&lon=${coords!.lon}`
      );
    }
  }, [weather, coords, router]);

  return (
    <div className="flex flex-col items-center gap-2">
      <Button variant="outline" onClick={requestLocation} disabled={loading}>
        {loading ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <MapPin className="mr-2 h-4 w-4" />
        )}
        Użyj mojej lokalizacji
      </Button>
      {error && <p className="text-sm text-destructive text-center max-w-xs">{error}</p>}
    </div>
  );
}
