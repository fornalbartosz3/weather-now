export function Footer() {
  return (
    <footer className="border-t py-4 text-center text-sm text-muted-foreground">
      Dane z{" "}
      <a
        href="https://openweathermap.org"
        target="_blank"
        rel="noopener noreferrer"
        className="underline hover:text-foreground"
      >
        OpenWeatherMap
      </a>{" "}
      · Zbudowane z Next.js · {new Date().getFullYear()}
    </footer>
  );
}
