"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

type TimeOfDay = "dawn" | "day" | "sunset" | "night";
type WeatherEffect = "clear" | "clouds" | "rain" | "thunder" | "snow" | "fog" | "none";

function getTimeOfDay(): TimeOfDay {
  const h = new Date().getHours();
  if (h >= 5 && h <= 7) return "dawn";
  if (h >= 8 && h <= 17) return "day";
  if (h >= 18 && h <= 20) return "sunset";
  return "night";
}

function getWeatherEffect(code?: number): WeatherEffect {
  if (!code) return "none";
  if (code === 800) return "clear";
  if (code >= 801 && code <= 804) return "clouds";
  if ((code >= 300 && code <= 321) || (code >= 500 && code <= 531)) return "rain";
  if (code >= 200 && code <= 232) return "thunder";
  if (code >= 600 && code <= 622) return "snow";
  if (code >= 700 && code <= 781) return "fog";
  return "clear";
}

function getWeatherGradient(effect: WeatherEffect): string | null {
  switch (effect) {
    case "clear":   return "linear-gradient(180deg, #4facfe 0%, #00c2fe 100%)";
    case "clouds":  return "linear-gradient(180deg, #8e9eab 0%, #c3cfe2 100%)";
    case "rain":    return "linear-gradient(180deg, #4B6584 0%, #2C3A47 100%)";
    case "thunder": return "linear-gradient(180deg, #2C3A47 0%, #0a0a0a 100%)";
    case "snow":    return "linear-gradient(180deg, #dfe6e9 0%, #b2bec3 100%)";
    case "fog":     return "linear-gradient(180deg, #b2bec3 0%, #636e72 100%)";
    default:        return null;
  }
}

const TIME_GRADIENTS: Record<TimeOfDay, string> = {
  dawn:   "linear-gradient(180deg, #ff9a6c 0%, #ffc187 40%, #b8dff5 100%)",
  day:    "linear-gradient(180deg, #64b5f6 0%, #81d4fa 100%)",
  sunset: "linear-gradient(180deg, #c9a8ea 0%, #f9d8f8 60%, #f8aafb 100%)",
  night:  "linear-gradient(180deg, #0c1445 0%, #1a1a2e 50%, #16213e 100%)",
};

const SUN_POS: Record<TimeOfDay, { top: string; left: string }> = {
  dawn:   { top: "74%", left: "14%" },
  day:    { top: "8%",  left: "65%" },
  sunset: { top: "72%", left: "82%" },
  night:  { top: "10%", left: "22%" },
};

const CLOUDS = [
  { width: 110, height: 42, topPct: 8,  dur: 42, delay: 0  },
  { width: 160, height: 56, topPct: 19, dur: 57, delay: 12 },
  { width: 80,  height: 34, topPct: 30, dur: 36, delay: 24 },
  { width: 140, height: 48, topPct: 13, dur: 50, delay: 38 },
  { width: 95,  height: 38, topPct: 26, dur: 44, delay: 7  },
];

const det = (i: number, range: number, salt = 0) => ((i * 73 + salt * 17) % range);

interface Star { top: number; left: number; size: number; dur: number; delay: number }

interface AnimatedSkyProps {
  weatherCode?: number;
}

export function AnimatedSky({ weatherCode }: AnimatedSkyProps) {
  const [stars, setStars] = useState<Star[]>([]);
  const timeOfDay = useMemo(() => getTimeOfDay(), []);

  useEffect(() => {
    setStars(
      Array.from({ length: 40 }, () => ({
        top:   Math.random() * 88,
        left:  Math.random() * 100,
        size:  1 + Math.random() * 2,
        dur:   2 + Math.random() * 2,
        delay: Math.random() * 4,
      }))
    );
  }, []);

  const weatherEffect = getWeatherEffect(weatherCode);
  const gradient = getWeatherGradient(weatherEffect) ?? TIME_GRADIENTS[timeOfDay];

  const isNight = timeOfDay === "night";
  const isDay = timeOfDay === "day";
  const showWeatherEffect = weatherCode !== undefined;
  const showTimeClouds = !showWeatherEffect;
  const cloudBg = isDay ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.85)";
  const cloudOpacity = isNight ? 0.05 : isDay ? 0.82 : 0.6;
  const sunPos = SUN_POS[timeOfDay];

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden"
      style={{ background: gradient, transition: "background 1.5s ease" }}
    >
      {isNight && !showWeatherEffect && stars.map((s, i) => (
        <div
          key={i}
          className="star absolute rounded-full bg-white"
          style={{
            top: `${s.top}%`, left: `${s.left}%`,
            width: `${s.size}px`, height: `${s.size}px`,
            animation: `twinkle ${s.dur}s ease-in-out infinite`,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}

      {!showWeatherEffect && (
        <motion.div
          style={{ position: "absolute", top: sunPos.top, left: sunPos.left }}
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          {isNight ? (
            <div style={{ position: "relative", width: 50, height: 50 }}>
              <div style={{ width: 50, height: 50, borderRadius: "50%", background: "#e0e0e0", boxShadow: "0 0 28px 8px rgba(220,220,220,0.22)" }} />
              <div style={{ position: "absolute", top: -4, left: 11, width: 46, height: 46, borderRadius: "50%", background: "#1a1a2e" }} />
            </div>
          ) : (
            <div style={{ width: 60, height: 60, borderRadius: "50%", background: "#f0c040", boxShadow: "0 0 40px 15px rgba(240,192,64,0.3), 0 0 80px 30px rgba(240,192,64,0.15)" }} />
          )}
        </motion.div>
      )}

      {showTimeClouds && CLOUDS.map((c, i) => (
        <div key={i} className="cloud" style={{ position: "absolute", top: `${c.topPct}%`, left: "-200px", opacity: cloudOpacity, animation: `cloud-drift ${c.dur}s linear infinite`, animationDelay: `-${c.delay}s` }}>
          <div style={{ width: c.width, height: c.height, borderRadius: c.height, background: cloudBg, boxShadow: isDay ? "0 4px 14px rgba(0,0,0,0.08)" : "none" }} />
          <div style={{ position: "absolute", top: -c.height * 0.38, left: c.width * 0.18, width: c.width * 0.52, height: c.height * 1.45, borderRadius: "50%", background: cloudBg }} />
          <div style={{ position: "absolute", top: -c.height * 0.22, left: c.width * 0.52, width: c.width * 0.38, height: c.height * 1.2, borderRadius: "50%", background: cloudBg }} />
        </div>
      ))}

      <AnimatePresence>
        {weatherEffect === "clear" && (
          <motion.div key="clear" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.5 }}
            className="absolute inset-0" style={{ background: "radial-gradient(ellipse 60% 50% at 70% 25%, rgba(255,220,80,0.45) 0%, transparent 70%)", animation: "sun-pulse 4s ease-in-out infinite" }} />
        )}

        {weatherEffect === "clouds" && (
          <motion.div key="clouds" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.5 }}>
            {[0,1,2,3,4].map((i) => (
              <div key={i} className="cloud absolute" style={{ top: `${det(i,55,7)+5}%`, left: "-220px", width: `${130+det(i,120,8)}px`, height: `${50+det(i,50,9)}px`, borderRadius: "50%", background: "rgba(255,255,255,0.18)", filter: "blur(10px)", animation: `cloud-drift ${18+det(i,18,10)}s linear infinite`, animationDelay: `-${det(i,22,11)}s` }} />
            ))}
          </motion.div>
        )}

        {(weatherEffect === "rain" || weatherEffect === "thunder") && (
          <motion.div key="rain" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1 }}>
            {Array.from({ length: 50 }, (_, i) => (
              <div key={i} className="rain-drop absolute" style={{ left: `${det(i,100)}%`, top: 0, width: "2px", height: "15px", background: "rgba(200,220,255,0.35)", borderRadius: "2px", animation: `rain-fall ${0.6+det(i,5,1)*0.08}s linear infinite`, animationDelay: `${det(i,30,2)*0.1}s` }} />
            ))}
            {weatherEffect === "thunder" && [0,1,2].map((i) => (
              <div key={`f${i}`} className="lightning-bolt absolute inset-0" style={{ background: "linear-gradient(160deg, transparent 38%, rgba(255,255,180,0.85) 50%, transparent 55%)", animation: `lightning-flash ${5+i*2.5}s ease-in-out infinite`, animationDelay: `${i*1.8}s` }} />
            ))}
          </motion.div>
        )}

        {weatherEffect === "snow" && (
          <motion.div key="snow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1 }}>
            {Array.from({ length: 25 }, (_, i) => (
              <div key={i} className="snowflake absolute rounded-full bg-white" style={{ left: `${det(i,100)}%`, top: 0, width: `${4+det(i,5,3)}px`, height: `${4+det(i,5,3)}px`, opacity: 0.5+det(i,4,4)*0.1, animation: `snow-fall ${3+det(i,5,5)}s ease-in-out infinite`, animationDelay: `${det(i,50,6)*0.1}s` }} />
            ))}
          </motion.div>
        )}

        {weatherEffect === "fog" && (
          <motion.div key="fog" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 2 }}
            className="absolute inset-0" style={{ background: "linear-gradient(0deg, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0.05) 60%, transparent 100%)", animation: "fog-pulse 6s ease-in-out infinite" }} />
        )}
      </AnimatePresence>
    </div>
  );
}
