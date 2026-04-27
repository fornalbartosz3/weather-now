"use client";

import { useState, useRef, useEffect } from "react";
import { Search, RefreshCw, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Skeleton } from "@/components/ui/skeleton";
import { useCitySearch } from "@/lib/hooks/use-city-search";
import type { GeoResult, Coords } from "@/lib/domain/weather.types";

interface Props {
  onSelect: (name: string, coords: Coords) => void;
  onClear?: () => void;
  initialValue?: string | null;
  className?: string;
}

const inputWrapper = {
  background: "rgba(255, 255, 255, 0.55)",
  border: "1px solid rgba(255, 255, 255, 0.4)",
  borderRadius: "12px",
  backdropFilter: "blur(12px)",
  WebkitBackdropFilter: "blur(12px)",
  boxShadow: "0 2px 12px rgba(0, 0, 0, 0.06)",
};

const dropdownStyle = {
  background: "rgba(255, 255, 255, 0.85)",
  backdropFilter: "blur(16px)",
  WebkitBackdropFilter: "blur(16px)",
  border: "1px solid rgba(255, 255, 255, 0.5)",
  borderRadius: "12px",
  boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
};

export function SearchBar({ onSelect, onClear, initialValue, className }: Props) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [isFocused, setIsFocused] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setQuery("");
    setOpen(false);
    setActiveIndex(-1);
  }, [initialValue]);

  const { data: results, isLoading, isError, refetch } = useCitySearch(query);

  function handleSelect(result: GeoResult) {
    setQuery("");
    setOpen(false);
    onSelect(result.name, result.coords);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    const items = results ?? [];
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, items.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (activeIndex >= 0) {
        handleSelect(items[activeIndex]);
      } else if (items.length > 0) {
        handleSelect(items[0]);
      }
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  }

  const isShowingSelected = !!initialValue && !query && !isFocused;
  const displayValue = isShowingSelected ? initialValue : query;
  const showDropdown = open && query.length >= 2;

  return (
    <div className={`relative w-full ${className ?? ""}`}>
      <div className="relative flex items-center" style={inputWrapper}>
        <Search className="absolute left-3 h-4 w-4 shrink-0 text-gray-400" />
        <input
          className="w-full bg-transparent outline-none text-sm text-gray-800 placeholder:text-gray-400"
          style={{ padding: "10px 36px 10px 36px" }}
          placeholder="Wyszukaj miasto..."
          value={displayValue}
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
          onFocus={() => { setIsFocused(true); setOpen(true); }}
          onBlur={() => { setIsFocused(false); setTimeout(() => setOpen(false), 150); }}
        />
        {isShowingSelected && onClear && (
          <button
            onClick={onClear}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            aria-label="Wyczyść wyszukiwanie"
          >
            <X size={16} />
          </button>
        )}
      </div>

      <AnimatePresence>
        {showDropdown && (
          <motion.div
            ref={listRef}
            role="listbox"
            className="absolute z-50 mt-2 w-full overflow-hidden"
            style={dropdownStyle}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
          >
            {isLoading && (
              <div className="p-2 space-y-1">
                {[1, 2].map((i) => <Skeleton key={i} className="h-8 rounded-lg" />)}
              </div>
            )}
            {isError && (
              <div className="p-3 space-y-1">
                <p className="text-sm text-red-500 flex items-center gap-1">
                  <span>&#10060;</span> Nie udało się wyszukać miasta
                </p>
                <button
                  className="flex items-center gap-1 text-xs text-gray-400 underline mt-1"
                  onClick={() => refetch()}
                >
                  <RefreshCw className="h-3 w-3" /> Spróbuj ponownie
                </button>
              </div>
            )}
            {!isLoading && !isError && results?.length === 0 && (
              <div className="p-3 text-sm text-gray-500">Brak wyników.</div>
            )}
            {results?.map((result, i) => (
              <motion.div
                key={`${result.name}-${result.coords.lat}-${result.coords.lon}-${i}`}
                id={`city-option-${i}`}
                role="option"
                aria-selected={i === activeIndex}
                className="cursor-pointer px-4 py-2 text-sm text-gray-700"
                style={{
                  background: i === activeIndex ? "rgba(0,0,0,0.04)" : "transparent",
                }}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ x: 4, background: "rgba(0,0,0,0.04)" }}
                onMouseDown={() => handleSelect(result)}
              >
                {result.name}
                {result.state ? `, ${result.state}` : ""}, {result.country}
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
