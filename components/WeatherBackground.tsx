"use client";

import { useMemo } from "react";

interface Props {
  icon?: string;
}

interface Theme {
  gradient: string;
  type: "rain" | "snow" | "lightning" | "clouds" | "fog" | "sun" | "none";
  count: number;
}

// Deterministic value in [0, range) based on particle index + salt
const det = (i: number, range: number, salt = 0) =>
  ((i * 73 + salt * 17) % range);

function getTheme(icon?: string): Theme {
  if (!icon) {
    return { gradient: "var(--weather-default-gradient)", type: "none", count: 0 };
  }

  const code = icon.slice(0, 2);
  const isNight = icon.endsWith("n");

  switch (code) {
    case "01":
      return {
        gradient: isNight
          ? "linear-gradient(135deg, #0C1445 0%, #1a1a2e 100%)"
          : "linear-gradient(135deg, #87CEEB 0%, #1E90FF 100%)",
        type: isNight ? "none" : "sun",
        count: 1,
      };
    case "02":
    case "03":
    case "04":
      return {
        gradient: isNight
          ? "linear-gradient(135deg, #2d3436 0%, #636e72 100%)"
          : "linear-gradient(135deg, #8e9eab 0%, #636FA4 100%)",
        type: "clouds",
        count: 5,
      };
    case "09":
      return {
        gradient: "linear-gradient(135deg, #636e72 0%, #485460 100%)",
        type: "rain",
        count: 30,
      };
    case "10":
      return {
        gradient: "linear-gradient(135deg, #4B6584 0%, #2C3A47 100%)",
        type: "rain",
        count: 50,
      };
    case "11":
      return {
        gradient: "linear-gradient(135deg, #2C3A47 0%, #0a0a0a 100%)",
        type: "lightning",
        count: 3,
      };
    case "13":
      return {
        gradient: isNight
          ? "linear-gradient(135deg, #2d3436 0%, #636e72 100%)"
          : "linear-gradient(135deg, #dfe6e9 0%, #b2bec3 100%)",
        type: "snow",
        count: 25,
      };
    case "50":
      return {
        gradient: "linear-gradient(135deg, #b2bec3 0%, #636e72 100%)",
        type: "fog",
        count: 1,
      };
    default:
      return { gradient: "var(--weather-default-gradient)", type: "none", count: 0 };
  }
}

export function WeatherBackground({ icon }: Props) {
  const theme = useMemo(() => getTheme(icon), [icon]);
  const indices = useMemo(
    () => Array.from({ length: theme.count }, (_, i) => i),
    [theme.count]
  );

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden transition-all duration-1000"
      style={{ background: theme.gradient }}
    >
      {theme.type === "sun" && (
        <div
          className="sun-glow absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 70% 25%, rgba(255,220,80,0.45) 0%, transparent 70%)",
            animation: "sun-pulse 4s ease-in-out infinite",
          }}
        />
      )}

      {theme.type === "rain" &&
        indices.map((i) => (
          <div
            key={i}
            className="rain-drop absolute"
            style={{
              left: `${det(i, 100)}%`,
              top: 0,
              width: "2px",
              height: "15px",
              background: "rgba(200,220,255,0.35)",
              borderRadius: "2px",
              animation: `rain-fall ${0.6 + det(i, 5, 1) * 0.08}s linear infinite`,
              animationDelay: `${det(i, 30, 2) * 0.1}s`,
            }}
          />
        ))}

      {theme.type === "snow" &&
        indices.map((i) => (
          <div
            key={i}
            className="snowflake absolute rounded-full bg-white"
            style={{
              left: `${det(i, 100)}%`,
              top: 0,
              width: `${4 + det(i, 5, 3)}px`,
              height: `${4 + det(i, 5, 3)}px`,
              opacity: 0.5 + det(i, 4, 4) * 0.1,
              animation: `snow-fall ${3 + det(i, 5, 5)}s ease-in-out infinite`,
              animationDelay: `${det(i, 50, 6) * 0.1}s`,
            }}
          />
        ))}

      {theme.type === "lightning" &&
        indices.map((i) => (
          <div
            key={i}
            className="lightning-bolt absolute inset-0"
            style={{
              background:
                "linear-gradient(160deg, transparent 38%, rgba(255,255,180,0.85) 50%, transparent 55%)",
              animation: `lightning-flash ${5 + i * 2.5}s ease-in-out infinite`,
              animationDelay: `${i * 1.8}s`,
            }}
          />
        ))}

      {theme.type === "fog" && (
        <div
          className="fog-layer absolute inset-0"
          style={{
            background:
              "linear-gradient(0deg, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0.05) 60%, transparent 100%)",
            animation: "fog-pulse 6s ease-in-out infinite",
          }}
        />
      )}

      {theme.type === "clouds" &&
        indices.map((i) => (
          <div
            key={i}
            className="cloud absolute"
            style={{
              top: `${det(i, 55, 7) + 5}%`,
              left: "-220px",
              width: `${130 + det(i, 120, 8)}px`,
              height: `${50 + det(i, 50, 9)}px`,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.18)",
              filter: "blur(10px)",
              animation: `cloud-drift ${18 + det(i, 18, 10)}s linear infinite`,
              animationDelay: `-${det(i, 22, 11)}s`,
            }}
          />
        ))}
    </div>
  );
}
