"use client";

import type { CSSProperties } from "react";

export interface GlassStyles {
  isDark: false;
  nav: CSSProperties;
  card: CSSProperties;
  input: CSSProperties;
  dropdown: CSSProperties;
  textPrimary: string;
  textMuted: string;
}

export function useGlassStyles(): GlassStyles {
  return {
    isDark: false,
    nav: {
      background: "rgba(255, 255, 255, 0.3)",
      backdropFilter: "blur(16px)",
      WebkitBackdropFilter: "blur(16px)",
      borderBottom: "1px solid rgba(255, 255, 255, 0.2)",
    },
    card: {
      background: "rgba(255, 255, 255, 0.55)",
      border: "1px solid rgba(255, 255, 255, 0.35)",
      borderRadius: "12px",
      backdropFilter: "blur(12px)",
      WebkitBackdropFilter: "blur(12px)",
    },
    input: {
      background: "rgba(255, 255, 255, 0.55)",
      border: "1px solid rgba(255, 255, 255, 0.4)",
      borderRadius: "12px",
      backdropFilter: "blur(12px)",
      WebkitBackdropFilter: "blur(12px)",
      boxShadow: "0 2px 12px rgba(0, 0, 0, 0.06)",
    },
    dropdown: {
      background: "rgba(255, 255, 255, 0.85)",
      backdropFilter: "blur(16px)",
      WebkitBackdropFilter: "blur(16px)",
      border: "1px solid rgba(255, 255, 255, 0.5)",
      borderRadius: "12px",
      boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
    },
    textPrimary: "rgba(0, 0, 0, 0.85)",
    textMuted: "rgba(0, 0, 0, 0.4)",
  };
}
