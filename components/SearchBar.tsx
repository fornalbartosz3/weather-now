"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useCitySearch } from "@/lib/hooks/use-city-search";
import type { GeoResult } from "@/lib/domain/weather.types";

export function SearchBar() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const listRef = useRef<HTMLUListElement>(null);

  const { data: results, isLoading, isError } = useCitySearch(query);

  function handleSelect(result: GeoResult) {
    setQuery("");
    setOpen(false);
    router.push(
      `/forecast/${encodeURIComponent(result.name)}?lat=${result.coords.lat}&lon=${result.coords.lon}`
    );
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    const items = results ?? [];
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, items.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && activeIndex >= 0) {
      handleSelect(items[activeIndex]);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  }

  const showDropdown = open && query.length >= 2;

  return (
    <div className="relative w-full max-w-md">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          className="pl-9"
          placeholder="Wyszukaj miasto..."
          value={query}
          aria-label="Wyszukaj miasto"
          role="combobox"
          aria-expanded={showDropdown}
          aria-activedescendant={activeIndex >= 0 ? `city-option-${activeIndex}` : undefined}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
            setActiveIndex(-1);
          }}
          onKeyDown={handleKeyDown}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
        />
      </div>

      {showDropdown && (
        <ul
          ref={listRef}
          role="listbox"
          className="absolute z-50 mt-1 w-full rounded-md border bg-popover shadow-md"
        >
          {isLoading && (
            <li className="p-2 space-y-1">
              {[1, 2].map((i) => <Skeleton key={i} className="h-8" />)}
            </li>
          )}
          {isError && (
            <li className="p-3 text-sm text-destructive">Błąd wyszukiwania.</li>
          )}
          {!isLoading && !isError && results?.length === 0 && (
            <li className="p-3 text-sm text-muted-foreground">Brak wyników.</li>
          )}
          {results?.map((result, i) => (
            <li
              key={`${result.name}-${result.coords.lat}`}
              id={`city-option-${i}`}
              role="option"
              aria-selected={i === activeIndex}
              className={`cursor-pointer px-4 py-2 text-sm hover:bg-accent ${
                i === activeIndex ? "bg-accent" : ""
              }`}
              onMouseDown={() => handleSelect(result)}
            >
              {result.name}
              {result.state ? `, ${result.state}` : ""}, {result.country}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
