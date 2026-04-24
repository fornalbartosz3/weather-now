"use client";

import { useState, useCallback } from "react";
import type { Coords } from "@/lib/domain/weather.types";

interface GeolocationState {
  coords: Coords | null;
  loading: boolean;
  error: string | null;
}

export function useGeolocation() {
  const [state, setState] = useState<GeolocationState>({
    coords: null,
    loading: false,
    error: null,
  });

  const requestLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setState((s) => ({ ...s, error: "Geolokalizacja nie jest wspierana przez Twoją przeglądarkę." }));
      return;
    }

    setState({ coords: null, loading: true, error: null });

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setState({
          coords: { lat: pos.coords.latitude, lon: pos.coords.longitude },
          loading: false,
          error: null,
        });
      },
      (err) => {
        const messages: Record<number, string> = {
          1: "Dostęp do lokalizacji został zablokowany. Zmień uprawnienia w przeglądarce.",
          2: "Nie udało się uzyskać lokalizacji.",
          3: "Przekroczono czas oczekiwania na lokalizację.",
        };
        setState({
          coords: null,
          loading: false,
          error: messages[err.code] ?? "Nieznany błąd lokalizacji.",
        });
      },
      { timeout: 10000, maximumAge: 60000 }
    );
  }, []);

  return { ...state, requestLocation };
}
