import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getWeatherCode(icon: string): number {
  const map: Record<string, number> = {
    "01": 800,
    "02": 801,
    "03": 802,
    "04": 804,
    "09": 521,
    "10": 500,
    "11": 200,
    "13": 601,
    "50": 741,
  };
  return map[icon.slice(0, 2)] ?? 800;
}
