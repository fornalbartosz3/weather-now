"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export function Navbar() {
  const [time, setTime] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString("pl-PL", { hour: "2-digit", minute: "2-digit" })
      );
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        background: "rgba(255, 255, 255, 0.3)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        borderBottom: "1px solid rgba(255, 255, 255, 0.2)",
      }}
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div
        className="mx-auto flex h-14 max-w-5xl items-center justify-between"
        style={{ padding: "0 24px" }}
      >
        <div className="flex items-center gap-2">
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: "#f0c040",
              boxShadow: "0 0 8px 3px rgba(240,192,64,0.5)",
              flexShrink: 0,
            }}
          />
          <span className="text-gray-800 font-medium text-sm tracking-wide">
            WeatherNow
          </span>
        </div>

        {mounted && time && (
          <span className="text-gray-500 text-xs tabular-nums">{time}</span>
        )}
      </div>
    </motion.header>
  );
}
