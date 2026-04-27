import { render, screen } from "@testing-library/react";
import { ForecastCard } from "@/components/ForecastCard";
import type { ForecastDay } from "@/lib/domain/weather.types";

const day: ForecastDay = {
  date: "2026-04-25",
  tempMin: 12,
  tempMax: 22,
  description: "słonecznie",
  icon: "01d",
};

test("renderuje min/max temp", () => {
  render(<ForecastCard day={day} />);
  expect(screen.getByText(/22°/)).toBeInTheDocument();
  expect(screen.getByText(/12°/)).toBeInTheDocument();
});

test("renderuje ikonę pogodową", () => {
  render(<ForecastCard day={day} />);
  const icon = screen.getByRole("img", { name: "Słonecznie" });
  expect(icon).toBeInTheDocument();
});
