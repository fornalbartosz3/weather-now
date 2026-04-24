import { SearchBar } from "@/components/SearchBar";
import { GeolocationButton } from "@/components/GeolocationButton";

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center gap-8 px-4 py-20">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">WeatherNow</h1>
        <p className="mt-2 text-muted-foreground">Sprawdź aktualną pogodę w swoim mieście</p>
      </div>
      <SearchBar />
      <GeolocationButton />
    </div>
  );
}
