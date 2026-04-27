import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { QueryProvider } from "@/components/QueryProvider";
import { SkipLink } from "@/components/SkipLink";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "WeatherNow",
  description: "Sprawdź pogodę w swoim mieście",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pl" suppressHydrationWarning>
      <body className="text-foreground antialiased">
        <ThemeProvider>
          <QueryProvider>
            <SkipLink />
            <Navbar />
            <main id="main-content">
              {children}
            </main>
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
