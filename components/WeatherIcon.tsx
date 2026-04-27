"use client";

interface WeatherIconProps {
  iconCode: string;
  size?: number;
}

const iconMap: Record<string, { emoji: string; label: string }> = {
  "01d": { emoji: "☀️", label: "Słonecznie" },
  "01n": { emoji: "🌙", label: "Bezchmurnie" },
  "02d": { emoji: "⛅", label: "Częściowe zachmurzenie" },
  "02n": { emoji: "☁️", label: "Częściowe zachmurzenie" },
  "03d": { emoji: "☁️", label: "Pochmurno" },
  "03n": { emoji: "☁️", label: "Pochmurno" },
  "04d": { emoji: "☁️", label: "Zachmurzenie duże" },
  "04n": { emoji: "☁️", label: "Zachmurzenie duże" },
  "09d": { emoji: "🌧️", label: "Przelotny deszcz" },
  "09n": { emoji: "🌧️", label: "Przelotny deszcz" },
  "10d": { emoji: "🌦️", label: "Deszcz" },
  "10n": { emoji: "🌧️", label: "Deszcz" },
  "11d": { emoji: "⛈️", label: "Burza" },
  "11n": { emoji: "⛈️", label: "Burza" },
  "13d": { emoji: "🌨️", label: "Śnieg" },
  "13n": { emoji: "🌨️", label: "Śnieg" },
  "50d": { emoji: "🌫️", label: "Mgła" },
  "50n": { emoji: "🌫️", label: "Mgła" },
};

export function WeatherIcon({ iconCode, size = 40 }: WeatherIconProps) {
  const icon = iconMap[iconCode] ?? iconMap["01d"];
  return (
    <span
      role="img"
      aria-label={icon.label}
      style={{ fontSize: `${size}px`, lineHeight: 1 }}
    >
      {icon.emoji}
    </span>
  );
}
