import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createWeatherAdapter } from "@/lib/adapters";

const paramsSchema = z.object({
  lat: z.coerce.number(),
  lon: z.coerce.number(),
});

export async function GET(req: NextRequest) {
  const parsed = paramsSchema.safeParse({
    lat: req.nextUrl.searchParams.get("lat"),
    lon: req.nextUrl.searchParams.get("lon"),
  });

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid coordinates" }, { status: 400 });
  }

  try {
    const adapter = createWeatherAdapter();
    const forecast = await adapter.getForecast(parsed.data);
    return NextResponse.json(forecast);
  } catch (err) {
    console.error("Forecast error:", err);
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
